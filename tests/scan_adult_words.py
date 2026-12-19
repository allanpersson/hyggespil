import os, io, re
www = r'C:\Users\konta\Documents\opencode\homeassistant\hyggespil-hacs\custom_components\hyggespil\www'
skip = {'p8.js', 'p9.js', 'q9.js', 'qa.js', 'three.min.js', 'ledger.json', 'extra.json', 'ledger.json.bak', 'world3d.js', 'world.js'}
ord = ['sex', 'sexu', 'nøgen', 'nogen', 'onani', 'pik', 'fisse', 'kusse', 'bryster', 'tissemand', 'porn', 'orgasme', 'samleje', 'knepp', 'bolle', 'rimme', 'anal', 'dildo', 'buttplug', 'spank', 'fetish', 'voldtægt', 'utro', 'flirt', 'kyss', 'romanti', 'intim', 'tænder dig', 'fantasi']
for fn in sorted(os.listdir(www)):
    if fn in skip or not fn.endswith('.js'):
        continue
    t = io.open(os.path.join(www, fn), encoding='utf-8', errors='replace').read().lower()
    hits = {w: t.count(w) for w in ord if t.count(w)}
    if hits:
        print(fn, hits)
