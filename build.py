#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 src/ 下的模板与 css/data/app/assets 拼成单文件离线 HTML。

用法:
    python3 build.py                # 输出到 dist/weather-generator-<VER>.html
    python3 build.py out.html       # 输出到指定路径
"""
import sys
from pathlib import Path

BASE = Path(__file__).parent
SRC = BASE / 'src'
VER = 'v1.0.0-beta.3'


def build(out):
    tpl = (SRC / 'template.html').read_text(encoding='utf-8')
    css = (SRC / 'styles.css').read_text(encoding='utf-8')
    assets = (SRC / 'assets.js').read_text(encoding='utf-8')
    data = (SRC / 'data.js').read_text(encoding='utf-8')
    app = (SRC / 'app.js').read_text(encoding='utf-8')
    html = (tpl.replace('/*__CSS__*/', css)
            .replace('/*__ASSETS__*/', assets)
            .replace('/*__DATA__*/', data)
            .replace('/*__APP__*/', app))
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    Path(out).write_text(html, encoding='utf-8')
    print(f'built: {out} ({len(html.encode("utf-8"))} bytes)')


if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else str(BASE / 'dist' / f'weather-generator-{VER}.html')
    build(out)
