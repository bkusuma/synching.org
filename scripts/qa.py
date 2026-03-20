# Copyright (c) 2026 bkusuma.
# This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
# If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.

from __future__ import annotations

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
SRC = ROOT / 'src'

required_pages = [
    'index.html',
    'root/index.html',
    'logs/index.html',
    'archive/index.html',
    'field-guide/index.html',
    'why/index.html',
    'system/h-layer-restored/index.html',
    'system/unlocked-files/index.html',
]

for page in required_pages:
    path = DIST / page
    assert path.exists(), f'Missing built page: {page}'

html_files = list(DIST.rglob('*.html'))
assert html_files, 'No built HTML files found.'

heading_pattern = re.compile(r'<h([1-6])\b', re.IGNORECASE)
for html_file in html_files:
    html = html_file.read_text(encoding='utf-8')
    if '<main' in html:
        assert '<h1' in html.lower(), f'Missing h1 in {html_file.relative_to(DIST)}'
    levels = [int(level) for level in heading_pattern.findall(html)]
    for left, right in zip(levels, levels[1:]):
        assert right - left <= 1 or right <= left, f'Heading skip in {html_file.relative_to(DIST)}: {levels}'

source_scripts = []
for path in SRC.rglob('*.astro'):
    text = path.read_text(encoding='utf-8')
    if '<script' in text and 'application/ld+json' not in text:
        source_scripts.append(path.relative_to(ROOT))
assert not source_scripts, f'Unexpected source scripts: {source_scripts}'

css_size = sum(path.stat().st_size for path in DIST.rglob('*.css'))
assert css_size < 25000, f'CSS bundle too large: {css_size} bytes'

js_files = list(DIST.rglob('*.js'))
js_size = sum(path.stat().st_size for path in js_files)
assert js_size < 20000, f'Unexpected JS payload: {js_size} bytes'

log_dir = ROOT / 'src' / 'logs'
assert any(log_dir.glob('*.md')), 'No narrative logs found.'

metadata_dir = ROOT / 'src' / 'system_metadata'
assert any(metadata_dir.glob('*.yml')), 'No system metadata files found.'

print('QA passed')
print(f'Built HTML files: {len(html_files)}')
print(f'CSS bytes: {css_size}')
print(f'JS bytes: {js_size}')
