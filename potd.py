#!/usr/bin/env python3
r"""
potd.py - photo of the day

Picks random photos from your library (folders inside folders are fine),
makes small web copies of them in this repo's potd/ folder, and writes
potd/potd-data.js, the list that potd.html shows them from. The page shuffles
them fresh each day and shows a new one every minute, so the default of 1440
(one for every minute of the day) means nothing repeats within a day.

  * Each copy is turned the right way up, shrunk to 1600 px on its long side
    and saved as a JPEG at quality 75 with all metadata removed: no GPS
    location, no camera details, no date. Your originals are never changed.
  * PNGs are skipped (on an iPhone they're nearly always screenshots), and so
    are videos.
  * Running it again only tops potd/ back up to --count, so if you already
    have 500 it just adds the rest. To swap a photo out, delete it from potd/
    and run this again: it's dropped from the list and a new random one takes
    its place.

Setup (once):
    py -m pip install pillow pillow-heif

Run it from anywhere. It always writes into the repo it sits in:
    py potd.py A:\photos
    py potd.py A:\photos --count 2000
"""

import argparse
import hashlib
import io
import os
import random
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("This needs Pillow. Install it with:\n    py -m pip install pillow pillow-heif")

try:
    from pillow_heif import register_heif_opener

    register_heif_opener()
    HEIF_OK = True
except ImportError:
    HEIF_OK = False

REPO = Path(__file__).resolve().parent
OUT = REPO / "potd"
DATA = OUT / "potd-data.js"

PHOTO_EXTS = {".heic", ".heif", ".jpg", ".jpeg"}
HEIF_EXTS = {".heic", ".heif"}

# Panoramas can be very large. These are your own files, so turn off
# Pillow's protection against oversized images.
Image.MAX_IMAGE_PIXELS = None


def find_photos(source, include_png):
    """Every photo file under source, however deep, leaving out this repo."""
    exts = PHOTO_EXTS | ({".png"} if include_png else set())
    found = []
    for root, dirs, files in os.walk(source):
        dirs[:] = [d for d in dirs if (Path(root) / d).resolve() != REPO]
        for name in files:
            if Path(name).suffix.lower() in exts:
                found.append(Path(root) / name)
    return found


def copy_name(path, source):
    """A stable, meaningless file name, so a photo is never copied twice."""
    rel = path.relative_to(source).as_posix()
    return hashlib.sha1(rel.encode("utf-8")).hexdigest()[:16] + ".jpg"


def web_jpeg(path, max_size, quality):
    """Return the bytes of a small, upright JPEG with no metadata."""
    with Image.open(path) as im:
        if im.format == "JPEG":
            im.draft("RGB", (max_size, max_size))  # faster decoding for big JPEGs
        src_mode = im.mode
        icc = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)  # turn it the right way up
        im.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)

        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            rgba = im.convert("RGBA")
            im = Image.new("RGB", rgba.size, "white")
            im.paste(rgba, mask=rgba.getchannel("A"))
        elif im.mode not in ("RGB", "L"):
            im = im.convert("RGB")

        # Keep the colour profile (iPhone photos use Display P3) only when it
        # still matches the pixels. It holds no personal information.
        if icc and not (src_mode in ("RGB", "RGBA") and im.mode == "RGB"):
            icc = None

        im.info = {}  # drop EXIF, GPS, XMP and everything else
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=quality, optimize=True, progressive=True, icc_profile=icc)
        return buf.getvalue()


def read_order():
    """The photos in the order potd-data.js already has them."""
    if not DATA.exists():
        return []
    return re.findall(r'"potd/([^"/]+\.jpg)"', DATA.read_text(encoding="utf-8"))


def write_data(names):
    lines = ",\n".join(f'    "potd/{n}"' for n in names)
    text = (
        "// made by potd.py. potd.html shuffles these each day and shows a new one every minute.\n"
        f"const potd_arr = [\n{lines}\n];\n"
    )
    tmp = DATA.with_name(DATA.name + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    os.replace(tmp, DATA)


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("source", type=Path, help="folder with your photos, e.g. A:\\photos")
    parser.add_argument(
        "--count", type=int, default=1440,
        help="how many photos potd/ should hold (default 1440, one for every minute of the day)",
    )
    parser.add_argument("--size", type=int, default=1600, help="longest side in pixels (default 1600)")
    parser.add_argument("--quality", type=int, default=75, help="JPEG quality, 1-95 (default 75)")
    parser.add_argument(
        "--include-png", action="store_true",
        help="also use PNG files (on an iPhone these are usually screenshots)",
    )
    args = parser.parse_args()

    source = args.source
    if not source.is_dir():
        sys.exit(f"Can't find the folder {source}")
    OUT.mkdir(exist_ok=True)
    for leftover in OUT.glob("*.tmp"):  # from a run that was cut off
        leftover.unlink()

    on_disk = {f.name for f in OUT.glob("*.jpg")}
    order = [n for n in read_order() if n in on_disk]  # photos you deleted drop out
    order += sorted(on_disk - set(order))  # anything added by hand goes at the end
    need = args.count - len(order)

    added = failed = 0
    if need > 0:
        print(f"Looking for photos in {source} ...")
        photos = find_photos(source, args.include_png)
        if not photos:
            sys.exit("No photos found (looking for .heic, .heif, .jpg and .jpeg files).")
        if not HEIF_OK and any(p.suffix.lower() in HEIF_EXTS for p in photos):
            sys.exit("Found HEIC photos, but pillow-heif isn't installed. Install it with:\n"
                     "    py -m pip install pillow-heif")
        print(f"Found {len(photos):,}. Copying {need} at random into {OUT} ...")
        random.shuffle(photos)

        try:
            for src in photos:
                if added >= need:
                    break
                name = copy_name(src, source)
                if name in on_disk:
                    continue
                try:
                    data = web_jpeg(src, args.size, args.quality)
                except Exception as e:  # unreadable or unsupported file: skip it
                    failed += 1
                    print(f"  skipped {src.name}: {e}")
                    continue
                tmp = OUT / (name + ".tmp")
                tmp.write_bytes(data)
                os.replace(tmp, OUT / name)
                on_disk.add(name)
                order.append(name)
                added += 1
                if added % 50 == 0:
                    print(f"  {added} of {need}")
        except KeyboardInterrupt:
            print("\nStopped. Run it again to finish.")

    write_data(order)
    total_mb = sum((OUT / n).stat().st_size for n in order) / 1048576
    print()
    print(f"Added {added} photos" + (f", skipped {failed} that couldn't be read" if failed else "") + ".")
    print(f"potd/ now holds {len(order)} photos ({total_mb:,.1f} MB). Wrote {DATA.relative_to(REPO)}.")
    if len(order) < args.count and need > 0 and added < need:
        print(f"Only found enough for {len(order)}.")


if __name__ == "__main__":
    main()
