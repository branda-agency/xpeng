import csv,json,html,re,sys
rows=list(csv.reader(open('docs/l05-launch-guideline.tsv',encoding='utf-8'),delimiter='\t'))
s=json.load(open('docs/l05-build-spec.json'))
def en(hq):
    out=[]
    for part in str(hq).split(','):
        part=part.strip()
        if not part: continue
        a,b=(part.split('-')+[part])[:2] if '-' in part else (part,part)
        for i in range(int(a),int(b)+1):
            r=rows[i]; lab=(r[3] if len(r)>3 else '').strip(); c=(r[4] if len(r)>4 else '').strip()
            if c: out.append((lab,c))
    return out
esc=lambda t: html.escape(t).replace('\n','<br>')
def en_html(hq): return ''.join(f'<p><span class="lab">{esc(l)}</span>{esc(c)}</p>' for l,c in en(hq)) or '<p class="none">няма текст от HQ</p>'
TYPES={'fullscreen':'Банер на цял екран','featured-spec':'Акцентна секция','feature-card-image-right':'Карта, снимка вдясно','feature-card-image-left':'Карта, снимка вляво','tabbed-carousel':'Карусел с 3 таба','color-picker-exterior':'Цветове екстериор','color-picker-interior':'Цветове интериор'}
CH={'exterior':'Екстериор','space':'Пространство','cabin':'Салон','ngp':'NGP','power':'Задвижване','powertrain':'Задвижване','safety':'Безопасност'}
NOTES={7:'Текстът под заглавието е мой, няма го в guideline-а.',29:'Текстът под заглавието е мой, няма го в guideline-а.'}
EXTRA={7:'Starry Gray, Silver Frost, Diamond Black и Arctic White: сдържана и изискана палитра, която подчертава линиите на L05.',29:'Light Gray и Dark Gray: две теми с меки материали и внимание към детайла.'}
body=[]
def row(n,kind,hq,enh,bgh,note=''):
    body.append(f'<tr><td class="n">{n}</td><td class="k">{kind}<span class="hq">HQ ред {hq}</span></td><td class="en">{enh}</td><td class="bg">{bgh}{"<p class=note>"+esc(note)+"</p>" if note else ""}</td></tr>')
h=s['hero']
bg=f'<p><span class="lab">заглавие</span>{esc(h["title"])}</p><p><span class="lab">подзаглавие</span>{esc(h["tagline"])}</p>'+''.join(f'<p><span class="lab">акцент {i+1}</span><b>{esc(x["value"])}</b><br>{esc(x["label"])}</p>' for i,x in enumerate(h['stats']))
body.append('<tr class="ch"><th colspan="4">Начало</th></tr>')
row('H','Hero','3-12',en_html('3-12'),bg,'Двата бутона (тестдрайв, конфигуратор) са скрити засега.')
cur=None; chs=set()
for x in s['sections']:
    if x.get('chapter') and x['chapter']!=cur:
        cur=x['chapter']; chs.add(cur); body.append(f'<tr class="ch"><th colspan="4">{CH.get(cur,cur)}</th></tr>')
    if 'tabs' in x: bgh=''.join(f'<p><span class="lab">таб {i+1}</span><b>{esc(t["title"])}</b><br>{esc(t.get("text",""))}</p>' for i,t in enumerate(x['tabs']))
    elif 'colors' in x: bgh=f'<p><b>{esc(x["title"])}</b></p><p>{esc(EXTRA.get(x["n"],""))}</p><p><span class="lab">цветове</span>{esc(", ".join(c["name"] for c in x["colors"]))} (имената остават на английски)</p>'
    else: bgh=f'<p><b>{esc(x.get("title",""))}</b></p><p>{esc(x.get("text",""))}</p>'
    extra=x.get('note') or NOTES.get(x['n'],'')
    row(x['n'],TYPES.get(x['type'],x['type']),x['hq'],en_html(x['hq']),bgh,extra)
print('chapters',chs,file=sys.stderr); print('keys',sorted({k for x in s['sections'] for k in x}),file=sys.stderr)
# disclaimers
di=[i for i,r in enumerate(rows) if len(r)>4 and re.match(r'^\s*[¹²³⁴⁵⁶1-6][\.\s]',r[4] or '') and i>185]
print('disc rows',di,file=sys.stderr)
d=s['disclaimer']; d=d if isinstance(d,str) else '\n'.join(d)
hq=f'{di[0]}-{di[-1]}' if di else ''
body.append('<tr class="ch"><th colspan="4">Бележки под линия</th></tr>')
row('D','Disclaimer',hq, en_html(hq) if hq else '', ''.join(f'<p>{esc(l)}</p>' for l in d.split('\n') if l.strip()))
open('/private/tmp/claude-501/s/305351551942/scratchpad/copy/rows.html','w').write('\n'.join(body))
