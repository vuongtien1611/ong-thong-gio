import os
import sys
import time
import json
import threading
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

PORT = 8099
ROOT_DIR = Path(__file__).resolve().parent.parent

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

def start_server():
    server = ThreadingHTTPServer(('127.0.0.1', PORT), QuietHandler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    return server

def set_viewport(driver, width, height):
    driver.execute_cdp_cmd('Emulation.setDeviceMetricsOverride', {
        'width': width,
        'height': height,
        'deviceScaleFactor': 1,
        'mobile': width < 768
    })

def test_sync_layout_check():
    print("[TEST 1/5] Checking sync-layout.mjs --check...")
    res = subprocess.run(['node', 'tools/sync-layout.mjs', '--check'], cwd=str(ROOT_DIR), capture_output=True, text=True)
    if res.returncode != 0:
        print("FAIL: sync-layout.mjs detected drift!")
        print(res.stdout)
        print(res.stderr)
        return False
    print("PASS: Layout is completely synchronized (0 drift).")
    return True

def test_relative_links():
    print("[TEST 2/5] Checking all relative links across 26 pages + 404...")
    routes_file = ROOT_DIR / "tools" / "routes.json"
    with open(routes_file, "r", encoding="utf-8") as f:
        routes = json.load(f)

    html_files = [r["path"] for r in routes]
    if (ROOT_DIR / "404.html").exists():
        html_files.append("404.html")

    broken_links = []
    total_links_checked = 0

    for rel_file in html_files:
        full_path = ROOT_DIR / rel_file
        if not full_path.exists():
            broken_links.append((rel_file, "File does not exist"))
            continue

        file_dir = full_path.parent
        with open(full_path, "r", encoding="utf-8") as f:
            content = f.read()

        import re
        hrefs = re.findall(r'href="([^"#:]+)(?:#[^"]*)?"', content)
        for href in hrefs:
            if href.startswith(('http://', 'https://', 'tel:', 'mailto:', 'javascript:')):
                continue
            total_links_checked += 1
            clean_href = urllib.parse.unquote(href.split('?')[0])
            if not clean_href:
                continue

            target_path = (file_dir / clean_href).resolve()
            if target_path.is_dir():
                target_path = target_path / "index.html"

            if not target_path.exists():
                broken_links.append((rel_file, f'href="{href}" -> {target_path} not found'))

    if broken_links:
        print(f"FAIL: Found {len(broken_links)} broken relative links:")
        for source, reason in broken_links[:10]:
            print(f"  In {source}: {reason}")
        return False

    print(f"PASS: Verified {total_links_checked} internal relative links across all files. Zero broken links.")
    return True

def run_browser_tests():
    print("[TEST 3/5] Starting Headless Chrome for multi-page console & layout validation...")
    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--window-size=1440,900")
    chrome_options.set_capability("goog:loggingPrefs", {"browser": "ALL"})

    driver = webdriver.Chrome(options=chrome_options)
    failed_pages = []

    try:
        set_viewport(driver, 1440, 900)

        routes_file = ROOT_DIR / "tools" / "routes.json"
        with open(routes_file, "r", encoding="utf-8") as f:
            routes = json.load(f)

        pages_to_test = [r["path"] for r in routes]
        pages_to_test.append("404.html")

        print(f"Checking 0 console errors and horizontal overflow across {len(pages_to_test)} pages...")

        for p in pages_to_test:
            url = f"http://127.0.0.1:{PORT}/{p}"
            driver.get(url)
            time.sleep(0.12)

            logs = driver.get_log("browser")
            errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon.ico" not in log["message"]]
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")

            if errors or is_overflow:
                failed_pages.append((p, errors, is_overflow))

        if failed_pages:
            print(f"FAIL: {len(failed_pages)} pages failed checks:")
            for p, errs, ovf in failed_pages:
                print(f"  Page: {p} | Overflow: {ovf} | Errors: {errs}")
            return False

        print(f"PASS: All {len(pages_to_test)} pages loaded with 0 console errors and 0 horizontal overflow.")

        # TEST 4: Responsive resolutions & Hamburger menu
        print("[TEST 4/5] Testing responsive layouts (375px mobile, 1280px breakpoint, 1440px desktop)...")
        set_viewport(driver, 375, 812)
        driver.get(f"http://127.0.0.1:{PORT}/index.html")
        time.sleep(0.2)

        mobile_toggle = driver.find_element(By.ID, "mobile-menu-toggle")
        if not mobile_toggle.is_displayed():
            print("FAIL: Mobile menu toggle button should be visible at 375px!")
            return False

        # Click hamburger menu
        mobile_toggle.click()
        time.sleep(0.3)
        drawer = driver.find_element(By.ID, "mobile-drawer")
        drawer_classes = drawer.get_attribute("class")
        if "translate-x-0" not in drawer_classes and "is-open" not in drawer_classes:
            print("FAIL: Mobile drawer did not open after toggle click!")
            return False

        # Close mobile drawer
        close_btn = driver.find_element(By.ID, "mobile-menu-close")
        close_btn.click()
        time.sleep(0.3)

        # Test at 1280px (breakpoint)
        set_viewport(driver, 1280, 900)
        time.sleep(0.2)
        if mobile_toggle.is_displayed():
            print("FAIL: Mobile menu toggle should be hidden at 1280px (xl breakpoint)!")
            return False

        desktop_nav = driver.find_element(By.CSS_SELECTOR, "nav[aria-label='Menu chính']")
        if not desktop_nav.is_displayed():
            print("FAIL: Desktop navigation should be visible at 1280px!")
            return False

        print("PASS: Responsive header behavior verified at 375px and 1280px.")

        # TEST 5: Subpage interactions (search redirect & prefillQuote redirect)
        print("[TEST 5/5] Testing cross-page search & prefillQuote redirections...")
        
        # Test 5A: Search redirect from subpage
        driver.get(f"http://127.0.0.1:{PORT}/gioi-thieu/index.html")
        time.sleep(0.2)
        search_toggle = driver.find_element(By.ID, "header-search-toggle")
        search_toggle.click()
        time.sleep(0.2)

        search_input = driver.find_element(By.ID, "header-search-input")
        search_input.send_keys("vuong")
        search_input.send_keys(Keys.ENTER)
        time.sleep(0.6)

        curr_url = driver.current_url
        if "san-pham" not in curr_url or "q=vuong" not in curr_url:
            print(f"FAIL: Expected search redirect to san-pham/?q=vuong, got {curr_url}")
            return False
        print(f"PASS: Subpage search successfully redirected to {curr_url}")

        # Test 5B: prefillQuote redirect from subpage to contact page
        driver.get(f"http://127.0.0.1:{PORT}/gioi-thieu/index.html")
        time.sleep(0.2)
        driver.execute_script("window.prefillQuote({ product: 'Ống gió vuông bích TDC', province: 'An Giang' });")
        time.sleep(0.6)

        curr_url = driver.current_url
        if "lien-he" not in curr_url or "#bao-gia" not in curr_url:
            print(f"FAIL: Expected prefillQuote redirect to lien-he/...#bao-gia, got {curr_url}")
            return False

        vol_input = driver.find_element(By.ID, "quote-volume")
        if "Ống gió vuông" not in vol_input.get_attribute("value"):
            print(f"FAIL: Form input was not prefilled! Value: {vol_input.get_attribute('value')}")
            return False

        print(f"PASS: window.prefillQuote redirected to {curr_url} with form prefilled successfully.")
        return True

    finally:
        driver.quit()

if __name__ == "__main__":
    server = start_server()
    print("=" * 60)
    print("PHÚC THỊNH KG - SUITE KIỂM THỬ TỰ ĐỘNG BƯỚC 0")
    print("=" * 60)

    t1 = test_sync_layout_check()
    t2 = test_relative_links()
    t3 = run_browser_tests()

    print("=" * 60)
    if t1 and t2 and t3:
        print("ALL TESTS PASSED! Bước 0 hoàn toàn đạt chuẩn nghiệm thu.")
        sys.exit(0)
    else:
        print("TESTS FAILED! Vui lòng kiểm tra các lỗi trên.")
        sys.exit(1)
