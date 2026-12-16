#!/usr/bin/env python3
# Copies products.json into product.js (between the DATA markers) so the page renders in the same tick
# the script loads: no fetch, no white flash after the catalog -> product transition.
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
d = json.loads((R / 'products.json').read_text())
js = (R / 'product.js').read_text()
new, n = re.subn(r'/\*DATA\*/.*?/\*END\*/', lambda m: '/*DATA*/' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '/*END*/', js, flags=re.S)
assert n == 1, 'DATA markers not found'
(R / 'product.js').write_text(new)
print('product.js: data inlined,', len(d), 'items')
