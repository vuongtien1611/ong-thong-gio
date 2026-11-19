import sys

file_path = "index.html"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

replaces = [
    (
        'src="assets/images/ong-gio-vuong.webp"',
        'src="assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp"'
    ),
    (
        'src="assets/images/ong-gio-tron.webp"',
        'src="assets/images/thuc-te/ong-gio-tron-xoan-spiral.webp"'
    ),
    (
        'src="assets/images/ong-gio-ton.webp"',
        'src="assets/images/thuc-te/ong-gio-ton-ma-kem-phuc-thinh.webp"'
    ),
    (
        'src="assets/images/ong-gio-dan-cach-nhiet.webp"',
        'src="assets/images/thuc-te/ong-gio-dan-bao-on-cach-nhiet.webp"'
    ),
    (
        'src="assets/images/ong-gio-chong-chay.webp"',
        'src="assets/images/thuc-te/ong-gio-chong-chay-ei-pccc.webp"'
    ),
    (
        'src="assets/images/ong-gio-mem.webp"',
        'src="assets/images/thuc-te/thi-cong-ong-gio-mem-hop-gio-am-tran.webp"'
    ),
    (
        'src="assets/images/van-gio.webp"',
        'src="assets/images/thuc-te/cua-gio-chup-lay-gio-luoi-inox.webp"'
    ),
    (
        'src="assets/images/mieng-gio.webp"',
        'src="assets/images/thuc-te/hop-mieng-gio-nhieu-co-tron.webp"'
    ),
    (
        '<img src="assets/images/dich-vu-3.webp" alt="Ống gió chống cháy EI kiểm định PCCC"',
        '<img src="assets/images/thuc-te/dich-vu-ong-chong-chay-ei-tang-ham-pccc.webp" alt="Ống gió chống cháy EI kiểm định PCCC"'
    )
]

modified = False
for old_str, new_str in replaces:
    if old_str in content:
        content = content.replace(old_str, new_str)
        print(f"REPLACED: {old_str} -> {new_str}")
        modified = True
    else:
        print(f"WARNING: not found {old_str}")

if modified:
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("SUCCESS: index.html updated successfully!")
else:
    print("No changes made.")

