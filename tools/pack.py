#!/usr/bin/env python3
"""Превращает файл схемы в ссылку для раздела «Мои схемы».

Запуск: python3 tools/pack.py схема.json [адрес сайта]
Формат файла описан в PATTERN.md. Схема целиком лежит в самой ссылке
после знака #, поэтому на сервер она не попадает.
"""
import base64
import json
import sys
import zlib
from pathlib import Path

SITE = "https://bloodrabbid.github.io/petelka/"


def link(pattern, site=SITE):
    stages = pattern.get("stages") or [{"steps": pattern.get("steps") or []}]
    if not any(group.get("steps") for group in stages):
        raise ValueError("В схеме нет ни одного шага.")
    raw = json.dumps(pattern, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    squeeze = zlib.compressobj(9, zlib.DEFLATED, -15)
    packed = squeeze.compress(raw) + squeeze.flush()
    return site + "#add=z." + base64.urlsafe_b64encode(packed).decode().rstrip("=")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    try:
        print(link(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")), *sys.argv[2:3]))
    except (OSError, ValueError) as problem:
        sys.exit(str(problem))
