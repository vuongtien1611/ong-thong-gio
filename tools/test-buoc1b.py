import os
import sys
import time
import json
import base64
import urllib.parse
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

ROOT_DIR = Path(__file__).resolve().parent.parent
PARENT_DIR = ROOT_DIR.parent
PORT_DIRECT = 8112
PORT_SUBPATH = 8113

KIEM_THU_DIR = ROOT_DIR / "_kiem-thu"
KIEM_THU_DIR.mkdir(parents=True, exist_ok=True)

class DirectHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def handle(self):
        try:
            super().handle()
        except (ConnectionResetError, ConnectionAbortedError):
            pass

class SubpathHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PARENT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def handle(self):
        try:
            super().handle()
        except (ConnectionResetError, ConnectionAbortedError):
            pass

def start_server(port, handler_cls):
    server = ThreadingHTTPServer(('127.0.0.1', port), handler_cls)
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server

def set_viewport(driver, width, height):
    driver.execute_cdp_cmd('Emulation.setDeviceMetricsOverride', {
        'width': width,
        'height': height,
        'deviceScaleFactor': 1,
        'mobile': width < 768
    })

def capture_full_screenshot(driver, filepath):
    metrics = driver.execute_cdp_cmd('Page.getLayoutMetrics', {})
    content_size = metrics['contentSize']
    res = driver.execute_cdp_cmd('Page.captureScreenshot', {
        'format': 'png',
        'captureBeyondViewport': True,
        'clip': {
            'x': 0,
            'y': 0,
            'width': content_size['width'],
            'height': content_size['height'],
            'scale': 1
        }
    })
    with open(filepath, 'wb') as f:
        f.write(base64.b64decode(res['data']))
    print(f"  [SCREENSHOT] Saved: {filepath.name} ({int(content_size['width'])}x{int(content_size['height'])}px)")

