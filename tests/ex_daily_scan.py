import io, re, json
t = io.open(r'C:\Users\konta\Documents\opencode\homeassistant\hyggespil-hacs\custom_components\hyggespil\www\ex_daily.js', encoding='utf-8', errors='replace').read()
# Find all A("id",[ ... ]) calls by locating start and matching brackets
starts = [(m.start(), m.group(1)) for m in re.finditer(r'A\("([^"]+)",\[', t)]
print('packs', len(starts))
ord = re.compile(r'(?i)\b(sex\w*|nøgen\w*|pik|pikken|fisse|kusse|porn\w*|orgasme\w*|samleje|dildo\w*|buttplug|spank\w*|voldtægt\w*|knepp\w*|onani\w*|tissemand)\b')
for si, (pos, pid) in enumerate(starts):
    # find array end by bracket counting strings roughly
    i = t.index('[', pos)
    depth = 0; j = i; instr = False; esc = False
    while j < len(t):
        c = t[j]
        if instr:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == '"': instr = False
        else:
            if c == '"': instr = True
            elif c == '[': depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0: break
        j += 1
    body = t[i:j+1]
    hits = [m.group(0) for m in ord.finditer(body)]
    if hits:
        print(pid, len(hits), sorted(set(h.lower() for h in hits)))
        for m in list(ord.finditer(body))[:6]:
            print('  ', body[max(0,m.start()-80):m.end()+80].replace('\n',' ')[:190])
