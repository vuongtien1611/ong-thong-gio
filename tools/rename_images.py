import os
from PIL import Image

src_dir = r"D:\Documents\Website\deadline\test01\phuc-thinh-kg\_nguon\assets\images\product"
out_dir = r"D:\Documents\Website\deadline\test01\phuc-thinh-kg\assets\images\thuc-te"
os.makedirs(out_dir, exist_ok=True)

mapping = [
    {
        "src": "1794977308931_1230740012343146580_1230740012343146580_8c7c4c8b686a8935d64841e67b6d45ec.jpg",
        "new_name": "ong-gio-vuong-bich-tdc",
        "category": "Sản phẩm Ống gió vuông bích TDC",
        "target": "assets/images/ong-gio-vuong.webp"
    },
    {
        "src": "1794977309700_1230740012343146580_1230740012343146580_b076f5b0972bcb72334d4a120ab850f4.jpg",
        "new_name": "ong-gio-tron-xoan-spiral",
        "category": "Sản phẩm Ống gió tròn xoắn",
        "target": "assets/images/ong-gio-tron.webp"
    },
    {
        "src": "1794977308965_1230740012343146580_1230740012343146580_b99e111797a52d5d943582e085b915b9.jpg",
        "new_name": "ong-gio-ton-ma-kem-phuc-thinh",
        "category": "Sản phẩm Ống gió tôn tráng kẽm",
        "target": "assets/images/ong-gio-ton.webp"
    },
    {
        "src": "1794977310287_1230740012343146580_1230740012343146580_7d5458802c1fb18f9b48140ee2676dfa.jpg",
        "new_name": "ong-gio-dan-bao-on-cach-nhiet",
        "category": "Sản phẩm Ống gió dán cách nhiệt PE Foam",
        "target": "assets/images/ong-gio-dan-cach-nhiet.webp"
    },
    {
        "src": "1794977311087_1230740012343146580_1230740012343146580_4dbdd64603b2bb2a51ff80282a72de08.jpg",
        "new_name": "ong-gio-chong-chay-ei-pccc",
        "category": "Sản phẩm Ống gió chống cháy EI",
        "target": "assets/images/ong-gio-chong-chay.webp"
    },
    {
        "src": "1794977310162_1230740012343146580_1230740012343146580_25aec832a3d86d5693a6af8c32e822b0.jpg",
        "new_name": "thi-cong-ong-gio-mem-hop-gio-am-tran",
        "category": "Sản phẩm Ống gió mềm nhôm",
        "target": "assets/images/ong-gio-mem.webp"
    },
    {
        "src": "1794977309351_1230740012343146580_1230740012343146580_a773bbe6daded49314cac3b3e063cc8e.jpg",
        "new_name": "hop-mieng-gio-nhieu-co-tron",
        "category": "Sản phẩm Miệng gió & Hộp gió",
        "target": "assets/images/mieng-gio.webp"
    },
    {
        "src": "1794977310397_1230740012343146580_1230740012343146580_f7e6bcbaa52d68e09adf6853e37c7032.jpg",
        "new_name": "cua-gio-chup-lay-gio-luoi-inox",
        "category": "Sản phẩm Van gió & Cửa gió",
        "target": "assets/images/van-gio.webp"
    },
    {
        "src": "1794977311287_1230740012343146580_1230740012343146580_dc7d027ce31885b83ac0cae80e9812d0.jpg",
        "new_name": "dich-vu-ong-chong-chay-ei-tang-ham-pccc",
        "category": "Dịch vụ Ống gió chống cháy EI (Tầng hầm PCCC)",
        "target": "assets/images/dich-vu-3.webp"
    },
    {
        "src": "1794977311155_1230740012343146580_1230740012343146580_4905c8356676572cbbc157fa3ce44581.jpg",
        "new_name": "dich-vu-ong-chong-chay-ei-nha-xuong",
        "category": "Dịch vụ Ống gió chống cháy EI (Nhà xưởng công nghiệp)",
        "target": "assets/images/dich-vu-3.webp"
    }
]

for item in mapping:
    src_file = os.path.join(src_dir, item["src"])
    if os.path.exists(src_file):
        with Image.open(src_file) as img:
            rgb_img = img.convert("RGB")
            jpg_out = os.path.join(out_dir, item["new_name"] + ".jpg")
            webp_out = os.path.join(out_dir, item["new_name"] + ".webp")
            rgb_img.save(jpg_out, "JPEG", quality=90)
            rgb_img.save(webp_out, "WEBP", quality=85)
            print(f"OK: {item['new_name']} ({img.size[0]}x{img.size[1]})")
    else:
        print(f"NOT FOUND: {src_file}")