def main():
    print("=== STARTING STEP 1B TEST SUITE (LIEN HE MINIMALIST V2) ===")
    direct_server = start_server(PORT_DIRECT, DirectHandler)
    subpath_server = start_server(PORT_SUBPATH, SubpathHandler)
    time.sleep(0.5)

    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--window-size=1440,900")
    chrome_options.set_capability("goog:loggingPrefs", {"browser": "ALL"})

    driver = webdriver.Chrome(options=chrome_options)
    results = {}

    try:
        # -------------------------------------------------------------
        # 1. VIEWPORT, OVERFLOW & FULL-BLEED IFRAME CHECK
        # -------------------------------------------------------------
        print("\n--- TEST 1: Viewports, Overflow & Full-bleed Iframe Width ---")
        viewports = [
            (375, 812),
            (768, 1024),
            (1280, 800),
            (1440, 900)
        ]
        vp_results = []
        for w, h in viewports:
            set_viewport(driver, w, h)
            url = f"http://127.0.0.1:{PORT_DIRECT}/lien-he/"
            driver.get(url)
            time.sleep(0.4)

            logs = driver.get_log("browser")
            errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
            scroll_width = driver.execute_script("return document.documentElement.scrollWidth;")
            inner_width = driver.execute_script("return window.innerWidth;")

            # Measure iframe dimensions against clientWidth (innerWidth minus vertical scrollbar)
            iframe_info = driver.execute_script("""
                const iframe = document.querySelector('#ban-do iframe');
                if (!iframe) return null;
                const rect = iframe.getBoundingClientRect();
                const clientW = document.documentElement.clientWidth;
                return {
                    width: rect.width,
                    height: rect.height,
                    clientWidth: clientW,
                    innerWidth: window.innerWidth,
                    delta: Math.abs(rect.width - clientW)
                };
            """)

            iframe_w = iframe_info["width"] if iframe_info else 0
            iframe_delta = iframe_info["delta"] if iframe_info else 999
            iframe_pass = iframe_delta <= 1.0

            print(f"  Viewport {w}x{h}: Errors={len(errors)}, Overflow={is_overflow} (scrollW={scroll_width}, innerW={inner_width}) | Iframe width={iframe_w}px, delta={iframe_delta:.1f}px -> pass={iframe_pass}")
            vp_results.append({
                "viewport": f"{w}x{h}",
                "errors": len(errors),
                "overflow": is_overflow,
                "scroll_width": scroll_width,
                "inner_width": inner_width,
                "iframe": iframe_info,
                "iframe_pass": iframe_pass
            })

            # Capture screenshots at 375 and 1440
            if w == 375:
                capture_full_screenshot(driver, KIEM_THU_DIR / "lien-he-v2-375.png")
            elif w == 1440:
                capture_full_screenshot(driver, KIEM_THU_DIR / "lien-he-v2-1440.png")

        results["viewports"] = vp_results

        # -------------------------------------------------------------
        # 2. RESPONSIVE DISPLAY ORDER (DESKTOP: INFO LEFT / MOBILE: FORM TOP)
        # -------------------------------------------------------------
        print("\n--- TEST 2: Responsive Column Ordering ---")
        # Check at 1440 (Desktop)
        set_viewport(driver, 1440, 900)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/")
        time.sleep(0.3)

        desktop_order = driver.execute_script("""
            const infoCol = document.getElementById('lien-he-info-title').closest('.lg\\\\:col-span-5');
            const formCol = document.getElementById('quick-quote-form').closest('.lg\\\\:col-span-7');
            const infoRect = infoCol.getBoundingClientRect();
            const formRect = formCol.getBoundingClientRect();
            return {
                infoLeft: infoRect.left,
                formLeft: formRect.left,
                infoBeforeForm: infoRect.left < formRect.left,
                infoTop: infoRect.top,
                formTop: formRect.top
            };
        """)
        print(f"  Desktop (1440px): info.left={desktop_order['infoLeft']}px, form.left={desktop_order['formLeft']}px -> Info is on LEFT: {desktop_order['infoBeforeForm']}")

        # Check at 375 (Mobile)
        set_viewport(driver, 375, 812)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/")
        time.sleep(0.3)

        mobile_order = driver.execute_script("""
            const infoCol = document.getElementById('lien-he-info-title').closest('.lg\\\\:col-span-5');
            const formCol = document.getElementById('quick-quote-form').closest('.lg\\\\:col-span-7');
            const infoRect = infoCol.getBoundingClientRect();
            const formRect = formCol.getBoundingClientRect();
            return {
                infoTop: infoRect.top,
                formTop: formRect.top,
                formBeforeInfo: formRect.top < infoRect.top
            };
        """)
        print(f"  Mobile (375px): form.top={mobile_order['formTop']}px, info.top={mobile_order['infoTop']}px -> Form is ABOVE Info: {mobile_order['formBeforeInfo']}")

        results["ordering"] = {
            "desktop": desktop_order,
            "mobile": mobile_order,
            "success": desktop_order["infoBeforeForm"] and mobile_order["formBeforeInfo"]
        }

        # -------------------------------------------------------------
        # 3. PREFILL URL FLOWS & CLEARANCE
        # -------------------------------------------------------------
        print("\n--- TEST 3: Prefill URL Flows & Header Clearance ---")
        set_viewport(driver, 1440, 900)
        prefill_cases = [
            ("sp=van-gio", "quote-volume", "Van gió"),
            ("dv=ong-gio-kho-lanh", "quote-volume", "kho lạnh"),
            ("tinh=can-tho", "quote-province", "Cần Thơ")
        ]

        prefill_results = []
        for query, target_elem, expected_substr in prefill_cases:
            url = f"http://127.0.0.1:{PORT_DIRECT}/lien-he/?{query}#bao-gia"
            driver.get(url)
            time.sleep(0.4)

            vol_val = driver.find_element(By.ID, "quote-volume").get_attribute("value")
            prov_elem = driver.find_element(By.ID, "quote-province")
            prov_val = prov_elem.get_attribute("value")

            clearance_info = driver.execute_script("""
                const header = document.getElementById('main-header');
                const baoGia = document.getElementById('bao-gia');
                const headerH = header ? header.offsetHeight : 0;
                const rect = baoGia.getBoundingClientRect();
                return {
                    headerHeight: headerH,
                    top: rect.top,
                    clearance: rect.top - headerH,
                    pageYOffset: window.pageYOffset
                };
            """)

            is_match = (expected_substr.lower() in vol_val.lower()) if target_elem == "quote-volume" else (expected_substr == prov_val)
            print(f"  Query '?{query}': vol='{vol_val}', prov='{prov_val}', clearance={clearance_info['clearance']}px, top={clearance_info['top']}px, headerH={clearance_info['headerHeight']}px -> Match={is_match}")
            prefill_results.append({
                "query": query,
                "vol_val": vol_val,
                "prov_val": prov_val,
                "clearance": clearance_info,
                "match": is_match
            })

        results["prefill"] = prefill_results

        # -------------------------------------------------------------
        # 4. FORM VALIDATION, ZALO & SUBMIT SUCCESS STATE
        # -------------------------------------------------------------
        print("\n--- TEST 4: Form Validation, Zalo Click & Submit Success ---")
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/#bao-gia")
        time.sleep(0.3)

        # 4a. Submit empty form
        submit_btn = driver.find_element(By.ID, "btn-submit-quote")
        driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", submit_btn)
        time.sleep(0.1)
        driver.execute_script("arguments[0].click();", submit_btn)
        time.sleep(0.2)

        name_input = driver.find_element(By.ID, "quote-name")
        phone_input = driver.find_element(By.ID, "quote-phone")
        name_err = driver.execute_script("return arguments[0].classList.contains('is-invalid');", name_input)
        phone_err = driver.execute_script("return arguments[0].classList.contains('is-invalid');", phone_input)
        print(f"  Empty submit: name_err={name_err}, phone_err={phone_err}")

        # 4b. Fill valid inputs and test Zalo message generation
        name_input.clear()
        name_input.send_keys("Nguyễn Văn Thầu")
        phone_input.clear()
        phone_input.send_keys("0903995595")
        vol_input = driver.find_element(By.ID, "quote-volume")
        vol_input.clear()
        vol_input.send_keys("200m2 ống vuông")

        driver.execute_script("""
            window.__openedUrls = [];
            window.open = function(url) { window.__openedUrls.push(url); return null; };
        """)

        zalo_btn = driver.find_element(By.ID, "btn-send-zalo")
        driver.execute_script("arguments[0].click();", zalo_btn)
        time.sleep(1.0)

        opened_urls = driver.execute_script("return window.__openedUrls || [];")
        print(f"  Zalo click: opened_urls={opened_urls}")

        # 4c. Submit valid form
        driver.execute_script("arguments[0].click();", submit_btn)
        time.sleep(0.3)

        success_box = driver.find_element(By.ID, "quote-success-state")
        is_success_visible = success_box.is_displayed()
        client_name = driver.find_element(By.ID, "success-client-name").text
        client_phone = driver.find_element(By.ID, "success-client-phone").text
        print(f"  Valid submit: success_visible={is_success_visible}, name='{client_name}', phone='{client_phone}'")

        # 4d. Reset form
        reset_btn = driver.find_element(By.ID, "btn-reset-quote")
        driver.execute_script("arguments[0].click();", reset_btn)
        time.sleep(0.2)
        is_success_hidden = not success_box.is_displayed()
        print(f"  Reset click: success_hidden={is_success_hidden}")

        results["form"] = {
            "validation_pass": name_err and phone_err,
            "zalo_pass": len(opened_urls) > 0 and "zalo.me" in opened_urls[0],
            "submit_pass": is_success_visible and ("Nguyễn Văn Thầu" in client_name),
            "reset_pass": is_success_hidden
        }

        # -------------------------------------------------------------
        # 5. GREP CHECK ON LIEN-HE/INDEX.HTML
        # -------------------------------------------------------------
        print("\n--- TEST 5: Grep Check on lien-he/index.html ---")
        with open(ROOT_DIR / "lien-he" / "index.html", "r", encoding="utf-8") as f:
            full_html = f.read()

        banned_terms = ["kenh-lien-he", "hoi-dap", "khu-vuc", "gui-ban-ve", "FAQPage", "background-xuong", "cta-bottom-title"]
        term_counts = {}
        for t in banned_terms:
            cnt = len([m for m in full_html.split(t)[1:]])
            term_counts[t] = cnt

        # 24/7 outside partials
        body_only = full_html
        import re
        body_only = re.sub(r'<!-- PARTIAL:.*?START -->.*?<!-- PARTIAL:.*?END -->', '', body_only, flags=re.DOTALL)
        count_247 = len(re.findall(r'24/7', body_only))

        # Kiên Giang check
        all_kg = len(re.findall(r'Kiên Giang', full_html))
        allowed_kg = len(re.findall(r'value="Kiên Giang"', full_html))
        kg_clean = (all_kg == allowed_kg and allowed_kg == 1)

        print(f"  Banned terms: {term_counts}")
        print(f"  '24/7' outside partials: {count_247}")
        print(f"  'Kiên Giang': total={all_kg}, in value={allowed_kg}, clean={kg_clean}")

        grep_pass = all(c == 0 for c in term_counts.values()) and (count_247 == 0) and kg_clean
        results["grep"] = {
            "terms": term_counts,
            "count_247": count_247,
            "all_kg": all_kg,
            "allowed_kg": allowed_kg,
            "success": grep_pass
        }

        # -------------------------------------------------------------
        # 6. SITE-WIDE REGRESSION & SUBPATH CHECK
        # -------------------------------------------------------------
        print("\n--- TEST 6: Site-wide Regression (27 Pages) ---")
        routes_file = ROOT_DIR / "tools" / "routes.json"
        with open(routes_file, "r", encoding="utf-8") as f:
            routes = json.load(f)

        all_pages = [r["path"] for r in routes] + ["404.html"]
        failed_regression = []

        for p in all_pages:
            url = f"http://127.0.0.1:{PORT_DIRECT}/{p}"
            driver.get(url)
            time.sleep(0.08)

            logs = driver.get_log("browser")
            errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")

            if errors or is_overflow:
                failed_regression.append({"page": p, "errors": errors, "overflow": is_overflow})

        print(f"  All 27 pages regression: {len(all_pages) - len(failed_regression)}/{len(all_pages)} passed.")
        results["regression_all_pages"] = {
            "total": len(all_pages),
            "passed": len(all_pages) - len(failed_regression),
            "failed": failed_regression
        }

        # Subpath test on /phuc-thinh-kg/lien-he/
        print("\n--- TEST 7: Subpath Simulation on /phuc-thinh-kg/lien-he/ ---")
        subpath_url = f"http://127.0.0.1:{PORT_SUBPATH}/phuc-thinh-kg/lien-he/"
        driver.get(subpath_url)
        time.sleep(0.3)

        sub_logs = driver.get_log("browser")
        sub_errors = [log for log in sub_logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]
        sub_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
        print(f"  Subpath test: Errors={len(sub_errors)}, Overflow={sub_overflow}")
        results["subpath"] = {
            "errors": len(sub_errors),
            "overflow": sub_overflow
        }

        # Save test results
        res_file = ROOT_DIR / "_kiem-thu" / "buoc1b-test-results.json"
        with open(res_file, "w", encoding="utf-8") as f:
            json.dump(results, f, ensure_ascii=False, indent=2)
        print(f"\n[DONE] Saved Step 1B test results to {res_file.name}")

    finally:
        driver.quit()

if __name__ == "__main__":
    main()
