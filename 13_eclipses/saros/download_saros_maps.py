#!/usr/bin/env python3
"""
Download NASA eclipse GIF maps for a complete Saros series.

Usage:
    python3 download_saros_maps.py --type solar --saros 145
    python3 download_saros_maps.py --type lunar  --saros 122
    python3 download_saros_maps.py --type solar --saros 145 --out /path/to/maps --delay 1.0
    python3 download_saros_maps.py --type solar --saros 145 --movie
    python3 download_saros_maps.py --type solar --saros 145 --movie --fps 3
    python3 download_saros_maps.py --type solar --saros 145 --movie --format mp4 --fps 5
    python3 download_saros_maps.py --type lunar --saros 122 --movie --format avi

The script fetches the NASA Saros catalog page, extracts every GIF link
already embedded there, and downloads each map. Files already present are
skipped (the download is fully resumable). Future eclipses without a
published map return 404 and are reported but not treated as errors.

Output directory defaults to  saros_{type}_{number}/  next to this script.
To keep images out of the repo, pass --out to a directory outside it, or
add the default output folder to .gitignore.

With --movie the script assembles all downloaded frames into a movie file named
saros_{type}_{saros}.{ext} inside the output directory.  Use --format to choose
gif (default, requires Pillow), mp4, or avi (both require imageio + imageio-ffmpeg
+ numpy).  Use --fps to control playback speed (default: 2).

GIF base URLs used:
  Solar  https://eclipse.gsfc.nasa.gov/5MCSEmap/{century}/{YYYY}-{MM}-{DD}.gif
  Lunar  https://eclipse.gsfc.nasa.gov/5MCLEmap/{century}/LE{YYYY}-{MM}-{DD}{type}.gif

Data source: NASA Eclipse Web Site (Fred Espenak, NASA GSFC)
  https://eclipse.gsfc.nasa.gov/
"""

import argparse
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

SOLAR_CATALOG = "https://eclipse.gsfc.nasa.gov/SEsaros/SEsaros{n}.html"
LUNAR_CATALOG = "https://eclipse.gsfc.nasa.gov/LEsaros/LEsaros{n}.html"
SOLAR_BASE    = "https://eclipse.gsfc.nasa.gov/5MCSEmap/"
LUNAR_BASE    = "https://eclipse.gsfc.nasa.gov/5MCLEmap/"

HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; saros-downloader/1.0)"}


def fetch_html(url: str) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def extract_gif_paths(html: str, eclipse_type: str) -> list[str]:
    """Return deduplicated list of relative paths like '1601-1700/1639-01-04.gif'."""
    if eclipse_type == "solar":
        pattern = r"5MCSEmap/([^\s\"'<>]+\.gif)"
    else:
        pattern = r"5MCLEmap/([^\s\"'<>]+\.gif)"
    paths = re.findall(pattern, html, re.IGNORECASE)
    seen: set[str] = set()
    unique = []
    for p in paths:
        if p not in seen:
            seen.add(p)
            unique.append(p)
    return unique


def download_one(base_url: str, path: str, dest: Path, delay: float) -> str:
    """Download one GIF.  Returns 'ok', 'skip', '404', or 'err'."""
    filename = Path(path).name
    out_file = dest / filename
    if out_file.exists():
        print(f"  skip  {filename}")
        return "skip"
    url = base_url + path
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
        out_file.write_bytes(data)
        print(f"  ok    {filename}  ({len(data) // 1024} KB)")
        time.sleep(delay)
        return "ok"
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            print(f"  404   {filename}  (no map published — future eclipse?)")
            return "404"
        print(f"  err   {filename}: HTTP {exc.code}")
        return "err"
    except Exception as exc:  # noqa: BLE001
        print(f"  err   {filename}: {exc}")
        return "err"


def load_frames(out_dir: Path) -> list:
    """Return sorted list of PIL Images from all individual GIF frames in out_dir."""
    try:
        from PIL import Image  # type: ignore
    except ImportError:
        print(
            "\nMovie creation requires Pillow.  Install it with:\n"
            "  pip install Pillow",
            file=sys.stderr,
        )
        sys.exit(1)

    frame_paths = sorted(f for f in out_dir.glob("*.gif") if not f.name.startswith("saros_"))
    if not frame_paths:
        print("No frames found to assemble.", file=sys.stderr)
        sys.exit(1)

    frames = []
    for fp in frame_paths:
        try:
            from PIL import Image  # type: ignore
            frames.append(Image.open(fp).convert("RGBA"))
        except Exception as exc:  # noqa: BLE001
            print(f"  warn  skipping {fp.name}: {exc}")

    if not frames:
        print("Could not open any frames.", file=sys.stderr)
        sys.exit(1)

    return frames


