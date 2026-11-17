#!/usr/bin/env python3
"""Download 12 real food photographs from documented Unsplash source pages.

Uses public Unsplash photo pages / NAPI metadata, no API key and no extra libraries.
Only writes JPG files after validating downloaded bytes. If any photo fails,
other downloaded photos are kept; re-run to resume without re-downloading them.
"""
from __future__ import annotations
import json, time, re, sys, html
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError
from urllib.parse import urlencode, urlsplit, urlunsplit, parse_qsl
from pathlib import Path
from html.parser import HTMLParser

ROOT=Path(__file__).resolve().parent.parent
DEST=ROOT/'public'/'photos'
MANIFEST=json.loads((ROOT/'scripts'/'photo_sources.json').read_text(encoding='utf-8'))
HEADERS={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/129.0.0.0 Safari/537.36', 'Accept':'image/avif,image/webp,image/apng,image/*,*/*;q=0.8', 'Referer':'https://unsplash.com/'}

class MetaParser(HTMLParser):
    def __init__(self): super().__init__(); self.og=[]
    def handle_starttag(self,tag,attrs):
        if tag!='meta': return
        d=dict(attrs)
        if d.get('property') in ('og:image','og:image:url','twitter:image') and d.get('content'):
            self.og.append(html.unescape(d['content']))

def request(url, limit=12_000_000):
    with urlopen(Request(url,headers=HEADERS),timeout=40) as res:
        data=res.read(limit); return res.geturl(),data,res.headers.get('Content-Type','')

def photo_urls(item):
    pid=item['photo_id']
    results=[]
    # Public metadata can expose canonical images.unsplash.com URLs.
    try:
        _,raw,typ=request(f'https://unsplash.com/napi/photos/{pid}',3_000_000)
        meta=json.loads(raw.decode('utf-8'))
        for key in ('raw','full','regular'):
            url=meta.get('urls',{}).get(key)
            if url: results.append(url)
    except Exception as e:
        print('  metadata API unavailable:',str(e)[:85])
    try:
        _,raw,typ=request(item['url'],5_000_000)
        parser=MetaParser(); parser.feed(raw.decode('utf-8','replace'))
        results+=parser.og
        # Fallback for pages with serialized og:image values in JS.
        pattern=r'https?://images\.unsplash\.com/photo-[A-Za-z0-9\-]+'
        results+=re.findall(pattern,raw.decode('utf-8','replace'))[:3]
    except Exception as e:
        print('  page metadata unavailable:',str(e)[:85])
    # Direct download redirect (public web image endpoint)
    results.append(f'https://unsplash.com/photos/{pid}/download?force=true&w=1100')
    out=[]
    for url in results:
        if url.startswith('https://images.unsplash.com/'):
            parts=urlsplit(url)
            query=dict(parse_qsl(parts.query)); query.update({'w':'1100','q':'82','fm':'jpg','fit':'crop'})
            url=urlunsplit((parts.scheme,parts.netloc,parts.path,urlencode(query),''))
        if url not in out:out.append(url)
    return out

def is_jpg(data): return len(data)>12_000 and data[:3]==b'\xff\xd8\xff'

def install(item):
    path=DEST/(item['id']+'.jpg')
    if path.exists() and is_jpg(path.read_bytes()):
        print('  EXISTING '+item['title']);return True
    urls=photo_urls(item)
    for u in urls:
        for n in range(2):
            try:
                final,data,content_type=request(u)
                if not is_jpg(data):
                    raise ValueError('Response is not JPEG. Content-Type: '+content_type)
                tmp=path.with_suffix('.tmp');tmp.write_bytes(data);tmp.replace(path)
                print(f"  OK {item['title']} ({len(data):,} bytes)")
                return True
            except Exception as e:
                if n==0:time.sleep(0.8)
                else:print('  candidate failed:',str(e)[:90])
    print('  FAILED '+item['title']+' — open '+item['url']+' and download manually to '+str(path.relative_to(ROOT)))
    return False

def main():
    if not (ROOT/'package.json').exists():
        print('ERROR: Run from the Saffron & Sage project folder');return 2
    DEST.mkdir(parents=True,exist_ok=True)
    print('Downloading credited, real food photography for 12 recipes...')
    done=[install(item) for item in MANIFEST]
    print(f'\nInstalled {sum(done)}/12 real JPEG food photos.')
    if not all(done):
        print('Some photos failed. SVG fallback images remain in place. Re-run this command or download the missing photos manually from PHOTO-CREDITS.md.')
        return 1
    print('SUCCESS: All 12 real photographs are installed locally.')
    print('Next: npm run verify && npm run build && git add -A && git commit -m "Add real recipe photography" && git push origin main')
    return 0
if __name__=='__main__':sys.exit(main())
