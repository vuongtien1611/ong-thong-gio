import os
import sys
import time
import json
import base64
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
PORT_DIRECT = 8116
PORT_SUBPATH = 8117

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
    print("=== STARTING ABOUT PAGE TEST SUITE (GIOI THIEU) ===")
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
    all_passed = True
    test_summary = {}

    try:
        # -------------------------------------------------------------
        # 1. VIEWPORTS, CONSOLE ERRORS, OVERFLOW & BUTTON HEIGHTS
        # -------------------------------------------------------------
        print("\n--- TEST 1: Viewports (375, 768, 1024, 1280, 1440px) ---")
        viewports = [
            (375, 812),
            (768, 1024),
            (1024, 768),
            (1280, 800),
            (1440, 900)
        ]
        vp_results = []
        for w, h in viewports:
            set_viewport(driver, w, h)
            url = f"http://127.0.0.1:{PORT_DIRECT}/gioi-thieu/"
            driver.get(url)
            time.sleep(0.4)

            # Console errors
            logs = driver.get_log("browser")
            errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]

            # Horizontal scroll overflow check
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
            scroll_width = driver.execute_script("return document.documentElement.scrollWidth;")
            inner_width = driver.execute_script("return window.innerWidth;")

            # Button height check: every a[class*=btn], button must have height <= 48px
            btn_check = driver.execute_script("""
                const btns = Array.from(document.querySelectorAll('a[class*="btn"], button'));
                const invalid = [];
                btns.forEach(btn => {
                    // skip hidden elements
                    if (btn.offsetParent === null && btn.offsetWidth === 0) return;
                    const rect = btn.getBoundingClientRect();
                    if (rect.height > 48.5) {
                        invalid.push({
                            tag: btn.tagName,
                            text: (btn.innerText || '').trim().substring(0, 30),
                            cls: btn.className,
                            height: Math.round(rect.height)
                        });
                    }
                });
                return invalid;
            """)

            # Text containers overflow check (scrollWidth > clientWidth)
            text_overflow_check = driver.execute_script("""
                const textEls = Array.from(document.querySelectorAll('main p, main h1, main h2, main h3, main li'));
                const overflowing = [];
                textEls.forEach(el => {
                    if (el.scrollWidth > el.clientWidth + 1) {
                        overflowing.push({
                            tag: el.tagName,
                            text: (el.innerText || '').trim().substring(0, 30),
                            scrollWidth: el.scrollWidth,
                            clientWidth: el.clientWidth
                        });
                    }
                });
                return overflowing;
            """)

            passed = (len(errors) == 0 and not is_overflow and len(btn_check) == 0 and len(text_overflow_check) == 0)
            if not passed:
                all_passed = False

            vp_results.append({
                "viewport": f"{w}x{h}",
                "errors": len(errors),
                "overflow": is_overflow,
                "scroll_width": scroll_width,
                "inner_width": inner_width,
                "invalid_btns": btn_check,
                "text_overflow": text_overflow_check,
                "passed": passed
            })
            print(f"  [{w}px] Console errors: {len(errors)}, Overflow: {is_overflow} ({scroll_width} vs {inner_width}), Invalid btns (>48px): {len(btn_check)}, Text overflow: {len(text_overflow_check)}")
            if btn_check:
                print(f"     -> Invalid buttons: {btn_check}")
            if text_overflow_check:
                print(f"     -> Text overflow elements: {text_overflow_check}")

        test_summary["viewports"] = vp_results

        # -------------------------------------------------------------
        # 2. LIGHTBOX INTERACTION TEST
        # -------------------------------------------------------------
        print("\n--- TEST 2: Lightbox Interactions (Open, Prev/Next, Escape, Focus Restore) ---")
        set_viewport(driver, 1440, 900)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/gioi-thieu/")
        time.sleep(0.4)

        gallery_items = driver.find_elements(By.CSS_SELECTOR, "[data-lightbox='gioi-thieu']")
        print(f"  Found {len(gallery_items)} gallery items with data-lightbox='gioi-thieu'")

        # Click first item
        first_item = gallery_items[0]
        driver.execute_script("arguments[0].scrollIntoView({block: 'center', inline: 'nearest'});", first_item)
        time.sleep(0.3)
        driver.execute_script("arguments[0].focus();", first_item)
        driver.execute_script("arguments[0].click();", first_item)
        time.sleep(0.4)

        modal = driver.find_element(By.ID, "lightbox-modal")
        modal_is_open = "is-open" in modal.get_attribute("class")
        counter_el = driver.find_element(By.ID, "lightbox-counter")
        caption_el = driver.find_element(By.ID, "lightbox-caption")
        img_el = driver.find_element(By.ID, "lightbox-img")
        body_overflow = driver.execute_script("return document.body.style.overflow;")

        print(f"  Modal opened: {modal_is_open}, Counter: '{counter_el.text}', Caption: '{caption_el.text}', Body overflow: '{body_overflow}'")
        lb_open_passed = modal_is_open and "1 / 5" in counter_el.text and body_overflow == "hidden"

        # Next button
        next_btn = driver.find_element(By.ID, "lightbox-next")
        next_btn.click()
        time.sleep(0.2)
        counter_after_next = counter_el.text
        print(f"  After Next click, Counter: '{counter_after_next}'")
        next_passed = "2 / 5" in counter_after_next

        # Keyboard ArrowLeft
        driver.find_element(By.TAG_NAME, "body").send_keys(Keys.ARROW_LEFT)
        time.sleep(0.2)
        counter_after_left = counter_el.text
        print(f"  After ArrowLeft key, Counter: '{counter_after_left}'")
        prev_passed = "1 / 5" in counter_after_left

        # Keyboard Escape to close
        driver.find_element(By.TAG_NAME, "body").send_keys(Keys.ESCAPE)
        time.sleep(0.3)
        modal_after_esc = "is-open" in modal.get_attribute("class")
        body_overflow_after = driver.execute_script("return document.body.style.overflow;")
        focused_el = driver.execute_script("return document.activeElement === arguments[0];", first_item)
        print(f"  Modal after Esc: open={modal_after_esc}, body overflow='{body_overflow_after}', focus restored to trigger={focused_el}")
        esc_passed = (not modal_after_esc) and (body_overflow_after == "") and focused_el

        lb_test_passed = lb_open_passed and next_passed and prev_passed and esc_passed
        if not lb_test_passed:
            all_passed = False
        test_summary["lightbox"] = {
            "items_count": len(gallery_items),
            "open_passed": lb_open_passed,
            "next_passed": next_passed,
            "prev_passed": prev_passed,
            "esc_passed": esc_passed,
            "passed": lb_test_passed
        }

        # -------------------------------------------------------------
        # 3. LINK DESTINATIONS TEST
        # -------------------------------------------------------------
        print("\n--- TEST 3: Link Destinations ---")
        links_data = driver.execute_script("""
            return {
                s2_sp: document.querySelector('#ve-chung-toi a[href*="san-pham"]')?.getAttribute('href'),
                s2_quote: document.querySelector('#ve-chung-toi a[href*="lien-he"]')?.getAttribute('href'),
                s2_tc: document.querySelector('#ve-chung-toi a[href*="thi-cong"]')?.getAttribute('href'),
                s7_tel: document.querySelector('section[aria-labelledby="cta-bottom-title"] a[href^="tel:"]')?.getAttribute('href'),
                s7_zalo: document.querySelector('section[aria-labelledby="cta-bottom-title"] a[href*="zalo.me"]')?.getAttribute('href')
            };
        """)
        print(f"  S2 Link Sản phẩm: {links_data['s2_sp']}")
        print(f"  S2 Link Báo giá: {links_data['s2_quote']}")
        print(f"  S2 Link Thi công: {links_data['s2_tc']}")
        print(f"  S7 Hotline Tel: {links_data['s7_tel']}")
        print(f"  S7 Zalo: {links_data['s7_zalo']}")

        links_ok = (
            links_data['s2_sp'] == '../san-pham/' and
            links_data['s2_quote'] == '../lien-he/#bao-gia' and
            links_data['s2_tc'] == '../thi-cong/' and
            links_data['s7_tel'] == 'tel:0903995595' and
            links_data['s7_zalo'] == 'https://zalo.me/0903995595'
        )
        if not links_ok:
            all_passed = False
        test_summary["links"] = {
            "data": links_data,
            "passed": links_ok
        }

        # -------------------------------------------------------------
        # 4. GREP FORBIDDEN STRINGS TEST
        # -------------------------------------------------------------
        print("\n--- TEST 4: Grep Forbidden Strings ---")
        gt_html = (ROOT_DIR / "gioi-thieu" / "index.html").read_text(encoding="utf-8")
        main_start = gt_html.find("<main")
        main_end = gt_html.find("</main>") + 7
        main_html = gt_html[main_start:main_end]

        forbidden_full = ['15 - 20%', '20%', 'ISO', '250', '2.500', '12.000', 'Kiên Giang']
        forbidden_results = {}
        for f in forbidden_full:
            found = f in gt_html
            forbidden_results[f] = found
            print(f"  Forbidden '{f}' in file: {found}")
            if found:
                all_passed = False

        # 24/7 check specifically in main
        found_247_in_main = "24/7" in main_html
        found_247_in_file = "24/7" in gt_html
        print(f"  Forbidden '24/7' in <main>: {found_247_in_main} (in shared floating partial: {found_247_in_file})")
        if found_247_in_main:
            all_passed = False

        test_summary["grep"] = {
            "forbidden_in_file": forbidden_results,
            "247_in_main": found_247_in_main,
            "247_in_file": found_247_in_file,
            "passed": (not any(forbidden_results.values())) and (not found_247_in_main)
        }

        # -------------------------------------------------------------
        # 5. SITE-WIDE REGRESSION & GIT DIFF
        # -------------------------------------------------------------
        print("\n--- TEST 5: Site-wide Sync-layout Check & Git Diff ---")
        sync_res = subprocess.run(["node", "tools/sync-layout.mjs", "--check"], cwd=str(ROOT_DIR), capture_output=True, text=True)
        print("  sync-layout --check output:\n" + "    " + sync_res.stdout.strip().replace("\n", "\n    "))
        sync_passed = ("Drift detected: 0" in sync_res.stdout)

        diff_res = subprocess.run(["git", "diff", "--stat", "lien-he/index.html", "index.html"], cwd=str(ROOT_DIR), capture_output=True, text=True)
        diff_out = diff_res.stdout.strip()
        print(f"  git diff --stat lien-he/index.html index.html:\n    '{diff_out}'")
        diff_passed = (diff_out == "")

        reg_passed = sync_passed and diff_passed
        if not reg_passed:
            all_passed = False
        test_summary["regression"] = {
            "sync_passed": sync_passed,
            "diff_passed": diff_passed,
            "passed": reg_passed
        }

        # -------------------------------------------------------------
        # 6. CAPTURE FULL-PAGE SCREENSHOTS (375 & 1440)
        # -------------------------------------------------------------
        print("\n--- TEST 6: Capture Full-page Screenshots ---")
        set_viewport(driver, 375, 812)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/gioi-thieu/")
        time.sleep(0.5)
        shot_375 = KIEM_THU_DIR / "gioi-thieu-v1-375.png"
        capture_full_screenshot(driver, shot_375)

        set_viewport(driver, 1440, 900)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/gioi-thieu/")
        time.sleep(0.5)
        shot_1440 = KIEM_THU_DIR / "gioi-thieu-v1-1440.png"
        capture_full_screenshot(driver, shot_1440)

        test_summary["screenshots"] = {
            "shot_375": str(shot_375),
            "shot_1440": str(shot_1440),
            "exists_375": shot_375.exists(),
            "exists_1440": shot_1440.exists(),
            "passed": shot_375.exists() and shot_1440.exists()
        }

    finally:
        driver.quit()

    print("\n================ TEST SUMMARY ================")
    print(f"Overall Passed: {all_passed}")
    (ROOT_DIR / "_kiem-thu" / "test-gioi-thieu-results.json").write_text(json.dumps(test_summary, indent=2), encoding="utf-8")
    if not all_passed:
        sys.exit(1)

if __name__ == "__main__":
    main()
