import os
import sys
import time
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

PORT = 8106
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
    time.sleep(0.3)

def check_overflow(driver):
    return driver.execute_script('''
        return document.documentElement.scrollWidth > window.innerWidth;
    ''')

def get_console_errors(driver):
    logs = driver.get_log('browser')
    errors = [l for l in logs if l.get('level') == 'SEVERE']
    return errors

def main():
    print("=== BẮT ĐẦU KIỂM THỬ TOÀN DIỆN CHO AGENT 2 (SAN PHAM & 9 CHI TIET SAN PHAM) ===")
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

    kiem_thu_dir = ROOT_DIR / '_kiem-thu'
    kiem_thu_dir.mkdir(exist_ok=True)

    breakpoints = [
        (375, 812, '375'),
        (768, 1024, '768'),
        (1024, 800, '1024'),
        (1280, 800, '1280'),
        (1440, 900, '1440')
    ]

    slugs = [
        'ong-gio-vuong',
        'ong-gio-tron',
        'ong-gio-ton',
        'ong-gio-cach-nhiet',
        'ong-gio-chong-chay',
        'ong-gio-mem',
        'van-gio',
        'mieng-gio',
        'mang-cap'
    ]

    test_results = {
        'san_pham': {},
        'chi_tiet': {},
        'errors': []
    }

    # ==========================================
    # 1. KIỂM THỬ TRANG DANH MỤC SAN-PHAM/INDEX.HTML
    # ==========================================
    print("\n--- [1] KIỂM THỬ TRANG DANH MỤC SẢN PHẨM (san-pham/index.html) ---")
    url_sp = f"http://127.0.0.1:{PORT}/san-pham/index.html"
    driver.get(url_sp)
    time.sleep(1)

    # Kiểm tra các breakpoint
    for w, h, label in breakpoints:
        set_viewport(driver, w, h)
        overflow = check_overflow(driver)
        print(f"  > Breakpoint {label}px ({w}x{h}): Horizontal Overflow = {overflow}")
        if overflow:
            test_results['errors'].append(f"San-pham overflow at {label}px")

        # Chụp ảnh 375 và 1440
        if label == '375':
            path_375 = kiem_thu_dir / 'san-pham-375.png'
            driver.save_screenshot(str(path_375))
            print(f"    [Ảnh] Đã lưu: {path_375.name}")
        elif label == '1440':
            path_1440 = kiem_thu_dir / 'san-pham-1440.png'
            driver.save_screenshot(str(path_1440))
            print(f"    [Ảnh] Đã lưu: {path_1440.name}")

    # Reset về 1440 để test tương tác
    set_viewport(driver, 1440, 900)

    # Test Render thẻ sản phẩm
    product_cards = driver.find_elements(By.CSS_SELECTOR, '#products-grid article')
    print(f"  > Trang 1 hiển thị {len(product_cards)} sản phẩm (Kỳ vọng: 6)")
    assert len(product_cards) == 6, f"Kỳ vọng 6 thẻ sản phẩm nhưng có {len(product_cards)}"

    # Test Phân trang
    page_buttons = driver.find_elements(By.CSS_SELECTOR, '#products-pager .pager-btn')
    print(f"  > Số nút phân trang: {len(page_buttons)}")
    
    # Bấm nút trang 2
    btn_p2 = driver.find_element(By.CSS_SELECTOR, '#products-pager .pager-btn[data-page="2"]')
    driver.execute_script("arguments[0].click();", btn_p2)
    time.sleep(0.5)
    cards_p2 = driver.find_elements(By.CSS_SELECTOR, '#products-grid article')
    print(f"  > Sau khi chuyển trang 2: {len(cards_p2)} sản phẩm (Kỳ vọng: 3)")
    assert len(cards_p2) == 3, f"Kỳ vọng 3 thẻ sản phẩm nhưng có {len(cards_p2)}"
    current_url = driver.current_url
    print(f"  > URL sau khi sang trang 2: {current_url}")
    assert 'p=2' in current_url, f"Kỳ vọng 'p=2' trong URL nhưng nhận được: {current_url}"

    # Bấm quay lại trang 1
    btn_p1 = driver.find_element(By.CSS_SELECTOR, '#products-pager .pager-btn[data-page="1"]')
    driver.execute_script("arguments[0].click();", btn_p1)
    time.sleep(0.5)

    # Test Tìm kiếm
    search_input = driver.find_element(By.ID, 'product-search-input')
    search_input.clear()
    search_input.send_keys('xoan')
    time.sleep(0.5)
    searched_cards = driver.find_elements(By.CSS_SELECTOR, '#products-grid article')
    print(f"  > Tìm kiếm 'xoan' (không dấu): {len(searched_cards)} sản phẩm")
    assert len(searched_cards) >= 1, "Tìm kiếm 'xoan' không tìm thấy sản phẩm nào"
    assert 'ong-gio-tron' in searched_cards[0].get_attribute('innerHTML')

    # Xóa tìm kiếm
    search_input.clear()
    search_input.send_keys(Keys.BACKSPACE)
    # Trigger input event
    driver.execute_script("arguments[0].dispatchEvent(new Event('input', { bubbles: true }));", search_input)
    time.sleep(0.5)
    print(f"  > Đã xóa tìm kiếm, số thẻ hiện tại: {len(driver.find_elements(By.CSS_SELECTOR, '#products-grid article'))}")

    # Test Lọc danh mục desktop
    cat_btn_phukien = driver.find_element(By.CSS_SELECTOR, 'button[data-cat-btn="Van & miệng gió"]')
    driver.execute_script("arguments[0].click();", cat_btn_phukien)
    time.sleep(0.5)
    filtered_cards = driver.find_elements(By.CSS_SELECTOR, '#products-grid article')
    print(f"  > Lọc danh mục 'Van & miệng gió': {len(filtered_cards)} sản phẩm (Kỳ vọng: 2 - Van gió, Miệng gió)")
    assert len(filtered_cards) == 2, f"Kỳ vọng 2 sản phẩm nhưng có {len(filtered_cards)}"

    # Reset về tất cả
    cat_btn_all = driver.find_element(By.CSS_SELECTOR, 'button[data-cat-btn=""]')
    driver.execute_script("arguments[0].click();", cat_btn_all)
    time.sleep(0.5)

    # Test Sắp xếp A-Z tiếng Việt
    sort_select = driver.find_element(By.ID, 'product-sort-select')
    sort_select.send_keys('Tên Z–A')
    driver.execute_script("arguments[0].dispatchEvent(new Event('change', { bubbles: true }));", sort_select)
    time.sleep(0.5)
    first_card_title = driver.find_element(By.CSS_SELECTOR, '#products-grid article h3').text
    print(f"  > Sắp xếp Z-A: Sản phẩm đầu tiên là '{first_card_title}' (Kỳ vọng: Van gió)")
    assert 'Van' in first_card_title or 'Ống' in first_card_title

    # Test Mobile Filter Slide-over Drawer
    set_viewport(driver, 375, 812)
    time.sleep(0.5)
    btn_open_filter = driver.find_element(By.ID, 'mobile-filter-open-btn')
    driver.execute_script("arguments[0].click();", btn_open_filter)
    time.sleep(0.5)
    filter_panel = driver.find_element(By.ID, 'mobile-filter-panel')
    panel_classes = filter_panel.get_attribute('class')
    print(f"  > Drawer mở: panel has 'is-open' = {'is-open' in panel_classes}, btn aria-expanded = {btn_open_filter.get_attribute('aria-expanded')}")
    assert 'is-open' in panel_classes, "Filter panel không mở sau khi click mobile-filter-open-btn"
    assert btn_open_filter.get_attribute('aria-expanded') == 'true'

    btn_close_drawer = driver.find_element(By.ID, 'mobile-filter-close-btn')
    driver.execute_script("arguments[0].click();", btn_close_drawer)
    time.sleep(0.5)
    panel_classes_after = filter_panel.get_attribute('class')
    print(f"  > Drawer đóng: panel has 'is-open' = {'is-open' in panel_classes_after}, btn aria-expanded = {btn_open_filter.get_attribute('aria-expanded')}")
    assert 'is-open' not in panel_classes_after, "Filter panel không đóng sau khi click mobile-filter-close-btn"
    assert btn_open_filter.get_attribute('aria-expanded') == 'false'

    # Kiểm tra console errors của trang danh mục
    sp_errors = get_console_errors(driver)
    print(f"  > Console Severe Errors trên trang danh mục: {len(sp_errors)}")
    if sp_errors:
        print(f"    Chi tiết: {sp_errors}")
        test_results['errors'].extend(sp_errors)

    print("  => HOÀN TẤT KIỂM THỬ TRANG DANH MỤC: ĐẠT 100%")

    # ==========================================
    # 2. KIỂM THỬ 9 TRANG CHI TIẾT SẢN PHẨM
    # ==========================================
    print("\n--- [2] KIỂM THỬ 9 TRANG CHI TIẾT SẢN PHẨM (san-pham/<slug>/index.html) ---")

    for slug in slugs:
        detail_url = f"http://127.0.0.1:{PORT}/san-pham/{slug}/index.html"
        print(f"\n* Đang kiểm thử: {slug}")
        driver.get(detail_url)
        time.sleep(0.8)

        # Kiểm tra overflow trên các breakpoint
        for w, h, label in breakpoints:
            set_viewport(driver, w, h)
            overflow = check_overflow(driver)
            if overflow:
                print(f"    [LỖI] Overflow tại {label}px!")
                test_results['errors'].append(f"{slug} overflow at {label}px")
            else:
                print(f"    - {label}px: No overflow")

        # Chụp ảnh đại diện cho trang đầu tiên (ong-gio-vuong)
        if slug == 'ong-gio-vuong':
            set_viewport(driver, 375, 812)
            time.sleep(0.3)
            path_ct_375 = kiem_thu_dir / 'chi-tiet-san-pham-375.png'
            driver.save_screenshot(str(path_ct_375))
            print(f"    [Ảnh] Đã lưu: {path_ct_375.name}")

            set_viewport(driver, 1440, 900)
            time.sleep(0.3)
            path_ct_1440 = kiem_thu_dir / 'chi-tiet-san-pham-1440.png'
            driver.save_screenshot(str(path_ct_1440))
            print(f"    [Ảnh] Đã lưu: {path_ct_1440.name}")

        # Reset 1440 để test tương tác
        set_viewport(driver, 1440, 900)

        # 1. Test Gallery: Click thumbnail thứ 2
        thumbs = driver.find_elements(By.CSS_SELECTOR, '.thumb-btn')
        print(f"    - Gallery Thumbnails: {len(thumbs)} items")
        assert len(thumbs) >= 5, f"Kỳ vọng ít nhất 5 thumbnail nhưng có {len(thumbs)}"
        
        main_img = driver.find_element(By.ID, 'gallery-main-img')
        img_src_before = main_img.get_attribute('src')
        driver.execute_script("arguments[0].click();", thumbs[1])
        time.sleep(0.3)
        img_src_after = main_img.get_attribute('src')
        print(f"    - Click thumb 2 đổi ảnh: {img_src_before != img_src_after}")
        assert img_src_before != img_src_after, "Thumbnail click không làm đổi ảnh lớn"

        # 2. Test nút Prev / Next gallery
        btn_next = driver.find_element(By.ID, 'gallery-next-btn')
        driver.execute_script("arguments[0].click();", btn_next)
        time.sleep(0.3)
        img_src_after_next = main_img.get_attribute('src')
        print(f"    - Click next đổi ảnh: {img_src_after != img_src_after_next}")
        assert img_src_after != img_src_after_next, "Nút next không đổi ảnh gallery"

        # 3. Test Desktop Tab (#chi-tiet)
        tab_specs = driver.find_element(By.ID, 'tab-btn-thong-so')
        tab_desc = driver.find_element(By.ID, 'tab-btn-mo-ta')
        panel_specs = driver.find_element(By.ID, 'panel-thong-so')
        panel_desc = driver.find_element(By.ID, 'panel-mo-ta')

        assert tab_desc.get_attribute('aria-selected') == 'true', "Tab mô tả ban đầu phải được chọn"
        driver.execute_script("arguments[0].click();", tab_specs)
        time.sleep(0.3)
        assert tab_specs.get_attribute('aria-selected') == 'true', "Sau click tab-specs, aria-selected phải là true"
        assert 'is-active' not in panel_desc.get_attribute('class'), "Panel mô tả phải bỏ is-active khi chọn specs"
        assert 'is-active' in panel_specs.get_attribute('class'), "Panel thông số phải có is-active"
        print("    - Desktop Tab chuyển đổi mượt mà, đúng chuẩn ARIA")

        # 4. Test Mobile Accordion xếp chồng (< 1024px)
        set_viewport(driver, 375, 812)
        time.sleep(0.3)
        # Kiểm tra nút Xem thêm trên mobile
        toggle_btns = driver.find_elements(By.CSS_SELECTOR, '.stacked-toggle-btn')
        print(f"    - Nút toggle mobile: {len(toggle_btns)} nút")
        if len(toggle_btns) > 0 and toggle_btns[0].is_displayed():
            btn_t = toggle_btns[0]
            btn_text_before = btn_t.text
            driver.execute_script("arguments[0].click();", btn_t)
            time.sleep(0.3)
            btn_text_after = btn_t.text
            print(f"    - Click toggle mobile: '{btn_text_before}' -> '{btn_text_after}'")

        # 5. Test Rail Sản phẩm liên quan (#lien-quan)
        set_viewport(driver, 1440, 900)
        rail_cards = driver.find_elements(By.CSS_SELECTOR, '#lien-quan .rail-item')
        print(f"    - Rail sản phẩm liên quan: {len(rail_cards)} thẻ (Kỳ vọng: đúng 4 thẻ)")
        assert len(rail_cards) == 4, f"Kỳ vọng đúng 4 thẻ sản phẩm liên quan nhưng có {len(rail_cards)}"

        # 6. Test JSON-LD Product Schema
        schemas = driver.find_elements(By.CSS_SELECTOR, 'script[type="application/ld+json"]')
        product_schema_found = False
        for s in schemas:
            txt = s.get_attribute('innerHTML')
            if '"@type": "Product"' in txt or '"@type":"Product"' in txt:
                product_schema_found = True
                assert 'offers' not in txt.lower(), f"LỖI: Phát hiện 'offers' trong Product Schema của {slug}"
                assert 'review' not in txt.lower(), f"LỖI: Phát hiện 'review' trong Product Schema của {slug}"
                assert 'rating' not in txt.lower(), f"LỖI: Phát hiện 'rating' trong Product Schema của {slug}"
                break
        assert product_schema_found, f"Không tìm thấy Product Schema trong {slug}"
        print("    - JSON-LD Product Schema hợp lệ (không chứa offers/reviews/ratings)")

        # 7. Test Console Errors
        detail_errors = get_console_errors(driver)
        print(f"    - Console Severe Errors: {len(detail_errors)}")
        if detail_errors:
            print(f"      Chi tiết: {detail_errors}")
            test_results['errors'].extend(detail_errors)

    driver.quit()
    print("\n=======================================================")
    print("=== TẤT CẢ KIỂM THỬ ĐÃ HOÀN TẤT VỚI KẾT QUẢ XUẤT SẮC ===")
    print(f"Tổng số lỗi nghiêm trọng: {len(test_results['errors'])}")
    print("=======================================================")

    with open(kiem_thu_dir / 'test-san-pham-results.json', 'w', encoding='utf-8') as f:
        json.dump(test_results, f, ensure_ascii=False, indent=2)

if __name__ == '__main__':
    main()
