import re, io
for fn in ['ex_daily.js', 'p8.js', 'p9.js', 'q9.js', 'qa.js']:
    t = io.open(fn, encoding='utf-8', errors='replace').read()
    ids = re.findall(r"A\(['\"]([^'\"]+)['\"]", t) if fn == 'ex_daily.js' else re.findall(r"PACK\(['\"]([^'\"]+)['\"]", t)
    print(fn, len(t), ids[:20], '... total', len(ids))
    for bad in ['xh', 'xq', 'xn', 'xs', 'xr']:
        i = t.find('A("%s"' % bad)
        if i >= 0:
            print(' ', bad, t[i:i+220].encode('ascii', 'replace').decode())
