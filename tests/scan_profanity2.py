import os, io, re, sys
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
www = r'C:\Users\konta\Documents\opencode\homeassistant\hyggespil-hacs\custom_components\hyggespil\www'
skip = {'p8.js', 'p9.js', 'q9.js', 'qa.js', 'three.min.js', 'ledger.json', 'extra.json', 'ledger.json.bak', 'world3d.js', 'world.js'}
ord = re.compile(r'(?i)\b(fuck\w*|shit\w*|cunt|bitch\w*|asshole|dick|pussy|whore|slut|damn|piss\w*|lort\w*|pis\w*|skid\w*|satans|helvede|røvhul\w*|kælling\w*|møgk\w*|fanme|forbandet|idiot\w*)\b')
for fn in sorted(os.listdir(www)):
    if fn in skip or not fn.endswith('.js'):
        continue
    t = io.open(os.path.join(www, fn), encoding='utf-8', errors='replace').read()
    hits = [m for m in ord.finditer(t) if m.group(0).lower() not in ('pisa','pisk','piske','pisker','piskeslag','piskelignende','piskeagtig','piskeris','slut')]
    if hits:
        print('\n##', fn, len(hits), sorted(set(h.group(0).lower() for h in hits))[:20])
        seen = set()
        for m in hits:
            ctx = t[max(0,m.start()-55):m.end()+55].replace('\n',' ')
            key = ctx[:40]
            if key in seen: continue
            seen.add(key)
            print('  ', ctx[:150])
            if len(seen) >= 8: break
