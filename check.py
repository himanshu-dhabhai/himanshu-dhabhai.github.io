"""Check local portfolio links and assets. Run with Python 3."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re

root = Path(__file__).resolve().parent / 'docs'
pages = sorted(root.rglob('*.html'))
assert (root / 'index.html') in pages
targets, ids, samples = [], {}, set()

class Page(HTMLParser):
    def handle_starttag(self, tag, pairs):
        fields = dict(pairs)
        if 'id' in fields:
            assert fields['id'] not in ids[path], (path, fields['id'])
            ids[path].add(fields['id'])
        for key in ['src', 'href']:
            if key in fields:
                targets.append((path, fields[key]))
        if 'aria-controls' in fields:
            targets.append((path, '#' + fields['aria-controls']))

for path in pages:
    ids[path] = set()
    Page().feed(path.read_text(encoding='utf-8'))
for css in root.rglob('*.css'):
    for value in re.findall(r'url\(([^)]+)\)', css.read_text(encoding='utf-8')):
        targets.append((css, value.strip(" '\"")))
for origin, url in targets:
    u = urlsplit(url)
    if u.hostname == 'drive.google.com':
        samples.add(url)
    if u.scheme in ['https','mailto','tel']:
        continue
    dest = (origin.parent / unquote(u.path)).resolve() if u.path else origin
    if dest.is_dir():
        dest /= 'index.html'
    assert root in dest.parents and dest.is_file(), (origin, url)
    if u.fragment:
        assert u.fragment in ids[dest], (origin, url)
print(f'{len(pages)} pages checked. {len(samples)} Drive URLs found. External permissions require a separate check.')
