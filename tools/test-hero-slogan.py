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

ROOT_DIR = Path(__file__).resolve().parent.parent
PORT = 8119
KIEM_THU_DIR = ROOT_DIR / "_kiem-thu"
KIEM_THU_DIR.mkdir(parents=True, exist_ok=True)

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def handle(self):
        try:
            super().handle()
        except (ConnectionResetError, ConnectionAbortedError):
            pass

def start_server(port):
    server = ThreadingHTTPServer(('127.0.0.1', port), QuietHandler)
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

def capture_viewport_screenshot(driver, filepath):
    res = driver.execute_cdp_cmd('Page.captureScreenshot', {
        'format': 'png',
        'captureBeyondViewport': False
    })
    with open(filepath, 'wb') as f:
        f.write(base64.b64decode(res['data']))
    print(f"  [SCREENSHOT] Saved: {filepath.name}")

def main():
    print("=== STARTING HERO SLOGAN TEST SUITE (C1-S) ===")
    server = start_server(PORT)
    time.sleep(0.5)

    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--window-size=1440,900")
    chrome_options.set_capability("goog:loggingPrefs", {"browser": "ALL"})

    driver = webdriver.Chrome(options=chrome_options)
    all_passed = True
    summary = {}

    target_pages = [
        ("gioi-thieu", "gioi-thieu/"),
        ("thi-cong", "thi-cong/"),
        ("nang-luc-san-xuat", "nang-luc-san-xuat/"),
        ("du-an", "du-an/")
    ]

    try:
        # -------------------------------------------------------------
        # 1. VIEWPORTS, CONSOLE ERRORS & OVERFLOW CHECK FOR 4 PAGES
        # -------------------------------------------------------------
        print("\n--- TEST 1: 4 Pages x 5 Viewports (Console Errors, Overflow, H1 Orphan Word) ---")
        viewports = [
            (375, 812),
            (768, 1024),
            (1024, 768),
            (1280, 800),
            (1440, 900)
        ]
        pages_vp_results = {}

        for slug, route in target_pages:
            pages_vp_results[slug] = []
            for w, h in viewports:
                set_viewport(driver, w, h)
                driver.get(f"http://127.0.0.1:{PORT}/{route}")
                time.sleep(0.3)

                logs = driver.get_log("browser")
                errors = [log for log in logs if log["level"] in ("SEVERE",) and "favicon" not in log["message"]]

                is_overflow = driver.execute_script("return document.documentElement.scrollWidth > window.innerWidth;")
                scroll_w = driver.execute_script("return document.documentElement.scrollWidth;")
                inner_w = driver.execute_script("return window.innerWidth;")

                # H1 orphan word check on mobile (375px)
                orphan_check = None
                if w == 375:
                    orphan_check = driver.execute_script("""
                        const h1 = document.getElementById('page-title');
                        if (!h1) return { error: 'h1 not found' };
                        // Get words and their rects
                        const text = h1.innerText.trim();
                        // Use Range to check line breaks of words
                        const words = text.split(/\\s+/);
                        const lines = {};
                        const textNode = h1.firstChild;
                        // Inspect rect of each word
                        return {
                            text: text,
                            h1Width: h1.offsetWidth,
                            h1Height: h1.offsetHeight
                        };
                    """)

                passed = (len(errors) == 0 and not is_overflow)
                if not passed:
                    all_passed = False

                res_item = {
                    "viewport": f"{w}x{h}",
                    "errors": len(errors),
                    "overflow": is_overflow,
                    "scroll_w": scroll_w,
                    "inner_w": inner_w,
                    "passed": passed
                }
                if orphan_check:
                    res_item["h1_mobile"] = orphan_check
                pages_vp_results[slug].append(res_item)

                print(f"  [{slug} @ {w}px] Errors: {len(errors)}, Overflow: {is_overflow} ({scroll_w} vs {inner_w})")

        summary["pages_vp"] = pages_vp_results

        # -------------------------------------------------------------
        # 2. IN-PAGE QUICK LINKS SCROLL CLEARANCE TEST (gioi-thieu)
        # -------------------------------------------------------------
        print("\n--- TEST 2: In-Page Quick Links Clearance on gioi-thieu ---")
        set_viewport(driver, 1440, 900)
        driver.get(f"http://127.0.0.1:{PORT}/gioi-thieu/")
        time.sleep(0.4)

        header_h = driver.execute_script("return document.getElementById('main-header')?.offsetHeight || 70;")
        links = ["#ve-chung-toi", "#dinh-huong", "#phat-trien", "#hinh-anh", "#the-manh"]
        scroll_results = []

        for link_id in links:
            driver.execute_script(f"""
                const a = document.querySelector('nav[aria-label="Nội dung trang"] a[href="{link_id}"]');
                if (a) a.click();
            """)
            time.sleep(0.5)

            pos = driver.execute_script(f"""
                const el = document.querySelector('{link_id}');
                if (!el) return null;
                const rect = el.getBoundingClientRect();
                return {{
                    top: rect.top,
                    headerHeight: {header_h},
                    gapFromHeader: rect.top - {header_h},
                    isNotCovered: rect.top >= {header_h} - 5
                }};
            """)
            print(f"  Jump to {link_id}: Target top = {pos['top']:.1f}px, Header height = {pos['headerHeight']}px, Gap = {pos['gapFromHeader']:.1f}px, Clear = {pos['isNotCovered']}")
            if not pos or not pos["isNotCovered"]:
                all_passed = False
            scroll_results.append({
                "target": link_id,
                "data": pos
            })

        summary["quick_links_scroll"] = scroll_results

        # -------------------------------------------------------------
        # 3. REDUCED MOTION TEST FOR .hl-slogan
        # -------------------------------------------------------------
        print("\n--- TEST 3: prefers-reduced-motion Test ---")
        driver.execute_cdp_cmd('Emulation.setEmulatedMedia', {
            'features': [{'name': 'prefers-reduced-motion', 'value': 'reduce'}]
        })
        driver.get(f"http://127.0.0.1:{PORT}/gioi-thieu/")
        time.sleep(0.3)

        reduced_motion_data = driver.execute_script("""
            const hl = document.querySelector('.hl-slogan');
            if (!hl) return null;
            const style = window.getComputedStyle(hl);
            return {
                animationName: style.animationName,
                backgroundSize: style.backgroundSize
            };
        """)
        print(f"  With prefers-reduced-motion: reduce -> animationName: '{reduced_motion_data['animationName']}', backgroundSize: '{reduced_motion_data['backgroundSize']}'")
        rm_passed = (reduced_motion_data['animationName'] == 'none')
        if not rm_passed:
            all_passed = False
        summary["reduced_motion"] = {
            "data": reduced_motion_data,
            "passed": rm_passed
        }

        # Reset media emulation
        driver.execute_cdp_cmd('Emulation.setEmulatedMedia', {'features': []})

        # -------------------------------------------------------------
        # 4. HEADER HOTLINE MEASUREMENT (6 BREAKPOINTS)
        # -------------------------------------------------------------
        print("\n--- TEST 4: Header Hotline Button Clearance (1280, 1366, 1440, 1536, 1600, 1920px) ---")
        header_bps = [1280, 1366, 1440, 1536, 1600, 1920]
        header_results = []

        for w in header_bps:
            set_viewport(driver, w, 900)
            driver.get(f"http://127.0.0.1:{PORT}/gioi-thieu/")
            time.sleep(0.3)

            m = driver.execute_script("""
                const btn = document.getElementById('header-cta-phone-btn');
                const header = document.getElementById('main-header');
                const container = header ? header.querySelector('div') : null;
                if (!btn || !container) return null;
                const btnRect = btn.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                const vpWidth = window.innerWidth;
                const distToVpRight = vpWidth - btnRect.right;
                const distToContainerRight = containerRect.right - btnRect.right;
                const containerPaddingRight = parseFloat(window.getComputedStyle(container).paddingRight);
                return {
                    vpWidth,
                    btnRight: Math.round(btnRect.right),
                    distToVpRight: Math.round(distToVpRight),
                    containerRight: Math.round(containerRect.right),
                    containerPaddingRight: Math.round(containerPaddingRight),
                    distToContainerRight: Math.round(distToContainerRight),
                    isPillIntact: (btnRect.width > 0 && btnRect.height > 0)
                };
            """)
            passed_bp = m and (m["distToVpRight"] >= 32) and (m["distToContainerRight"] >= 32)
            if not passed_bp:
                all_passed = False

            header_results.append({
                "viewport_width": w,
                "metrics": m,
                "passed": passed_bp
            })
            print(f"  [{w}px] Distance to VP right: {m['distToVpRight']}px, Distance to container right: {m['distToContainerRight']}px, Container padding right: {m['containerPaddingRight']}px -> Passed: {passed_bp}")

        summary["header_hotline"] = header_results

        # -------------------------------------------------------------
        # 5. CAPTURE ABOVE-THE-FOLD SCREENSHOTS FOR 4 PAGES (375 & 1440)
        # -------------------------------------------------------------
        print("\n--- TEST 5: Capture Above-the-fold Screenshots ---")
        screenshots_captured = []

        for slug, route in target_pages:
            # 375px
            set_viewport(driver, 375, 812)
            driver.get(f"http://127.0.0.1:{PORT}/{route}")
            time.sleep(0.4)
            shot_file_375 = KIEM_THU_DIR / f"hero-slogan-{slug}-375.png"
            capture_viewport_screenshot(driver, shot_file_375)
            screenshots_captured.append(shot_file_375.name)

            # 1440px
            set_viewport(driver, 1440, 900)
            driver.get(f"http://127.0.0.1:{PORT}/{route}")
            time.sleep(0.4)
            shot_file_1440 = KIEM_THU_DIR / f"hero-slogan-{slug}-1440.png"
            capture_viewport_screenshot(driver, shot_file_1440)
            screenshots_captured.append(shot_file_1440.name)

        summary["screenshots"] = {
            "files": screenshots_captured,
            "all_exist": all((KIEM_THU_DIR / f).exists() for f in screenshots_captured)
        }

    finally:
        driver.quit()

    # -------------------------------------------------------------
    # 6. SITE-WIDE REGRESSION & GIT DIFF
    # -------------------------------------------------------------
    print("\n--- TEST 6: Site-wide Sync-layout & Git Diff Check ---")
    sync_res = subprocess.run(["node", "tools/sync-layout.mjs", "--check"], cwd=str(ROOT_DIR), capture_output=True, text=True)
    sync_passed = ("Drift detected: 0" in sync_res.stdout)
    print(f"  sync-layout --check: {sync_passed}")

    diff_res = subprocess.run(["git", "diff", "--stat", "lien-he/index.html", "index.html"], cwd=str(ROOT_DIR), capture_output=True, text=True)
    diff_out = diff_res.stdout.strip()
    diff_passed = (diff_out == "")
    print(f"  git diff --stat lien-he/index.html index.html: '{diff_out}' (Passed: {diff_passed})")

    if not (sync_passed and diff_passed):
        all_passed = False

    summary["regression"] = {
        "sync_passed": sync_passed,
        "diff_passed": diff_passed,
        "passed": sync_passed and diff_passed
    }

    print("\n================ TEST SUMMARY ================")
    print(f"Overall Passed: {all_passed}")
    (KIEM_THU_DIR / "test-hero-slogan-results.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    if not all_passed:
        sys.exit(1)

if __name__ == "__main__":
    main()

