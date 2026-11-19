import os
import sys
import time
import json
import threading
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By

PORT = 8105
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

def main():
    print("=== BẮT ĐẦU KIỂM THỬ TOÀN DIỆN CHO AGENT 1 (9 TRANG CHI TIẾT) ===")
    server = start_server()
    time.sleep(1)

    chrome_options = Options()
    chrome_options.add_argument('--headless=new')
    chrome_options.add_argument('--disable-gpu')
    chrome_options.add_argument('--no-sandbox')
    chrome_options.add_argument('--disable-dev-shm-usage')
    chrome_options.set_capability('goog:loggingPrefs', {'browser': 'ALL'})

    driver = webdriver.Chrome(options=chrome_options)
    driver.set_window_size(1440, 900)

    pages = [
        {
            'path': 'du-an/du-an-mau/index.html',
            'id': 'chi-tiet-du-an',
            'type': 'du-an'
        },
        {
            'path': 'thi-cong/ong-gio-dieu-hoa/index.html',
            'id': 'dich-vu-ong-gio-dieu-hoa',
            'slug': 'ong-gio-dieu-hoa',
            'type': 'dich-vu'
        },
        {
            'path': 'thi-cong/thong-gio-hut-khoi/index.html',
            'id': 'dich-vu-thong-gio-hut-khoi',
            'slug': 'thong-gio-hut-khoi',
            'type': 'dich-vu'
        },
        {
            'path': 'thi-cong/chong-chay-tao-ap/index.html',
            'id': 'dich-vu-chong-chay-tao-ap',
            'slug': 'chong-chay-tao-ap',
            'type': 'dich-vu'
        },
        {
            'path': 'thi-cong/ong-gio-kho-lanh/index.html',
            'id': 'dich-vu-ong-gio-kho-lanh',
            'slug': 'ong-gio-kho-lanh',
            'type': 'dich-vu'
        },
        {
            'path': 'thi-cong/bao-tri-cai-tao/index.html',
            'id': 'dich-vu-bao-tri-cai-tao',
            'slug': 'bao-tri-cai-tao',
            'type': 'dich-vu'
        },
        {
            'path': 'tin-tuc/bang-gia-ong-gio-tham-khao/index.html',
            'id': 'bai-viet-bang-gia-ong-gio-tham-khao',
            'slug': 'bang-gia-ong-gio-tham-khao',
            'type': 'bai-viet'
        },
        {
            'path': 'tin-tuc/chon-ong-gio-nha-xuong-kho-lanh/index.html',
            'id': 'bai-viet-chon-ong-gio-nha-xuong-kho-lanh',
            'slug': 'chon-ong-gio-nha-xuong-kho-lanh',
            'type': 'bai-viet'
        },
        {
            'path': 'tin-tuc/quy-trinh-thi-cong-ong-gio/index.html',
            'id': 'bai-viet-quy-trinh-thi-cong-ong-gio',
            'slug': 'quy-trinh-thi-cong-ong-gio',
            'type': 'bai-viet'
        }
    ]

    breakpoints = [375, 768, 1024, 1280, 1440]
    results = {}
    total_errors = 0

    out_dir = ROOT_DIR / '_kiem-thu'
    out_dir.mkdir(exist_ok=True)

    for p in pages:
        page_path = p['path']
        page_url = f"http://127.0.0.1:{PORT}/{page_path}"
        p_id = p['id']
        print(f"\n[KIỂM THỬ TRANG] {page_path}")
        results[page_path] = {'errors': [], 'breakpoints': {}}

        # Kiểm tra console errors và overflow ở các breakpoint
        for bp in breakpoints:
            set_viewport(driver, bp, 800)
            driver.get(page_url)
            time.sleep(0.3)

            # Lấy console logs
            browser_logs = driver.get_log('browser')
            severe_logs = [l['message'] for l in browser_logs if l['level'] == 'SEVERE']
            if severe_logs:
                print(f"  [!] {bp}px SEVERE console error: {severe_logs}")
                results[page_path]['errors'].extend(severe_logs)
                total_errors += len(severe_logs)

            # Kiểm tra tràn ngang
            scroll_width = driver.execute_script("return document.documentElement.scrollWidth")
            client_width = driver.execute_script("return document.documentElement.clientWidth")
            is_overflow = scroll_width > client_width
            if is_overflow:
                diff = scroll_width - client_width
                print(f"  [X] TRÀN NGANG tại {bp}px! scrollWidth={scroll_width}, clientWidth={client_width}, d={diff}")
                results[page_path]['errors'].append(f"Horizontal overflow at {bp}px (+{diff}px)")
                total_errors += 1
            else:
                pass

            results[page_path]['breakpoints'][bp] = {
                'scrollWidth': scroll_width,
                'clientWidth': client_width,
                'overflow': is_overflow
            }

            # Chụp ảnh ở 375px và 1440px
            if bp in (375, 1440):
                # Full page screenshot
                total_height = driver.execute_script("return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)")
                set_viewport(driver, bp, min(total_height, 16384))
                time.sleep(0.2)
                shot_name = f"{p_id}-{bp}.png"
                driver.save_screenshot(str(out_dir / shot_name))
                print(f"  [OK] Đã chụp ảnh {shot_name} (height={total_height}px)")
                
                # Nếu là trang đại diện thì lưu thêm file chuẩn tên page-id
                if p['type'] == 'du-an' and bp in (375, 1440):
                    driver.save_screenshot(str(out_dir / f"chi-tiet-du-an-{bp}.png"))
                elif p['slug'] == 'ong-gio-dieu-hoa' and bp in (375, 1440):
                    driver.save_screenshot(str(out_dir / f"dich-vu-{bp}.png"))
                elif p['slug'] == 'bang-gia-ong-gio-tham-khao' and bp in (375, 1440):
                    driver.save_screenshot(str(out_dir / f"bai-viet-{bp}.png"))

        # Kiểm tra tính năng logic riêng từng trang
        set_viewport(driver, 1440, 900)
        driver.get(page_url)
        time.sleep(0.3)

        if p['type'] == 'du-an':
            # Kiểm tra số lượng ảnh lightbox
            lightbox_items = driver.find_elements(By.CSS_SELECTOR, '[data-lightbox="du-an"]')
            print(f"  [Logic] Nhóm du-an có {len(lightbox_items)} ảnh trong lightbox")
            if len(lightbox_items) != 7:
                print(f"  [!] LỖI: Dự án cần đúng 7 ảnh lightbox (hiện có {len(lightbox_items)})")
                total_errors += 1
            else:
                print("  [OK] Đủ 7 ảnh lightbox (ảnh lớn + 6 ảnh lưới).")

            # Kiểm tra rail
            rail_items = driver.find_elements(By.CSS_SELECTOR, '.rail > *')
            print(f"  [Logic] Rail dự án khác có {len(rail_items)} thẻ")
            if len(rail_items) != 4:
                print(f"  [!] LỖI: Rail cần đúng 4 thẻ (hiện có {len(rail_items)})")
                total_errors += 1
            else:
                print("  [OK] Rail dự án khác có đúng 4 thẻ.")

            # Kiểm tra bảng không tràn ở 375px
            set_viewport(driver, 375, 800)
            driver.get(page_url)
            time.sleep(0.2)
            table_el = driver.find_element(By.CSS_SELECTOR, '.table-du-an')
            table_scroll = driver.execute_script("return arguments[0].scrollWidth", table_el)
            table_client = driver.execute_script("return arguments[0].clientWidth", table_el)
            if table_scroll > table_client + 2:
                print(f"  [!] LỖI: Bảng thông tin tràn ngang ở 375px! scroll={table_scroll}, client={table_client}")
                total_errors += 1
            else:
                print(f"  [OK] Bảng thông tin không tràn ngang ở 375px (scroll={table_scroll}, client={table_client}).")

        elif p['type'] == 'dich-vu':
            # Kiểm tra rail có đúng 4 thẻ và không chứa chính nó
            rail_links = [a.get_attribute('href') for a in driver.find_elements(By.CSS_SELECTOR, '.rail a')]
            rail_items = driver.find_elements(By.CSS_SELECTOR, '.rail > *')
            print(f"  [Logic] Rail dịch vụ khác có {len(rail_items)} thẻ")
            if len(rail_items) != 4:
                print(f"  [!] LỖI: Rail dịch vụ khác cần đúng 4 thẻ (hiện có {len(rail_items)})")
                total_errors += 1
            has_self = any(p['slug'] in l for l in rail_links if l)
            if has_self:
                print(f"  [!] LỖI: Rail chứa chính dịch vụ hiện tại ({p['slug']})!")
                total_errors += 1
            else:
                print("  [OK] Rail không chứa chính dịch vụ hiện tại.")

            # Kiểm tra nút nhận báo giá có chứa param ?dv=<slug>
            btn_quote = driver.find_element(By.CSS_SELECTOR, 'a[data-quote-service]')
            href_quote = btn_quote.get_attribute('href')
            if f"?dv={p['slug']}" in href_quote:
                print(f"  [OK] Nút báo giá chứa đúng query param: {href_quote}")
            else:
                print(f"  [!] LỖI: Nút báo giá sai href: {href_quote}")
                total_errors += 1

        elif p['type'] == 'bai-viet':
            # Kiểm tra thời gian đọc
            reading_time = driver.find_element(By.ID, 'reading-time').text
            print(f"  [Logic] Reading time hiển thị: '{reading_time}'")
            if not reading_time or 'phút đọc' not in reading_time:
                print(f"  [!] LỖI: Reading time không hợp lệ: '{reading_time}'")
                total_errors += 1
            else:
                print("  [OK] Reading time hợp lệ.")

            # Kiểm tra TOC
            toc_links = driver.find_elements(By.CSS_SELECTOR, '#toc-desktop-nav .toc-link')
            print(f"  [Logic] Mục lục sinh ra {len(toc_links)} mục")
            if len(toc_links) < 3:
                print(f"  [!] LỖI: TOC có quá ít mục ({len(toc_links)})")
                total_errors += 1
            else:
                print(f"  [OK] TOC hợp lệ với {len(toc_links)} mục.")

            # Kiểm tra nút copy link
            btn_copy = driver.find_element(By.ID, 'btn-copy-link')
            driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", btn_copy)
            time.sleep(0.1)
            driver.execute_script("arguments[0].click();", btn_copy)
            time.sleep(0.2)
            toast_text = driver.find_element(By.ID, 'global-toast-message').text
            print(f"  [Logic] Bấm copy link -> Toast message: '{toast_text}'")
            if not toast_text:
                print("  [!] LỖI: Toast không hiển thị thông báo copy")
                total_errors += 1
            else:
                print("  [OK] Toast copy link hoạt động tốt.")

            # Kiểm tra rail
            rail_items = driver.find_elements(By.CSS_SELECTOR, '.rail > *')
            print(f"  [Logic] Rail bài viết liên quan có {len(rail_items)} thẻ")
            if len(rail_items) != 4:
                print(f"  [!] LỖI: Rail bài viết liên quan cần 4 thẻ (hiện có {len(rail_items)})")
                total_errors += 1
            else:
                print("  [OK] Rail bài viết liên quan có đúng 4 thẻ.")

    driver.quit()

    with open(out_dir / 'agent1-test-results.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print("\n============================================================")
    if total_errors == 0:
        print("TẤT CẢ 9 TRANG ĐẠT CHUẨN 100%! 0 LỖI CONSOLE, 0 TRÀN NGANG, ĐẦY ĐỦ TÍNH NĂNG.")
    else:
        print(f"CÒN {total_errors} LỖI CẦN XỬ LÝ!")
    print("============================================================")
    sys.exit(total_errors)

if __name__ == '__main__':
    main()
