"""The page's logo files, made from the Cleo logo master in the Engine repository.

    npm run brand            (or: python -I scripts/brand.py [path/to/Cleo-glass.png])

Writes public/brand/:
  logo.png        the colour logo trimmed to its artwork, long side 960 px, 4 px transparent margin
  logo.webp       the same, lossy with alpha: what the page draws
  logo-pixel.png  the same canvas area-averaged to 30 columns, for the pixel-scan effect (drawn with
                  image-rendering: pixelated over logo.png's box, so the two line up exactly)
  favicon-32.png, icon-192.png, icon-512.png   square icons, artwork at 90 %
  og.jpg          1200 x 630 social card: the logo over the Valley still
  logo-creator.webp  the Creator's mark, the logo's clear glass (Cleo.png beside the master), long side 240 px

The same recipe as the Engine's tools/brandIcons.mjs, so the page and the apps carry the same mark.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PAGE = Path(__file__).resolve().parent.parent
# The blue glass logo, which the Engine's tools/brandIcons.mjs makes from the clear master (Cleo.png) beside it.
DEFAULT_MASTER = PAGE.parent / "Engine" / "applications" / "app-kit" / "src" / "assets" / "logo" / "Cleo-glass.png"
OUT = PAGE / "public" / "brand"

LOGO_LONG = 960
MARGIN = 4
PIXEL_COLS = 30


def trimmed(master: Image.Image) -> Image.Image:
    alpha = master.getchannel("A").point(lambda a: 255 if a > 8 else 0)
    box = alpha.getbbox()
    if box is None:
        raise SystemExit("the master has no opaque pixels")
    return master.crop(box)


def logo_canvas(art: Image.Image, long: int, margin: int) -> Image.Image:
    scale = long / max(art.width, art.height)
    w, h = round(art.width * scale), round(art.height * scale)
    canvas = Image.new("RGBA", (w + margin * 2, h + margin * 2), (0, 0, 0, 0))
    canvas.alpha_composite(art.resize((w, h), Image.Resampling.LANCZOS), (margin, margin))
    return canvas


def square_icon(art: Image.Image, size: int) -> Image.Image:
    inner = round(size * 0.9)
    scale = inner / max(art.width, art.height)
    w, h = max(1, round(art.width * scale)), max(1, round(art.height * scale))
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(art.resize((w, h), Image.Resampling.LANCZOS), ((size - w) // 2, (size - h) // 2))
    return canvas


def font(names: tuple[str, ...], size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for name in names:
        for folder in (Path("C:/Windows/Fonts"), Path("/usr/share/fonts/truetype/dejavu"), Path("/Library/Fonts")):
            if (folder / name).exists():
                return ImageFont.truetype(str(folder / name), size)
    return ImageFont.load_default(size)


def spaced(draw: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, face, fill, spacing: float) -> None:
    """Text with letter-spacing, which PIL does not have: one glyph at a time."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=face, fill=fill)
        x += draw.textlength(ch, font=face) + spacing


def og_card(logo: Image.Image, backdrop_path: Path) -> Image.Image:
    card = Image.new("RGB", (1200, 630), (7, 8, 13))
    if backdrop_path.exists():
        bg = Image.open(backdrop_path).convert("RGB")
        scale = max(1200 / bg.width, 630 / bg.height)
        bg = bg.resize((round(bg.width * scale), round(bg.height * scale)), Image.Resampling.LANCZOS)
        left, top = (bg.width - 1200) // 2, (bg.height - 630) // 2
        bg = bg.crop((left, top, left + 1200, top + 630))
        card = Image.blend(card, bg, 0.28)
    mark = logo.copy()
    mark.thumbnail((380, 380), Image.Resampling.LANCZOS)
    base = card.convert("RGBA")
    base.alpha_composite(mark, (110, (630 - mark.height) // 2))
    draw = ImageDraw.Draw(base)
    title = font(("segoeuib.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf"), 64)
    sub = font(("segoeui.ttf", "DejaVuSans.ttf", "Arial.ttf"), 26)
    spaced(draw, (560, 250), "CLEO ENGINE", title, (229, 231, 235, 255), 14)
    spaced(draw, (564, 345), "ENGINE  ·  STUDIO  ·  CREATOR", sub, (143, 180, 255, 255), 6)
    return base.convert("RGB")


def main() -> None:
    master_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_MASTER
    master = Image.open(master_path).convert("RGBA")
    art = trimmed(master)
    OUT.mkdir(parents=True, exist_ok=True)

    logo = logo_canvas(art, LOGO_LONG, MARGIN)
    logo.save(OUT / "logo.png", optimize=True)
    # What the page draws: a tenth of the PNG's bytes, alpha kept.
    logo.save(OUT / "logo.webp", quality=90, method=6)

    rows = round(PIXEL_COLS * logo.height / logo.width)
    logo.resize((PIXEL_COLS, rows), Image.Resampling.BOX).save(OUT / "logo-pixel.png", optimize=True)

    for size, name in ((32, "favicon-32.png"), (192, "icon-192.png"), (512, "icon-512.png")):
        square_icon(art, size).save(OUT / name, optimize=True)

    og_card(logo, PAGE / "public" / "media" / "valley-hero.jpg").save(OUT / "og.jpg", quality=86)

    # The Creator's mark: the clear glass master, as the Creator app uses it.
    bw_path = master_path.with_name("Cleo.png")
    if bw_path.exists():
        bw = logo_canvas(trimmed(Image.open(bw_path).convert("RGBA")), 240, 2)
        bw.save(OUT / "logo-creator.webp", quality=90, method=6)

    print(f"logo {logo.width}x{logo.height}, pixel {PIXEL_COLS}x{rows} -> {OUT}")


if __name__ == "__main__":
    main()
