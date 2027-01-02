"""
This file is part of Blockberg.

@copyright 2027 Shareable.Studio
@author    Yang <yang@shareable.studio>
@link      https://blockberg.dev
@license   MIT (see LICENSE)

Puts a short hash of each stylesheet and script behind its address in the pages. Browsers keep files for ten minutes:
without this, a new page could get an old stylesheet. Run it after each change of a .css or .js file:
    python3 tools/versions.py
"""
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent

for name in ('index.html', 'one/index.html'):
    page = ROOT / name

    def version(match):
        file = (page.parent / match[2]).resolve()
        return f'{match[1]}{match[2]}?v={hashlib.sha256(file.read_bytes()).hexdigest()[:8]}"'

    text = page.read_text()
    page.write_text(re.sub(r'(<(?:link rel="stylesheet" href|script src)=")([^"?:]+\.(?:css|js))(?:\?v=\w+)?"', version, text))
