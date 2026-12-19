import os, io, re
www = r'C:\Users\konta\Documents\opencode\homeassistant\hyggespil-hacs\custom_components\hyggespil\www'
skip = {'p8.js', 'p9.js', 'q9.js', 'qa.js', 'three.min.js', 'ledger.json', 'extra.json', 'ledger.json.bak', 'world3d.js', 'world.js'}
ord = re.compile(r'(?i)\b(fuck\w*|shit\w*|cunt|bitch\w*|asshole|dick|pussy|whore|slut|damn|hell|piss\w*|lort\w*|pis\w*|skid\w*|satans|helvede|røvhul\w*|kælling\w*|møgk\w*|fanme|forbandet|idiot\w*)\b')
for fn in sorted(os.listdir(www)):
    if fn in skip or not fn.endswith('.js'):
        continue
    t = io.open(os.path.join(www, fn), encoding='utf-8', errors='replace').read()
    hits = list(ord.finditer(t))
    if hits:
        print(fn, len(hits), sorted(set(h.group(0).lower() for h in hits))[:20])
        for m in hits[:3]:
            print('  ', t[max(0,m.start()-70):m.end()+70].replace('\n',' ')[:160])
