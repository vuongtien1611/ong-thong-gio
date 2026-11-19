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
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

ROOT_DIR = Path(__file__).resolve().parent.parent
PARENT_DIR = ROOT_DIR.parent
PORT_DIRECT = 8108
PORT_SUBPATH = 8109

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
    print("=== STARTING STEP 1 TEST SUITE (LIEN HE) ===")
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
        # 1. VIEWPORT TESTING (375, 768, 1280, 1440) on lien-he/
        # -------------------------------------------------------------
        print("\n--- TEST 1: Viewport & Overflow on lien-he/ ---")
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
            time.sleep(0.3)

            logs = driver.get_log("browser")
            errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
            scroll_width = driver.execute_script("return document.documentElement.scrollWidth;")
            inner_width = driver.execute_script("return window.innerWidth;")

            print(f"  Viewport {w}x{h}: Errors={len(errors)}, Overflow={is_overflow} (scrollWidth={scroll_width}, innerWidth={inner_width})")
            vp_results.append({
                "viewport": f"{w}x{h}",
                "errors": len(errors),
                "overflow": is_overflow,
                "scroll_width": scroll_width,
                "inner_width": inner_width
            })

            # Capture screenshots at 375 and 1440
            if w == 375:
                capture_full_screenshot(driver, KIEM_THU_DIR / "lien-he-v1-375.png")
            elif w == 1440:
                capture_full_screenshot(driver, KIEM_THU_DIR / "lien-he-v1-1440.png")

        results["viewports"] = vp_results

        # -------------------------------------------------------------
        # 2. URL PREFILL & CLEARANCE TESTING
        # -------------------------------------------------------------
        print("\n--- TEST 2: URL Prefill & Header Clearance ---")
        set_viewport(driver, 1440, 900)
        prefill_test_cases = [
            ("sp=ong-gio-vuong", "quote-volume", "Ống gió vuông"),
            ("sp=van-gio", "quote-volume", "Van gió"),
            ("dv=ong-gio-kho-lanh", "quote-volume", "kho lạnh"),
            ("tinh=an-giang", "quote-province", "An Giang"),
            ("sp=ong-gio-tron&tinh=can-tho", "multi", "Cần Thơ")
        ]

        prefill_results = []
        for query, target_elem, expected_substr in prefill_test_cases:
            url = f"http://127.0.0.1:{PORT_DIRECT}/lien-he/?{query}#bao-gia"
            driver.get(url)
            time.sleep(0.4)

            vol_val = driver.find_element(By.ID, "quote-volume").get_attribute("value")
            prov_elem = driver.find_element(By.ID, "quote-province")
            prov_val = prov_elem.get_attribute("value")

            # Check header clearance: calculate getBoundingClientRect of #bao-gia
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

            print(f"  Query '?{query}': vol='{vol_val}', prov='{prov_val}', clearance={clearance_info['clearance']}px, top={clearance_info['top']}px, headerH={clearance_info['headerHeight']}px")
            prefill_results.append({
                "query": query,
                "vol_val": vol_val,
                "prov_val": prov_val,
                "clearance": clearance_info
            })

        results["prefill"] = prefill_results

        # -------------------------------------------------------------
        # 3. CROSS-PAGE QUOTE CTA CLICKS
        # -------------------------------------------------------------
        print("\n--- TEST 3: Cross-page Quote CTA clicks ---")
        cross_cases = [
            ("san-pham/van-gio/", "sp=van-gio", "Van gió"),
            ("thi-cong/ong-gio-kho-lanh/", "dv=ong-gio-kho-lanh", "kho lạnh"),
            ("gioi-thieu/", "lien-he/#bao-gia", "")
        ]

        cross_results = []
        for page_path, exp_url_part, exp_kw in cross_cases:
            driver.get(f"http://127.0.0.1:{PORT_DIRECT}/{page_path}")
            time.sleep(0.3)

            cta_button = driver.find_element(By.CSS_SELECTOR, "[data-quote-product], [data-quote-service], a[href*='bao-gia']")
            cta_href = cta_button.get_attribute("href")
            data_prod = cta_button.get_attribute("data-quote-product") or ""
            data_serv = cta_button.get_attribute("data-quote-service") or ""

            # Click CTA
            cta_button.click()
            time.sleep(0.5)

            cur_url = driver.current_url
            cur_vol = driver.find_element(By.ID, "quote-volume").get_attribute("value") if "lien-he" in cur_url else ""

            match_url = exp_url_part in cur_url
            match_vol = (exp_kw.lower() in cur_vol.lower()) if exp_kw else True

            print(f"  From '{page_path}': click -> '{cur_url}', volume='{cur_vol}', match={match_url and match_vol}")
            cross_results.append({
                "page": page_path,
                "target_url": cur_url,
                "volume": cur_vol,
                "success": match_url and match_vol
            })

        results["cross_page"] = cross_results

        # -------------------------------------------------------------
        # 4. PROVINCE CHIP INTERACTION & TOAST NOTIFICATION
        # -------------------------------------------------------------
        print("\n--- TEST 4: Province Chips & Toast Notification ---")
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/")
        time.sleep(0.3)

        chip_cases = [
            ("can-tho", "Cần Thơ"),
            ("an-giang", "An Giang"),
            ("dong-thap", "Đồng Tháp")
        ]
        chip_results = []
        for slug, exp_val in chip_cases:
            chip = driver.find_element(By.CSS_SELECTOR, f"button[data-quote-province='{slug}']")
            driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", chip)
            time.sleep(0.1)
            driver.execute_script("arguments[0].click();", chip)
            time.sleep(0.3)

            prov_select = driver.find_element(By.ID, "quote-province")
            sel_val = prov_select.get_attribute("value")

            # Check toast element in document
            toast_text = driver.execute_script("""
                const toast = document.getElementById('global-toast-message');
                return toast ? toast.innerText : '';
            """)

            print(f"  Chip '{slug}': select_value='{sel_val}', toast='{toast_text}'")
            chip_results.append({
                "slug": slug,
                "selected_value": sel_val,
                "toast": toast_text,
                "success": (sel_val == exp_val and exp_val in toast_text)
            })

        results["chips"] = chip_results

        # -------------------------------------------------------------
        # 5. FORM VALIDATION, ZALO & SUBMIT SUCCESS STATE
        # -------------------------------------------------------------
        print("\n--- TEST 5: Form Validation, Zalo Click, & Submit Success ---")
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/#bao-gia")
        time.sleep(0.3)

        # 5a. Submit empty form
        submit_btn = driver.find_element(By.ID, "btn-submit-quote")
        driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", submit_btn)
        time.sleep(0.1)
        driver.execute_script("arguments[0].click();", submit_btn)
        time.sleep(0.2)

        name_input = driver.find_element(By.ID, "quote-name")
        phone_input = driver.find_element(By.ID, "quote-phone")
        name_err = driver.execute_script("return arguments[0].classList.contains('is-invalid');", name_input)
        phone_err = driver.execute_script("return arguments[0].classList.contains('is-invalid');", phone_input)
        print(f"  Empty submit validation: name_err={name_err}, phone_err={phone_err}")

        # 5b. Fill valid inputs and test Zalo message generation
        name_input.clear()
        name_input.send_keys("Nguyễn Văn Thầu")
        phone_input.clear()
        phone_input.send_keys("0903995595")
        vol_input = driver.find_element(By.ID, "quote-volume")
        vol_input.clear()
        vol_input.send_keys("200m2 ống vuông")

        # Mock window.open to intercept Zalo URL
        driver.execute_script("""
            window.__openedUrls = [];
            window.open = function(url) { window.__openedUrls.push(url); return null; };
        """)

        zalo_btn = driver.find_element(By.ID, "btn-send-zalo")
        driver.execute_script("arguments[0].click();", zalo_btn)
        time.sleep(1.0)

        opened_urls = driver.execute_script("return window.__openedUrls || [];")
        print(f"  Zalo button click: opened_urls={opened_urls}")

        # 5c. Submit valid form
        driver.execute_script("arguments[0].click();", submit_btn)
        time.sleep(0.3)

        success_box = driver.find_element(By.ID, "quote-success-state")
        is_success_visible = success_box.is_displayed()
        client_name = driver.find_element(By.ID, "success-client-name").text
        client_phone = driver.find_element(By.ID, "success-client-phone").text
        print(f"  Submit valid: success_visible={is_success_visible}, name='{client_name}', phone='{client_phone}'")

        # 5d. Reset form
        reset_btn = driver.find_element(By.ID, "btn-reset-quote")
        driver.execute_script("arguments[0].click();", reset_btn)
        time.sleep(0.2)
        is_success_hidden = not success_box.is_displayed()
        print(f"  Reset button click: success_hidden={is_success_hidden}")

        results["form"] = {
            "validation_pass": name_err and phone_err,
            "zalo_pass": len(opened_urls) > 0 and "zalo.me" in opened_urls[0],
            "submit_pass": is_success_visible and ("Nguyễn Văn Thầu" in client_name),
            "reset_pass": is_success_hidden
        }

        # -------------------------------------------------------------
        # 6. FAQ ACCORDION ACCESSIBILITY
        # -------------------------------------------------------------
        print("\n--- TEST 6: FAQ Accordion Details / Summary ---")
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/#hoi-dap")
        time.sleep(0.3)

        faqs = driver.find_elements(By.CSS_SELECTOR, "#hoi-dap details")
        print(f"  Found {len(faqs)} FAQ details items.")

        faq_results = []
        for idx, faq in enumerate(faqs):
            summary = faq.find_element(By.TAG_NAME, "summary")
            q_text = driver.execute_script("const s = arguments[0].querySelector('span'); return s ? s.innerText.trim() : arguments[0].innerText.trim();", summary)
            
            # Click to open
            driver.execute_script("arguments[0].click();", summary)
            time.sleep(0.1)
            is_open = faq.get_attribute("open") is not None

            # Click again to close
            driver.execute_script("arguments[0].click();", summary)
            time.sleep(0.1)
            is_closed = faq.get_attribute("open") is None

            faq_results.append({
                "index": idx + 1,
                "question": q_text,
                "toggle_works": is_open and is_closed
            })
            print(f"  FAQ {idx+1}: '{q_text}' -> open={is_open}, reclose={is_closed}")

        results["faq"] = faq_results

        # -------------------------------------------------------------
        # 7. REGRESSION TEST ON ALL 27 PAGES + SUBPATH
        # -------------------------------------------------------------
        print("\n--- TEST 7: Regression on All 27 Pages ---")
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

        # -------------------------------------------------------------
        # 8. SUBPATH TEST (Simulating /phuc-thinh-kg/)
        # -------------------------------------------------------------
        print("\n--- TEST 8: Subpath simulation on /phuc-thinh-kg/lien-he/ ---")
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

        # Write results json
        res_file = ROOT_DIR / "_kiem-thu" / "buoc1-test-results.json"
        with open(res_file, "w", encoding="utf-8") as f:
            json.dump(results, f, ensure_ascii=False, indent=2)
        print(f"\n[DONE] Saved test results to {res_file.name}")

    finally:
        driver.quit()

if __name__ == "__main__":
    main()
