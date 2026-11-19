import os
import re

with open("index.html", "r", encoding="utf-8") as f:
    content = f.read()

images = re.findall(r'assets/images/[^\s\"\'\)]+', content)
unique_imgs = sorted(list(set(images)))

print(f"Total unique images referenced: {len(unique_imgs)}")
missing = []
for img in unique_imgs:
    # clean any trailing chars
    img_clean = img.split('"')[0].split("'")[0]
    if not os.path.exists(img_clean):
        missing.append(img_clean)
    else:
        size = os.path.getsize(img_clean)
        print(f"EXISTS: {img_clean} ({size:,} bytes)")

if missing:
    print("MISSING IMAGES:")
    for m in missing:
        print("  -", m)
else:
    print("\n>>> ALL IMAGES IN INDEX.HTML EXIST AND ARE READY! <<<")

