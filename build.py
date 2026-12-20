from pathlib import Path
from base64 import b64encode
read=lambda file:Path("src", file).read_text(encoding="utf-8")
art=b64encode(Path("src/pillow.webp").read_bytes()).decode()
Path("index.html").write_text(f"""<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#faf7f0"><title>Петелька · Вафельный узор крючком</title><style>{read('style.css')}</style><body><header><div class="wrap"></div></header><main class="wrap"></main><dialog></dialog><template id="art"><img src="data:image/webp;base64,{art}" alt="Вафельная подушка, клубок и крючок"></template><script>{read('main.js')}
{read('lessons.js')}
{read('work.js')}
render()</script></body></html>""", encoding="utf-8")
