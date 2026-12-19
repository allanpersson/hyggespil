from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
out = r'C:\Users\konta\AppData\Local\Temp\opencode\store-images'
src_icon = r'C:\Users\konta\Documents\opencode\homeassistant\hyggespil-android\app\src\main\res\mipmap-xxxhdpi\ic_launcher.png'
os.makedirs(out, exist_ok=True)

# 512x512 app icon: full-bleed dark purple so the Play icon is a clean square
icon = Image.open(src_icon).convert('RGBA')
bg = Image.new('RGBA', icon.size, (41, 25, 90, 255))
bg.alpha_composite(icon)
bg.convert('RGB').save(os.path.join(out, 'icon-512.png'), 'PNG')
# transparent version for the feature graphic
icon_rgba = icon

W, H = 1024, 500
base = Image.new('RGB', (W, H), (15, 10, 36))
# vertical gradient
px = base.load()
for y in range(H):
    t = y / (H - 1)
    r = int(25 + (15 - 25) * t)
    g = int(15 + (10 - 15) * t)
    b = int(62 + (36 - 62) * t)
    for x in range(W):
        px[x, y] = (r, g, b)

# coloured glows
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for cx, cy, rad, col in [(130, 80, 300, (255, 61, 129, 190)), (900, 440, 330, (58, 134, 255, 175)), (560, 500, 240, (143, 107, 255, 120))]:
    gd.ellipse((cx-rad, cy-rad, cx+rad, cy+rad), fill=col)
glow = glow.filter(ImageFilter.GaussianBlur(120))
base = Image.alpha_composite(base.convert('RGBA'), glow).convert('RGB')

# subtle sparkle dots
d = ImageDraw.Draw(base, 'RGBA')
for x, y, r, a in [(660, 70, 4, 200), (690, 110, 3, 130), (950, 90, 5, 170), (620, 420, 3, 150), (980, 370, 4, 150), (720, 440, 3, 110)]:
    d.ellipse((x-r, y-r, x+r, y+r), fill=(255, 255, 255, a))

# left icon with soft shadow
ic = icon_rgba.resize((300, 300), Image.LANCZOS)
shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)
sd.rounded_rectangle((108, 128, 408, 428), radius=78, fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(24))
base = Image.alpha_composite(base.convert('RGBA'), shadow)
base.alpha_composite(ic, (58, 100))

# text
font_title = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 88)
font_sub = ImageFont.truetype(r'C:\Windows\Fonts\segoeui.ttf', 29)
font_tag = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 22)
d = ImageDraw.Draw(base)
# gradient text for "Hygge Games"
mask = Image.new('L', (W, H), 0)
md = ImageDraw.Draw(mask)
title = 'Hygge Games'
md.text((400, 100), title, font=font_title, fill=255)
grad = Image.new('RGB', (W, H))
gp = grad.load()
for y in range(H):
    for x in range(W):
        t = max(0.0, min(1.0, (x - 395) / 580))
        # warm yellow -> pink -> violet -> cyan
        cols = [(255, 183, 3), (255, 93, 143), (143, 107, 255), (76, 201, 240)]
        seg = t * (len(cols) - 1)
        i = min(len(cols) - 2, int(seg)); f = seg - i
        c = tuple(int(cols[i][k] + (cols[i+1][k] - cols[i][k]) * f) for k in range(3))
        gp[x, y] = c
text_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
text_layer.paste(grad, (0, 0), mask)
# soft drop shadow
ts = Image.new('RGBA', (W, H), (0, 0, 0, 0))
tsd = ImageDraw.Draw(ts)
tsd.text((403, 104), title, font=font_title, fill=(0, 0, 0, 150))
ts = ts.filter(ImageFilter.GaussianBlur(8))
base = Image.alpha_composite(base.convert('RGBA'), ts)
base = Image.alpha_composite(base, text_layer)
d = ImageDraw.Draw(base)
d.text((404, 226), '99 party games Â· quiz, riddles & word games', font=font_sub, fill=(245, 242, 255, 255))
# pill tag
pill_text = 'One screen  Â·  No account  Â·  Works offline'
bbox = d.textbbox((0, 0), pill_text, font=font_tag)
pw, ph = bbox[2]-bbox[0], bbox[3]-bbox[1]
overlay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
od = ImageDraw.Draw(overlay)
od.rounded_rectangle((402, 296, 402 + pw + 54, 296 + ph + 34), radius=30, fill=(255, 255, 255, 32), outline=(255, 255, 255, 110), width=2)
od.text((429, 310), pill_text, font=font_tag, fill=(255, 255, 255, 245))
base = Image.alpha_composite(base.convert('RGBA'), overlay)
base.convert('RGB').save(os.path.join(out, 'feature-graphic-1024x500.png'), 'PNG')
print('skrev grafik til', out)
