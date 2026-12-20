from pathlib import Path
from base64 import b64encode

def read(file):
    return Path("src", file).read_text(encoding="utf-8")

def photo(name):
    return "data:image/webp;base64," + b64encode(Path("src",name+".webp").read_bytes()).decode()

css=read('style.css')+'\n'+read('studio.css')
for name in ('crochet','needles','swatches'):
    css=css.replace('@'+name+'@',photo(name))
js='\n'.join(read(f+'.js') for f in ['main','wool','lessons','knitting','player','work','charts'])
Path('index.html').write_text(f"""<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#faf7f0"><title>Петелька · Вязание крючком и спицами</title><style>{css}</style><body><header><div class="wrap"></div></header><main class="wrap"></main><dialog></dialog><script>{js}
render()</script></body></html>""",encoding='utf-8')
