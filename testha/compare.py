"""Put two shot.py runs side by side: $HA_TEST_DIR/venv/bin/python compare.py LABEL_A LABEL_B

Writes $HA_TEST_DIR/shots/compare/<A>__<B>/<case>.png (A left, B right, labels on top),
for every case both runs have.
"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ha  # noqa: E402

a, b = sys.argv[1:3]
da, db = ha.H / "shots" / a, ha.H / "shots" / b
out = ha.H / "shots" / "compare" / f"{a}__{b}"
out.mkdir(parents=True, exist_ok=True)
try:
    font = ImageFont.load_default(size=28)
except TypeError:
    font = ImageFont.load_default()
titles = {c["id"]: c["title"] for c in ha.load_cases()}
for pa in sorted(da.glob("*.png")):
    pb = db / pa.name
    if not pb.exists():
        continue
    ia, ib = Image.open(pa), Image.open(pb)
    gap, head = 16, 90
    img = Image.new("RGB", (ia.width + ib.width + gap, max(ia.height, ib.height) + head), "white")
    img.paste(ia, (0, head))
    img.paste(ib, (ia.width + gap, head))
    d = ImageDraw.Draw(img)
    d.text((10, 8), titles.get(pa.stem, pa.stem), fill="black", font=font)
    d.text((10, 48), a, fill="#555", font=font)
    d.text((ia.width + gap + 10, 48), b, fill="#555", font=font)
    img.save(out / pa.name)
    print(out / pa.name)
