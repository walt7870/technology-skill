from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
QA = ROOT / "qa"
files = sorted((QA / "browser-frames").glob("state-*.png"))
for group in range(3):
    sheet = Image.new("RGB", (1920, 1200), "#F4F6F5")
    draw = ImageDraw.Draw(sheet)
    for i, file in enumerate(files[group * 16:(group + 1) * 16]):
        image = Image.open(file).convert("RGB")
        image.thumbnail((480, 270))
        x, y = i % 4 * 480, i // 4 * 300
        sheet.paste(image, (x, y))
        draw.text((x + 8, y + 276), file.stem, fill="#18241F")
    sheet.save(QA / f"visual-contact-{group + 1}.jpg", quality=94)
print(f"Built contact sheets from {len(files)} states")
