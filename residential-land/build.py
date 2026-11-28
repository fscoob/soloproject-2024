import json, re, os
D = os.path.dirname(os.path.abspath(__file__))
script = json.load(open(f'{D}/script.json', encoding='utf-8'))
words = {l['id']: l['words'] for l in json.load(open(f'{D}/vo/words.json', encoding='utf-8'))['lines']}
caps = {}
for l in script:
    toks = [w for w in l['text'].split()]
    out = []
    for w in toks:
        if re.sub(r'[\W_]', '', w) == '' and out: out[-1] += w
        else: out.append(w)
    assert len(out) == len(words[l['id']]), (l['id'], len(out), len(words[l['id']]))
    caps[l['id']] = out
common = open(f'{D}/src/common.js', encoding='utf-8').read()
head = 'const CAPS = ' + json.dumps(caps, ensure_ascii=False) + ';\n' + common
for f in sorted(os.listdir(f'{D}/src')):
    if f.startswith('s') and f.endswith('.js'):
        open(f'{D}/scenes/{f}', 'w', encoding='utf-8').write('(function(){\n' + head + '\n' + open(f'{D}/src/{f}', encoding='utf-8').read() + '\n})();\n')
print('built', list(caps))
