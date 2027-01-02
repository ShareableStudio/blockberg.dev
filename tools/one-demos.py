#!/usr/bin/env python3
"""Writes the demo and sample pages of Blockberg One: one/<page>/index.html and one/assets.

They come from `make demos` in the repository blockberg-one. This script only adds the frame around them:

    python3 tools/one-demos.py ../blockberg-one/runtime/demos
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path

source = Path(sys.argv[1] if len(sys.argv) > 1 else '../blockberg-one/runtime/demos')
target = Path(__file__).resolve().parent.parent / 'one'
demos = json.loads((source / 'demos.json').read_text())
groups = {group['name']: group for group in demos['groups']}
pages = demos['pages']
INTRO = {
    'content': 'For what you have to tell: icons, questions, people and the years in between.',
    'creative': 'For what you have to show. Drag, turn, open and scroll: these are the real Floes.',
    'marketing': 'For what you offer: a first impression, prices, and the people who recommend you.',
    'advanced': 'For what people remember: fly through a picture, or let a story pile up. These are the real Floes.',
}


def links(kind, current):
    return ''.join(
        f'<a href="../{page["name"]}/"{" aria-current=page" if page is current else ""}>{html.escape(page["title"])}</a>'
        for page in pages if page['type'] == kind)


def items(kind, current):
    return links(kind, current).replace('<a ', '<li><a ').replace('</a>', '</a></li>')


def write(page):
    title = html.escape(page['title'])
    is_group = page['type'] == 'group'
    body = re.sub(r'''(["'(;, ])assets/''', r'\1../assets/', (source / page['html']).read_text())
    sentence = INTRO[page['name']] if is_group else page['sentence']
    css = ''.join(f'<link rel="stylesheet" href="../{file}">\n' for file in page['css'])
    scripts = ''.join(f'<script type="module" src="../{file}"></script>\n' for file in page['modules'])
    logo = ('<a class="frame-logo" href="../"><img src="../../logo-one-light.svg" alt="Blockberg One" width="243" height="40"></a>')
    if is_group:
        jump = ''.join(f'<a href="#{floe["name"]}">{html.escape(floe["title"])}</a>' for floe in groups[page['name']]['floes'])
        top = (f'<header class="frame-top"><div class="frame-in frame-bar">{logo}<nav aria-label="Groups">{links("group", page)}</nav></div>\n'
               f'<div class="frame-in frame-title"><h1>{title}</h1><p>{sentence}</p></div></header>\n'
               f'<nav class="frame-jump" aria-label="Floes on this page"><div class="frame-in">{jump}</div></nav>')
        name = f'{title} Floes: Blockberg One'
    else:
        top = (f'<div class="frame-note"><div class="frame-in">{logo}<p>An example page, made with Floes. The place, the names and the numbers are made up.</p>'
               f'<nav aria-label="Example pages">{links("sample", page)}</nav></div></div>')
        name = f'{title}: an example page made with Blockberg One'
    folder = target / page['name']
    folder.mkdir(exist_ok=True)
    (folder / 'index.html').write_text(f'''<!doctype html>
<!-- Written by tools/one-demos.py. Change the frame there, and the content in blockberg-one. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name}</title>
<meta name="description" content="{html.escape(sentence)}">
{'<link rel="canonical" href="https://blockberg.dev/one/' + page['name'] + '/">' if is_group else '<meta name="robots" content="noindex">'}
<style>@media (prefers-reduced-motion:no-preference){{@view-transition{{navigation:auto}}}}</style>
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../fonts/fonts.css">
{css}<link rel="stylesheet" href="../frame.css">
<link rel="stylesheet" href="../footer.css">
{scripts}<script type="speculationrules">{{"prerender":[{{"where":{{"href_matches":"/one/*"}},"eagerness":"moderate"}}]}}</script>
</head>
<body>
{top}
<main>
{body}
</main>
<footer class="foot">
<div class="frame-in foot-in">
<div class="foot-main">
<div><a class="foot-logo" href="../"><img src="../../logo-one-light.svg" alt="Blockberg One" width="267" height="44"></a>
<p class="foot-say">Ready pieces of a page, for the editor you already use.</p></div>
<nav aria-labelledby="foot-floes"><h2 id="foot-floes">Floes</h2><ul>{items("group", page)}</ul></nav>
<nav aria-labelledby="foot-examples"><h2 id="foot-examples">Examples</h2><ul>{items("sample", page)}</ul></nav>
<nav aria-labelledby="foot-blockberg"><h2 id="foot-blockberg">Blockberg</h2><ul><li><a href="../../">The editor</a></li><li><a href="../../demo/">Try the editor</a></li><li><a href="../../#media">Blockberg Media</a></li><li><a href="https://github.com/ShareableStudio/blockberg">GitHub</a></li></ul></nav>
</div>
<div class="foot-end"><p>Made by <a href="https://shareable.studio" target="_blank" rel="noopener">Shareable.Studio</a></p><p>Open source, under the MIT licence</p></div>
</div>
</footer>
</body>
</html>
''')


if (target / 'assets').exists():
    shutil.rmtree(target / 'assets')
shutil.copytree(source / 'assets', target / 'assets')
for page in pages:
    write(page)
print(f'{len(pages)} pages from blockberg-one {demos["commit"]}')
