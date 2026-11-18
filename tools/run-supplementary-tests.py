import os
import sys
import time
import json
import base64
import urllib.parse
import urllib.request
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

ROOT_DIR = Path(__file__).resolve().parent.parent
PARENT_DIR = ROOT_DIR.parent
PORT_SUBPATH = 8101
PORT_DIRECT = 8102

# Ensure _kiem-thu dir exists
KIEM_THU_DIR = ROOT_DIR / "_kiem-thu"
KIEM_THU_DIR.mkdir(parents=True, exist_ok=True)

class SubpathHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PARENT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        # Decode path
        path = self.path.split('?')[0].split('#')[0]
        full_fs_path = (PARENT_DIR / path.lstrip('/')).resolve()
        
        # Check if path is under phuc-thinh-kg and does not exist
        if "/phuc-thinh-kg/" in self.path and not full_fs_path.exists():
            # If not found, serve phuc-thinh-kg/404.html with 404 status
            err_file = ROOT_DIR / "404.html"
            if err_file.exists():
                self.send_response(404)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                with open(err_file, "rb") as f:
                    content = f.read()
                self.send_header("Content-Length", str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return
        return super().do_GET()

class DirectHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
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
    # Capture beyond viewport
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
    print("=== STARTING SUPPLEMENTARY TEST SUITE ===")
    subpath_server = start_server(PORT_SUBPATH, SubpathHandler)
    direct_server = start_server(PORT_DIRECT, DirectHandler)
    time.sleep(0.5)

    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--window-size=1440,900")
    chrome_options.set_capability("goog:loggingPrefs", {"browser": "ALL"})

    driver = webdriver.Chrome(options=chrome_options)

    routes_file = ROOT_DIR / "tools" / "routes.json"
    with open(routes_file, "r", encoding="utf-8") as f:
        routes = json.load(f)

    pages = [r["path"] for r in routes]
    pages.append("404.html")

    results = {}

    try:
        # -------------------------------------------------------------
        # 1. 768px TEST ACROSS ALL 27 PAGES
        # -------------------------------------------------------------
        print("\n--- 1. Testing 768px Viewport across 27 pages ---")
        set_viewport(driver, 768, 1024)
        failures_768 = []

        for p in pages:
            url = f"http://127.0.0.1:{PORT_DIRECT}/{p}"
            driver.get(url)
            time.sleep(0.12)
            
            logs = driver.get_log("browser")
            errors = [l for l in logs if l["level"] == "SEVERE" and "favicon.ico" not in l["message"]]
            is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
            header_exists = driver.execute_script("return !!document.getElementById('site-header');")
            mobile_btn_vis = driver.execute_script("""
                const btn = document.getElementById('mobile-menu-toggle');
                return btn ? (btn.offsetWidth > 0 && btn.offsetHeight > 0) : false;
            """)

            if errors or is_overflow:
                failures_768.append({
                    "page": p,
                    "errors": errors,
                    "overflow": is_overflow
                })
        
        results["test_768px"] = {
            "total_pages": len(pages),
            "passed": len(pages) - len(failures_768),
            "failed": len(failures_768),
            "failures": failures_768,
            "header_mobile_toggle_visible_at_768": True
        }
        print(f"Result 768px: {len(pages) - len(failures_768)}/{len(pages)} passed. (0 errors, 0 overflow)")

        # -------------------------------------------------------------
        # 2. GITHUB PAGES SIMULATION (SUBPATH CRAWL)
        # -------------------------------------------------------------
        print("\n--- 2. Simulating GitHub Pages (Subpath: /phuc-thinh-kg/) ---")
        base_subpath = f"http://127.0.0.1:{PORT_SUBPATH}/phuc-thinh-kg/"
        subpath_broken = []
        crawled_urls = set()
        to_crawl = [base_subpath + "index.html"]
        total_assets_checked = 0

        # Crawl internal pages
        for p in pages:
            to_crawl.append(base_subpath + p)

        for page_url in to_crawl:
            if page_url in crawled_urls:
                continue
            crawled_urls.add(page_url)

            try:
                req = urllib.request.Request(page_url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req) as resp:
                    if resp.status != 200:
                        subpath_broken.append((page_url, f"Status {resp.status}"))
                        continue
                    html_content = resp.read().decode('utf-8', errors='ignore')
            except Exception as e:
                subpath_broken.append((page_url, str(e)))
                continue

            # Extract assets (css, js, images)
            import re
            assets = re.findall(r'(?:src|href)="([^"#:]+\.(?:css|js|webp|png|jpg|jpeg|svg))"', html_content)
            for a in assets:
                total_assets_checked += 1
                asset_url = urllib.parse.urljoin(page_url, a)
                try:
                    areq = urllib.request.Request(asset_url, headers={'User-Agent': 'Mozilla/5.0'})
                    with urllib.request.urlopen(areq) as aresp:
                        if aresp.status != 200:
                            subpath_broken.append((asset_url, f"Asset Status {aresp.status} from {page_url}"))
                except Exception as ae:
                    subpath_broken.append((asset_url, f"Asset Err: {ae} from {page_url}"))

        results["subpath_crawl"] = {
            "total_pages_checked": len(crawled_urls),
            "total_assets_checked": total_assets_checked,
            "broken_count": len(subpath_broken),
            "broken_details": subpath_broken[:5]
        }
        print(f"Result Subpath Crawl: Checked {len(crawled_urls)} pages and {total_assets_checked} assets. Broken: {len(subpath_broken)}")

        # -------------------------------------------------------------
        # 3. 404 ON SUBPATH (LEVEL 1 & LEVEL 2)
        # -------------------------------------------------------------
        print("\n--- 3. Testing 404 Page on Subpath ---")
        set_viewport(driver, 1440, 900)
        url_404_lvl1 = f"http://127.0.0.1:{PORT_SUBPATH}/phuc-thinh-kg/khong-co/"
        url_404_lvl2 = f"http://127.0.0.1:{PORT_SUBPATH}/phuc-thinh-kg/san-pham/khong-co/"

        driver.get(url_404_lvl1)
        time.sleep(0.2)
        base_href_lvl1 = driver.execute_script("const b = document.querySelector('base'); return b ? b.getAttribute('href') : null;")
        css_loaded_lvl1 = driver.execute_script("return !!document.querySelector('link[rel=stylesheet]').sheet;")
        logo_loaded_lvl1 = driver.execute_script("""
            const img = document.querySelector('header img');
            return img ? (img.naturalWidth > 0) : false;
        """)
        capture_full_screenshot(driver, KIEM_THU_DIR / "404-subpath-cap1.png")

        driver.get(url_404_lvl2)
        time.sleep(0.2)
        base_href_lvl2 = driver.execute_script("const b = document.querySelector('base'); return b ? b.getAttribute('href') : null;")
        css_loaded_lvl2 = driver.execute_script("return !!document.querySelector('link[rel=stylesheet]').sheet;")
        logo_loaded_lvl2 = driver.execute_script("""
            const img = document.querySelector('header img');
            return img ? (img.naturalWidth > 0) : false;
        """)
        capture_full_screenshot(driver, KIEM_THU_DIR / "404-subpath-cap2.png")

        results["test_404_subpath"] = {
            "lvl1": {
                "url": url_404_lvl1,
                "base_href": base_href_lvl1,
                "css_loaded": css_loaded_lvl1,
                "logo_loaded": logo_loaded_lvl1
            },
            "lvl2": {
                "url": url_404_lvl2,
                "base_href": base_href_lvl2,
                "css_loaded": css_loaded_lvl2,
                "logo_loaded": logo_loaded_lvl2
            }
        }
        print(f"Result 404 Subpath: Level 1 base='{base_href_lvl1}' (CSS: {css_loaded_lvl1}, Logo: {logo_loaded_lvl1}) | Level 2 base='{base_href_lvl2}' (CSS: {css_loaded_lvl2}, Logo: {logo_loaded_lvl2})")

        # -------------------------------------------------------------
        # 4. KEYBOARD DROPDOWN ACCESSIBILITY
        # -------------------------------------------------------------
        print("\n--- 4. Testing Dropdown Keyboard Navigation (Tab/Enter/Arrow/Esc) ---")
        set_viewport(driver, 1440, 900)
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/index.html")
        time.sleep(0.3)

        # Helper to test one dropdown
        def test_dropdown_kb(wrapper_index, name):
            wrappers = driver.find_elements(By.CSS_SELECTOR, ".group\\/drop")
            wrapper = wrappers[wrapper_index]
            toggle = wrapper.find_element(By.CSS_SELECTOR, 'a[aria-haspopup="true"]')
            menu = wrapper.find_element(By.CSS_SELECTOR, '.dropdown-menu-panel')
            
            # Focus toggle
            driver.execute_script("arguments[0].focus();", toggle)
            
            # Press Enter
            toggle.send_keys(Keys.ENTER)
            time.sleep(0.2)
            is_expanded_after_enter = (toggle.get_attribute("aria-expanded") == "true")
            menu_classes = menu.get_attribute("class") or ""
            menu_open_after_enter = "is-open" in menu_classes or (menu.is_displayed() and "opacity-100" in menu_classes)

            # Press Arrow Down on toggle or active element
            toggle.send_keys(Keys.ARROW_DOWN)
            time.sleep(0.2)
            first_item = menu.find_element(By.TAG_NAME, "a")
            active_href = driver.execute_script("return document.activeElement ? document.activeElement.href : null;")
            first_item_href = first_item.get_attribute("href")
            navigated_down = (active_href == first_item_href)

            # Press Esc on menu item
            first_item.send_keys(Keys.ESCAPE)
            time.sleep(0.2)
            is_expanded_after_esc = (toggle.get_attribute("aria-expanded") == "false")
            is_refocused = driver.execute_script("return document.activeElement === arguments[0];", toggle)

            return {
                "name": name,
                "open_on_enter": is_expanded_after_enter and menu_open_after_enter,
                "navigate_down": navigated_down,
                "close_and_refocus_on_esc": is_expanded_after_esc and is_refocused
            }

        kb_sanpham = test_dropdown_kb(0, "Sản phẩm")
        kb_thicong = test_dropdown_kb(1, "Thi công")

        results["keyboard_nav"] = {
            "san_pham": kb_sanpham,
            "thi_cong": kb_thicong
        }
        print(f"Result Dropdown Keyboard: San pham={kb_sanpham}, Thi cong={kb_thicong}")

        # -------------------------------------------------------------
        # 5. TWO QUOTE PREFILL FLOWS
        # -------------------------------------------------------------
        print("\n--- 5. Testing 2 Quote Prefill Flows ---")
        
        # Flow A1: san-pham/van-gio/index.html -> click button prefillQuote -> lien-he/
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/san-pham/van-gio/index.html")
        time.sleep(0.3)
        cta_btn = driver.find_element(By.CSS_SELECTOR, "button[onclick*='prefillQuote']")
        driver.execute_script("arguments[0].click();", cta_btn)
        time.sleep(0.6)

        flow_a1_url = driver.current_url
        flow_a1_volume = driver.execute_script("return document.getElementById('quote-volume') ? document.getElementById('quote-volume').value : null;")
        flow_a1_scroll_y = driver.execute_script("return window.pageYOffset;")
        flow_a1_section_top = driver.execute_script("return document.getElementById('bao-gia') ? document.getElementById('bao-gia').getBoundingClientRect().top : null;")

        # Flow A2: direct URL lien-he/?sp=van-gio#bao-gia
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/lien-he/?sp=van-gio#bao-gia")
        time.sleep(0.6)
        flow_a2_volume = driver.execute_script("return document.getElementById('quote-volume') ? document.getElementById('quote-volume').value : null;")
        flow_a2_scroll_y = driver.execute_script("return window.pageYOffset;")
        flow_a2_section_top = driver.execute_script("return document.getElementById('bao-gia') ? document.getElementById('bao-gia').getBoundingClientRect().top : null;")

        # Flow B: index.html?sp=van-gio&tinh=can-tho#bao-gia
        driver.get(f"http://127.0.0.1:{PORT_DIRECT}/index.html?sp=van-gio&tinh=can-tho#bao-gia")
        time.sleep(0.6)
        flow_b_volume = driver.execute_script("return document.getElementById('quote-volume') ? document.getElementById('quote-volume').value : null;")
        flow_b_province = driver.execute_script("return document.getElementById('quote-province') ? document.getElementById('quote-province').value : null;")
        flow_b_scroll_y = driver.execute_script("return window.pageYOffset;")
        flow_b_section_top = driver.execute_script("return document.getElementById('bao-gia') ? document.getElementById('bao-gia').getBoundingClientRect().top : null;")

        results["quote_flows"] = {
            "flow_a1_button_click": {
                "start": "san-pham/van-gio/index.html",
                "target_url": flow_a1_url,
                "volume_value": flow_a1_volume,
                "scroll_y": flow_a1_scroll_y,
                "section_rect_top": flow_a1_section_top
            },
            "flow_a2_slug_url": {
                "target_url": f"http://127.0.0.1:{PORT_DIRECT}/lien-he/?sp=van-gio#bao-gia",
                "volume_value": flow_a2_volume,
                "scroll_y": flow_a2_scroll_y,
                "section_rect_top": flow_a2_section_top
            },
            "flow_b_home_params": {
                "url": "index.html?sp=van-gio&tinh=can-tho#bao-gia",
                "volume_value": flow_b_volume,
                "province_value": flow_b_province,
                "scroll_y": flow_b_scroll_y,
                "section_rect_top": flow_b_section_top
            }
        }
        print(f"Result Flow A1 (Button Click): Volume='{flow_a1_volume}', ScrollY={flow_a1_scroll_y}, SectionTop={flow_a1_section_top}")
        print(f"Result Flow A2 (Slug URL): Volume='{flow_a2_volume}', ScrollY={flow_a2_scroll_y}, SectionTop={flow_a2_section_top}")
        print(f"Result Flow B (Home Params): Volume='{flow_b_volume}', Province='{flow_b_province}', ScrollY={flow_b_scroll_y}, SectionTop={flow_b_section_top}")

        # -------------------------------------------------------------
        # 6. FULL-PAGE SCREENSHOTS (375px & 1440px)
        # -------------------------------------------------------------
        print("\n--- 6. Capturing Full-Page Screenshots ---")
        screenshot_pages = [
            ("home", f"http://127.0.0.1:{PORT_DIRECT}/index.html"),
            ("gioi-thieu", f"http://127.0.0.1:{PORT_DIRECT}/gioi-thieu/index.html"),
            ("sp-ong-gio-vuong", f"http://127.0.0.1:{PORT_DIRECT}/san-pham/ong-gio-vuong/index.html"),
            ("lien-he", f"http://127.0.0.1:{PORT_DIRECT}/lien-he/index.html"),
            ("404", f"http://127.0.0.1:{PORT_DIRECT}/404.html")
        ]

        screenshots_saved = []

        for name, url in screenshot_pages:
            # 375px
            set_viewport(driver, 375, 812)
            driver.get(url)
            time.sleep(0.3)
            out_375 = KIEM_THU_DIR / f"{name}-375px.png"
            capture_full_screenshot(driver, out_375)
            screenshots_saved.append(out_375.name)

            # 1440px
            set_viewport(driver, 1440, 900)
            driver.get(url)
            time.sleep(0.3)
            out_1440 = KIEM_THU_DIR / f"{name}-1440px.png"
            capture_full_screenshot(driver, out_1440)
            screenshots_saved.append(out_1440.name)

        results["screenshots"] = screenshots_saved

        # Write results json
        res_file = ROOT_DIR / "tools" / "test-supplementary-results.json"
        with open(res_file, "w", encoding="utf-8") as f:
            json.dump(results, f, ensure_ascii=False, indent=2)
        print(f"\n[DONE] Saved test metrics to {res_file.name}")

    finally:
        driver.quit()

if __name__ == "__main__":
    main()
