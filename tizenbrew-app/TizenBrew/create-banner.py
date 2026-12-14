#!/usr/bin/env python3
from pathlib import Path
import cairosvg
from PIL import Image
root=Path(__file__).parent
svg=root/'banner.svg'
png=root/'banner.png'
cairosvg.svg2png(url=str(svg),write_to=str(png),output_width=640,output_height=360)
im=Image.open(png).convert('RGBA')
assert im.size==(640,360)
