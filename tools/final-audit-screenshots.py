import os
import sys
import time
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.chrome.options import Options

PORT = 8098
ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT_DIR / "_kiem-thu"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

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

def main():
    server = start_server()
    print(f"Server started on http://127.0.0.1:{PORT}")

    routes_file = ROOT_DIR / "tools" / "routes.json"
    with open(routes_file, "r", encoding="utf-8") as f:
        routes = json.load(f)

    test_pages = []
    for r in routes:
        test_pages.append({
            "id": r["id"],
            "path": r["path"],
            "url": f"http://127.0.0.1:{PORT}/{r['path']}"
        })
    test_pages.append({
        "id": "404",
        "path": "404.html",
        "url": f"http://127.0.0.1:{PORT}/404.html"
    })

    chrome_options = Options()
    chrome_options.add_argument('--headless=new')
    chrome_options.add_argument('--no-sandbox')
    chrome_options.add_argument('--disable-dev-shm-usage')
    chrome_options.add_argument('--disable-gpu')
    chrome_options.set_capability('goog:loggingPrefs', {'browser': 'ALL'})

    driver = webdriver.Chrome(options=chrome_options)
    
    viewports = [
        (375, 812, "375"),
        (768, 1024, "768"),
        (1024, 768, "1024"),
        (1280, 800, "1280"),
        (1440, 900, "1440")
    ]

    results = []

    print(f"Beginning full site audit & screenshots for {len(test_pages)} pages across {len(viewports)} viewports...")

    for page in test_pages:
        page_id = page["id"]
        page_res = {
            "id": page_id,
            "path": page["path"],
            "viewports": {}
        }
        print(f"Auditing page: {page_id} ({page['path']})...")

        for width, height, vp_name in viewports:
            set_viewport(driver, width, height)
            driver.get(page["url"])
            time.sleep(0.3)

            # Check horizontal overflow
            scroll_width = driver.execute_script("return document.documentElement.scrollWidth;")
            inner_width = driver.execute_script("return window.innerWidth;")
            has_overflow = scroll_width > inner_width

            # Check console errors
            logs = driver.get_log('browser')
            severe_errors = [l for l in logs if l['level'] == 'SEVERE' and 'favicon.ico' not in l['message']]

            page_res["viewports"][vp_name] = {
                "overflow": has_overflow,
                "scroll_width": scroll_width,
                "inner_width": inner_width,
                "console_errors": len(severe_errors)
            }

            # Capture screenshots for 375 and 1440
            if vp_name in ["375", "1440"]:
                shot_filename = f"final-{page_id}-{vp_name}.png"
                shot_path = OUTPUT_DIR / shot_filename
                driver.save_screenshot(str(shot_path))

        results.append(page_res)

    driver.quit()
    server.shutdown()

    results_file = ROOT_DIR / "_kiem-thu" / "final-test-results.json"
    with open(results_file, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print("\n=== AUDIT SUMMARY ===")
    all_clean = True
    for r in results:
        for vp_name, data in r["viewports"].items():
            if data["overflow"] or data["console_errors"] > 0:
                print(f"ISSUE in {r['id']} at {vp_name}px: overflow={data['overflow']}, console_errors={data['console_errors']}")
                all_clean = False

    if all_clean:
        print(f"ALL {len(test_pages)} PAGES x 5 VIEWPORTS: 0 CONSOLE ERRORS, 0 HORIZONTAL OVERFLOW!")
    else:
        print("Some issues were found.")

if __name__ == "__main__":
    main()
