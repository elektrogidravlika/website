#!/usr/bin/env python3
# Builds i18n.js (English) and i18n-fr.js (French) in the repo root from engine.js + dictionaries.  Run: python3 tools/i18n/build.py
# en_dict.py: key = Ukrainian text as rendered, value = English.  fr_dict.py: key = the ENGLISH value, value = French
# (so the French file is written from English and never repeats the Ukrainian keys).
import json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(H))
from en_dict import D
from en_names import NAMES
from fr_dict import F, FU
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
engine = (H / 'engine.js').read_text()
UNITS_EN = {'Ом':'Ω','В':'V','мА':'mA','мГн':'mH','мкс':'µs','мм':'mm','кг':'kg','г':'g','с':'s','год':'h','м':'m','шт':'pcs','грн':'UAH'}
CFG = {
 'en': dict(name='English', file='i18n.js', L=dict(units=UNITS_EN, dot=True, item1=' item', items=' items', **{'from':'from ', 'upto':'up to ', 'allspec':'All specifications', 'details':': details', 'preview':': product page preview'})),
 'fr': dict(name='French', file='i18n-fr.js', L=dict(units=UNITS_EN, dot=False, item1=' article', items=' articles', **{'from':'à partir de ', 'upto':"jusqu'à ", 'allspec':'Toutes les caractéristiques', 'details':' : détails', 'preview':' : aperçu de la fiche produit'})),
}
def auto_fr(v):
    """values with no English words (numbers, units, Latin names): same text, decimal point -> comma"""
    if re.search(r'[a-z]{3,}', v) or v.startswith('TU') or '<' in v: return None
    return re.sub(r'(\d)\.(\d)', r'\1,\2', v)
def build(code):
    c = CFG[code]
    if code == 'en':
        d = {norm(k): v for k, v in D.items()}
    else:
        d, miss = {}, []
        for k, en in D.items():
            if norm(k) in FU: fr = FU[norm(k)]
            elif en in F: fr = F[en]
            elif en == '': fr = ''
            else:
                fr = auto_fr(en)
                if fr is None: miss.append(en); continue
            d[norm(k)] = re.sub(r'(?<=\S) ([?!:;])(?=\s|$|<)', '\u00a0\\1', fr)  # French typography: no break before ? ! : ;
        if miss:
            print('NOT TRANSLATED to French (%d):' % len(miss)); [print('  ', m) for m in dict.fromkeys(miss)]; sys.exit(1)
    js = engine
    js = js.replace('@LANGNAME@', c['name']).replace('@PFX@', '/' + code)
    js = js.replace("/*CODE*/en/*END*/", code)
    js = js.replace('/*LCFG*/{}/*END*/', json.dumps(c['L'], ensure_ascii=False, separators=(',', ':')))
    js = js.replace('/*DICT*/{}/*END*/', json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    js = js.replace('/*NAMES*/[]/*END*/', json.dumps(NAMES, ensure_ascii=False, separators=(',', ':')))
    (H.parent.parent / c['file']).write_text(js)
    print(c['file'], ':', len(d), 'strings,', len(js), 'bytes')
for code in CFG: build(code)
