from pathlib import Path
from base64 import b64encode

SITE="https://bloodrabbid.github.io/petelka/"
TITLE="Петелька · Вязание крючком и спицами"
ABOUT="Интерактивный тренажёр по вязанию крючком и спицами. Анимированные уроки, расчёт петель по плотности, схема узора и счётчик рядов."

def read(file):
    return Path("src", file).read_text(encoding="utf-8")

def photo(name):
    return "data:image/webp;base64," + b64encode(Path("src",name+".webp").read_bytes()).decode()

css=read('style.css')+'\n'+read('studio.css')
for name in ('crochet','needles','swatches'):
    css=css.replace('@'+name+'@',photo(name))
js='\n'.join(read(f+'.js') for f in ['main','wool','lessons','knitting','player','work','charts','sweater','dict','mine','extras'])
# The tab icon is the app icon with rounded corners, inlined so that a saved copy keeps it.
favicon="data:image/svg+xml;base64,"+b64encode(read('icon.svg').replace('<rect ','<rect rx="112" ').encode()).decode()
head=f"""<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#faf7f0"><title>{TITLE}</title>
<meta name="description" content="{ABOUT}">
<link rel="canonical" href="{SITE}">
<link rel="icon" type="image/svg+xml" href="{favicon}">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Петелька">
<meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="Петелька">
<meta property="og:title" content="{TITLE}"><meta property="og:description" content="{ABOUT}">
<meta property="og:url" content="{SITE}"><meta property="og:image" content="{SITE}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">"""
Path('index.html').write_text(f"""<!doctype html><html lang="ru">{head}
<style>{css}</style><body><header><div class="wrap"></div></header><main class="wrap"></main><dialog></dialog><script>{js}
render()</script></body></html>""",encoding='utf-8')
