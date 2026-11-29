"""ArenaX website ke liye images taiyar karta hai (WebP, sahi size).

Source:
  - ff-characters/assets/        Garena Free Fire official character artwork aur key art
  - design-assets/app-screens/   ArenaX app ke screenshots

Output:
  - public/art/   characters, backgrounds, head icons
  - public/app/   phone screenshots (status bar crop kiya hua)

Run:  python -I scripts/build-art.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FF = ROOT / 'ff-characters' / 'assets'
SHOTS = ROOT / 'design-assets' / 'app-screens'
ART = ROOT / 'public' / 'art'
APP = ROOT / 'public' / 'app'
(ART / 'heads').mkdir(parents=True, exist_ok=True)
APP.mkdir(parents=True, exist_ok=True)


def save(im, out, quality=80):
    im.save(out, 'WEBP', quality=quality, method=6)
    print(f'{out.relative_to(ROOT)}  {im.size}  {out.stat().st_size // 1024} KB')


# Key-art backgrounds (Garena official)
BACKGROUNDS = {
    'bg-hero': '5-laura',
    'bg-bermuda': '1-kelly',
    'bg-clash': '13-ford',
    'bg-film': '680-orion',
    'bg-download': '146-alok',
    'bg-organizer': '535-kenta',
    # Support pages
    'bg-about': '7-wukong',
    'bg-faq': '405-shirou',
    'bg-contact': '446-xayne',
    'bg-terms': '14-rafael',
    'bg-privacy': '16-nikita',
    'bg-refund': '145-alvaro',
    'bg-fairplay': '2-andrew',
}
for name, char in BACKGROUNDS.items():
    im = Image.open(FF / char / 'home-pc-background.jpg').convert('RGB')
    im.thumbnail((1600, 1200), Image.LANCZOS)
    save(im, ART / f'{name}.webp', 74)

# Character cut-outs (transparent)
CHARACTERS = ['146-alok', '1-kelly', '3-hayato-yagami', '7-wukong', '10-moco', '255-k', '680-orion']
for char in CHARACTERS:
    im = Image.open(FF / char / 'character-artwork-pc.png').convert('RGBA')
    im = im.crop(im.getbbox())
    save(im, ART / f'char-{char.split("-", 1)[1]}.webp', 82)

# Head icons for the community strip
HEADS = ['1-kelly', '146-alok', '7-wukong', '10-moco', '255-k', '3-hayato-yagami', '680-orion', '299-chrono',
         '5-laura', '8-kla', '177-kapella', '209-clu', '446-xayne', '602-tatsuya', '614-luna', '775-nero']
for char in HEADS:
    folder = FF / char
    src = next(folder.glob('head-icon.*'))
    im = Image.open(src).convert('RGB')
    save(im.resize((96, 96), Image.LANCZOS), ART / 'heads' / f'{char.split("-", 1)[1]}.webp', 80)

# Explore Games page: publisher artwork from design-assets/games (see SOURCES.md there)
GAMES_SRC = ROOT / 'design-assets' / 'games'
GAMES_OUT = ROOT / 'public' / 'games'
GAMES_OUT.mkdir(parents=True, exist_ok=True)
# slug -> (crop box as fractions of the cover, or None; render logo in white?)
GAMES = {
    'pubg-mobile': (None, False),
    'codm': ((0, 0, 1, 0.5), False),  # crop above the logo baked into the share image
    'cs2': (None, True),
    'valorant': (None, True),
    'wild-rift': (None, False),
    'lol': (None, False),
}
for slug, (crop, white_logo) in GAMES.items():
    cover = Image.open(GAMES_SRC / f'{slug}-cover.jpg').convert('RGB')
    if crop:
        w, h = cover.size
        cover = cover.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    cover.thumbnail((1200, 900), Image.LANCZOS)
    save(cover, GAMES_OUT / f'{slug}.webp', 76)
    logo = Image.open(GAMES_SRC / f'{slug}-logo.png').convert('RGBA')
    logo = logo.crop(logo.getbbox())
    if white_logo:
        logo = Image.merge('RGBA', (*Image.new('RGB', logo.size, (255, 255, 255)).split(), logo.getchannel('A')))
    logo.thumbnail((520, 220), Image.LANCZOS)
    save(logo, GAMES_OUT / f'{slug}-logo.webp', 88)

# App screenshots: status bar (top 70px) crop, 600px wide
SCREENS = {
    'player/01-home.webp': 'home',
    'player/02-bermuda-tournaments.webp': 'tournaments',
    'player/03-tournament-details.webp': 'details',
    'player/04-wallet.png': 'wallet',
    'player/05-leaderboard.png': 'leaderboard',
    'organizer/01-dashboard.png': 'org-dashboard',
    'organizer/03-manage-tournament.png': 'org-manage',
    'organizer/05-earnings.png': 'org-earnings',
}
for src, name in SCREENS.items():
    im = Image.open(SHOTS / src).convert('RGB')
    im = im.crop((0, 70, im.width, im.height))
    im = im.resize((600, round(im.height * 600 / im.width)), Image.LANCZOS)
    save(im, APP / f'{name}.webp', 82)