def make_movie(out_dir: Path, label: str, fps: float, fmt: str) -> None:
    """Assemble all GIF frames in out_dir into a movie file."""
    frames = load_frames(out_dir)
    out_file = out_dir / f"{label}.{fmt}"

    if fmt == "gif":
        duration_ms = int(1000 / fps)
        frames[0].save(
            out_file,
            format="GIF",
            save_all=True,
            append_images=frames[1:],
            loop=0,
            duration=duration_ms,
            optimize=False,
        )
    else:
        try:
            import imageio  # type: ignore
            import numpy as np  # type: ignore
        except ImportError:
            print(
                f"\nSaving as {fmt.upper()} requires imageio and numpy.  Install with:\n"
                "  pip install imageio imageio-ffmpeg numpy",
                file=sys.stderr,
            )
            sys.exit(1)

        codec = "libx264" if fmt == "mp4" else "mjpeg"
        writer_kwargs: dict = {"fps": fps, "codec": codec}
        if fmt == "mp4":
            writer_kwargs["output_params"] = ["-pix_fmt", "yuv420p"]

        with imageio.get_writer(str(out_file), **writer_kwargs) as writer:
            for img in frames:
                writer.append_data(np.array(img.convert("RGB")))

    size_kb = out_file.stat().st_size // 1024
    print(f"\nMovie : {out_file.resolve()}  ({size_kb} KB, {len(frames)} frames @ {fps} fps)")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Download NASA Saros eclipse GIF maps",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__,
    )
    parser.add_argument(
        "--type", required=True, choices=["solar", "lunar"],
        help="Eclipse type: solar or lunar",
    )
    parser.add_argument(
        "--saros", required=True, type=int,
        help="Saros series number (e.g. 145 for solar, 122 for lunar)",
    )
    parser.add_argument(
        "--out", default=None,
        help="Output directory (default: saros_{type}_{saros}/ next to this script)",
    )
    parser.add_argument(
        "--delay", type=float, default=0.5,
        help="Seconds between requests — be polite to NASA (default: 0.5)",
    )
    parser.add_argument(
        "--movie", action="store_true",
        help="After downloading, assemble frames into a movie (requires Pillow)",
    )
    parser.add_argument(
        "--format", dest="movie_format", default="gif", choices=["gif", "mp4", "avi"],
        help="Movie output format: gif (default), mp4, or avi. mp4/avi also require imageio + imageio-ffmpeg + numpy",
    )
    parser.add_argument(
        "--fps", type=float, default=2.0,
        help="Frames per second for the movie (default: 2)",
    )
    args = parser.parse_args()

    out_dir = Path(args.out) if args.out else Path.cwd() / f"saros_{args.type}_{args.saros}"
    out_dir.mkdir(parents=True, exist_ok=True)

    catalog_url = (SOLAR_CATALOG if args.type == "solar" else LUNAR_CATALOG).format(n=args.saros)
    base_url    = SOLAR_BASE if args.type == "solar" else LUNAR_BASE

    print(f"Catalog : {catalog_url}")
    print(f"Output  : {out_dir.resolve()}\n")

    try:
        html = fetch_html(catalog_url)
    except Exception as exc:  # noqa: BLE001
        print(f"Failed to fetch catalog page: {exc}", file=sys.stderr)
        sys.exit(1)

    paths = extract_gif_paths(html, args.type)
    if not paths:
        print(
            "No GIF links found on the catalog page.\n"
            "NASA may have changed their page layout.",
            file=sys.stderr,
        )
        sys.exit(1)

    print(f"Found {len(paths)} eclipse maps\n")

    counts = {"ok": 0, "skip": 0, "404": 0, "err": 0}
    for path in paths:
        result = download_one(base_url, path, out_dir, args.delay)
        counts[result] += 1

    print(
        f"\nDone.  {counts['ok']} downloaded, "
        f"{counts['skip']} already present, "
        f"{counts['404']} not yet published, "
        f"{counts['err']} errors."
    )
    if counts["err"]:
        sys.exit(1)

    if args.movie:
        label = f"saros_{args.type}_{args.saros}"
        make_movie(out_dir, label, args.fps, args.movie_format)


if __name__ == "__main__":
    main()
