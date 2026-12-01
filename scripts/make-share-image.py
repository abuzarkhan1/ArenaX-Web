"""Build the 1200x630 link-preview image (WhatsApp, Facebook, X) in the current site design.

Run from the repo root:  python -I scripts/make-share-image.py
Writes public/og-image-v2.jpg. The file name has a version so apps that cache previews fetch the new one.
Fonts: Segoe UI from Windows, close to the site's Inter.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
BG = (11, 13, 12)
GREEN = (62, 207, 142)
WHITE = (244, 244, 244)
FONTS = 'C:/Windows/Fonts/'


def font(name, size):
    return ImageFont.truetype(FONTS + name, size)


img = Image.new('RGB', (W, H), BG)

# faint blurred game art on the right, like the hero
art = Image.open('public/art/bg-hero.webp').convert('RGB')
art = art.resize((W, round(art.height * W / art.width))).crop((0, 60, W, 60 + H))
art = art.filter(ImageFilter.GaussianBlur(5))
mask = Image.new('L', (W, H), 0)
ImageDraw.Draw(mask).ellipse((520, -120, 1500, 760), fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(120)).point(lambda v: int(v * 0.22))
img.paste(art, (0, 0), mask)

# green glow behind the phones
glow = Image.new('RGB', (W, H), BG)
ImageDraw.Draw(glow).ellipse((640, 40, 1180, 600), fill=(30, 110, 76))
glow = glow.filter(ImageFilter.GaussianBlur(110))
img = Image.blend(img, glow, 0.55)

# faint grid
grid = Image.new('L', (W, H), 0)
gd = ImageDraw.Draw(grid)
for x in range(0, W, 56):
    gd.line((x, 0, x, H), fill=255)
for y in range(0, H, 56):
    gd.line((0, y, W, y), fill=255)
fade = Image.new('L', (W, H), 0)
ImageDraw.Draw(fade).ellipse((-200, -250, 1400, 880), fill=255)
fade = fade.filter(ImageFilter.GaussianBlur(160))
grid = Image.composite(grid.point(lambda v: 14 if v else 0), Image.new('L', (W, H), 0), fade)
img.paste(Image.new('RGB', (W, H), (255, 255, 255)), (0, 0), grid)


def phone(screen_path, width):
    """Android phone: dark frame, rounded screen, status bar with punch-hole camera, gesture bar."""
    scr = Image.open(screen_path).convert('RGB')
    sw = width - 10
    sh = round(scr.height * sw / scr.width)
    scr = scr.resize((sw, sh), Image.LANCZOS)
    bar, gesture = 22, 14
    ph = sh + bar + gesture + 10
    ph_img = Image.new('RGBA', (width, ph), (0, 0, 0, 0))
    d = ImageDraw.Draw(ph_img)
    d.rounded_rectangle((0, 0, width - 1, ph - 1), radius=34, fill=(11, 11, 12, 255), outline=(60, 60, 64, 255), width=2)
    inner = Image.new('RGB', (sw, sh + bar + gesture), (22, 22, 22))
    inner.paste(scr, (0, bar))
    idr = ImageDraw.Draw(inner)
    idr.ellipse((sw // 2 - 5, bar // 2 - 5, sw // 2 + 5, bar // 2 + 5), fill=(0, 0, 0))
    idr.text((16, bar // 2), '9:41', font=font('seguisb.ttf', 11), fill=(232, 232, 234), anchor='lm')
    idr.rounded_rectangle((sw // 2 - 28, sh + bar + 5, sw // 2 + 28, sh + bar + 8), radius=2, fill=(150, 150, 150))
    m = Image.new('L', inner.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, inner.width - 1, inner.height - 1), radius=29, fill=255)
    ph_img.paste(inner, (5, 5), m)
    return ph_img


def place(base, layer, cx, top, angle):
    rot = layer.rotate(angle, resample=Image.BICUBIC, expand=True)
    shadow = Image.new('RGBA', rot.size, (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 170), (0, 0), rot.split()[3])
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    x = round(cx - rot.width / 2)
    base.alpha_composite(shadow, (x + 6, top + 22))
    base.alpha_composite(rot, (x, top))


canvas = img.convert('RGBA')
place(canvas, phone('public/app/tournaments.webp', 200), 770, 120, 11)
place(canvas, phone('public/app/wallet.webp', 200), 1070, 120, -11)
place(canvas, phone('public/app/details.webp', 222), 920, 70, 0)
img = canvas.convert('RGB')
d = ImageDraw.Draw(img)

# brand
logo = Image.open('public/logo.png').convert('RGBA').resize((52, 52), Image.LANCZOS)
img.paste(logo, (64, 56), logo)
d.text((128, 82), 'Arena', font=font('seguibl.ttf', 34), fill=WHITE, anchor='lm')
aw = d.textlength('Arena', font=font('seguibl.ttf', 34))
d.text((128 + aw, 82), 'X', font=font('seguibl.ttf', 34), fill=GREEN, anchor='lm')

# headline, in the hero's mixed weights
y = 210
lead = font('segoeui.ttf', 60)
bold = font('segoeuib.ttf', 60)
d.text((64, y), 'Turn your ', font=lead, fill=(150, 150, 152), anchor='ls')
x = 64 + d.textlength('Turn your ', font=lead)
d.text((x, y), 'Gaming', font=bold, fill=WHITE, anchor='ls')
d.text((64, y + 70), 'skill into', font=bold, fill=WHITE, anchor='ls')
heavy = font('seguibl.ttf', 64)
d.text((64, y + 146), 'prize money', font=heavy, fill=GREEN, anchor='ls')
pw = d.textlength('prize money', font=heavy)
d.line([(66, y + 170), (64 + pw * 0.45, y + 164), (64 + pw, y + 168)], fill=GREEN, width=5, joint='curve')

# facts
fy = 470
fx = 64
for fact in ['Free Fire tournaments in Pakistan', '1 AX = 1 PKR']:
    d.ellipse((fx, fy - 4, fx + 8, fy + 4), fill=GREEN)
    d.text((fx + 18, fy), fact, font=font('segoeui.ttf', 22), fill=(170, 170, 176), anchor='lm')
    fx += 18 + d.textlength(fact, font=font('segoeui.ttf', 22)) + 32

# call to action pill
bx, by = 64, 520
label = 'Download for Android'
lw = d.textlength(label, font=font('seguisb.ttf', 22))
d.rounded_rectangle((bx, by, bx + lw + 56, by + 54), radius=27, fill=GREEN)
d.text((bx + 28, by + 27), label, font=font('seguisb.ttf', 22), fill=(6, 23, 15), anchor='lm')
d.text((bx + lw + 80, by + 27), 'getarenax.com', font=font('seguisb.ttf', 22), fill=(200, 200, 204), anchor='lm')

img.save('public/og-image-v2.jpg', 'JPEG', quality=88, optimize=True)
print('wrote public/og-image-v2.jpg', img.size)
