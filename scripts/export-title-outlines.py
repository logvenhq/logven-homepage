import json
import string
from pathlib import Path

from fontTools.pens.basePen import BasePen
from fontTools.ttLib import TTFont

FONTS = Path(__file__).resolve().parent.parent / "static" / "fonts"
SIZES = (24, 40)
WEIGHTS = (400, 600)
CHARACTERS = string.ascii_letters + string.digits + ".,:;!?'\"’‘“”-–—&()"


class Outline(BasePen):
    def __init__(self, glyphs):
        super().__init__(glyphs)
        self.commands = ""
        self.points = []

    def add(self, command, *points):
        self.commands += command
        self.points += [round(value) for point in points for value in point]

    def _moveTo(self, point):
        self.add("M", point)

    def _lineTo(self, point):
        self.add("L", point)

    def _qCurveToOne(self, control, point):
        self.add("Q", control, point)

    def _closePath(self):
        self.add("Z")


font = TTFont(FONTS / "dm-sans.woff2")
names = font.getBestCmap()
masters = [font.getGlyphSet(location={"opsz": size, "wght": weight}) for size in SIZES for weight in WEIGHTS]
glyphs = {}
for character in CHARACTERS:
    name = names.get(ord(character))
    if not name:
        continue
    outlines = []
    for master in masters:
        pen = Outline(master)
        master[name].draw(pen)
        outlines.append(pen)
    assert len({outline.commands for outline in outlines}) == 1
    glyphs[character] = [
        outlines[0].commands,
        [round(master[name].width) for master in masters],
        *[outline.points for outline in outlines],
    ]

data = {"upm": font["head"].unitsPerEm, "sizes": SIZES, "glyphs": glyphs}
(FONTS / "dm-sans-outlines.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
