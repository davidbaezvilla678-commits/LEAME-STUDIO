import sys, glob
from PIL import Image, ImageDraw, ImageFont
files = sys.argv[2:]; out = sys.argv[1]
tw, th = 360, 640; cols = 5
rows = (len(files)+cols-1)//cols
g = Image.new('RGB', (cols*(tw+8), rows*(th+34)), 'white'); d = ImageDraw.Draw(g)
f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
for i, fn in enumerate(files):
    im = Image.open(fn).convert('RGB').resize((tw, th)); x = (i%cols)*(tw+8); y = (i//cols)*(th+34)
    n = int(fn.split('f')[-1].split('.')[0]); d.text((x+4, y+4), f"{fn.split('/')[-1]}  {n/30:.2f}s", fill='black', font=f); g.paste(im, (x, y+30))
g.save(out)
