#!/usr/bin/env python3
# Builds i18n.js (repo root) from engine.js + en_dict.py + en_names.py.  Run: python3 tools/i18n/build.py
import json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(H))
from en_dict import D
from en_names import NAMES
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
d = {norm(k): v for k, v in D.items()}
js = (H / 'engine.js').read_text()
js = js.replace('/*DICT*/{}/*END*/', json.dumps(d, ensure_ascii=False, separators=(',', ':')))
js = js.replace('/*NAMES*/[]/*END*/', json.dumps(NAMES, ensure_ascii=False, separators=(',', ':')))
(H.parent.parent / 'i18n.js').write_text(js)
print('i18n.js:', len(d), 'strings,', len(js), 'bytes')
