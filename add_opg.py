import re
import shutil
import urllib.parse

LANGS = ['uk', 'ru', 'en', 'de', 'fr', 'pl', 'bg', 'tr', 'ja', 'zh']
SRC = '/tmp/cbct/op/opg_full.jpg'
DST = '/tmp/repo2/files/img/Ortopantomogram 2016-07-13 disc.jpg'
shutil.copyfile(SRC, DST)

L = {
    'uk': "13.07.2016 · Ортопантомограма з диска (на знімку дати немає)",
    'ru': "13.07.2016 · Ортопантомограмма с диска (на снимке даты нет)",
    'en': "13.07.2016 · Panoramic dental X-ray from disc (no date on the image)",
    'de': "13.07.2016 · Panoramaschichtaufnahme von der CD (kein Datum auf dem Bild)",
    'fr': "13.07.2016 · Panoramique dentaire du disque (pas de date sur l'image)",
    'pl': "13.07.2016 · Pantomogram z płyty (brak daty na zdjęciu)",
    'bg': "13.07.2016 · Панорамна рентгенография от диск (на изображението няма дата)",
    'tr': "13.07.2016 · Diskten panoramik diş röntgeni (görüntüde tarih yok)",
    'ja': "2016年7月13日 · ディスクの歯科パノラマX線(画像に日付なし)",
    'zh': "2016年7月13日 · 光盘牙齿全景 X 光片(影像无日期)",
}
F = 'files/img/Ortopantomogram 2016-07-13 disc.jpg'

for lang in LANGS:
    p = f'{lang}/timeline.html'
    h = open(p, encoding='utf-8').read()
    u = '../viewer.html?f=' + urllib.parse.quote(F, safe='/') + '&amp;lang=' + lang
    btn = f'<span class="docbtn"><a href="{u}">{L[lang]}</a></span>'
    m = re.search(r'(<li[^>]*><span class="yr">2016[^<]*</span>)(.*?)</li>', h, re.S)
    if not m:
        print(lang, 'no 2016 block')
        continue
    prefix, body = m.group(1), m.group(2)
    parts = re.split(r'(<span class="docbtn".*?</span>)', body, flags=re.S)
    lead = ''.join(x for x in parts if not x.startswith('<span class="docbtn"'))
    allb = [x for x in parts if x.startswith('<span class="docbtn"')] + [btn]

    def key(b):
        t = re.sub(r'<[^>]+>', '', b)
        mm = re.search(r'(\d{2})\.(\d{2})\.(\d{4})', t)
        if mm:
            return (1, int(mm.group(2)), int(mm.group(1)))
        mm = re.search(r'(\d{4})年(\d{1,2})月(\d{1,2})日', t)
        if mm:
            return (1, int(mm.group(2)), int(mm.group(3)))
        return (0, 0, 0)
    allb.sort(key=key)
    h = h[:m.start()] + prefix + lead + ''.join(allb) + '</li>' + h[m.end():]
    open(p, 'w', encoding='utf-8').write(h)
    print(lang, 'buttons in 2016 block', len(allb))

# remove the two CBCT archives from the DICOM page
for lang in LANGS:
    p = f'{lang}/dicom.html'
    s = open(p, encoding='utf-8').read()
    o = s
    for needle in ['2016.Dental.CBCT', 'Dental%20Orthopantomogram']:
        s = re.sub(r'<div class="f"><span><a href="[^"]*' + re.escape(needle) + r'[^"]*".*?</div>', '', s, flags=re.S)
    open(p, 'w', encoding='utf-8').write(s)
    print(lang, 'dicom entries now', s.count('class="f"'), 'changed', s != o)
