# python3 tools/tm-chunk.py dump <keys.json> <from> <to>   |  python3 tools/tm-chunk.py save <lang> <keys.json> <translations.txt>
import json,sys,re,os
cmd=sys.argv[1]
if cmd=='dump':
    k=list(json.load(open(sys.argv[2])).keys()); a,b=int(sys.argv[3]),int(sys.argv[4])
    for i in range(a,min(b,len(k))): print('###',i); print(k[i])
    print('# total',len(k))
else:
    lang,kf,tf=sys.argv[2:5]; k=list(json.load(open(kf)).keys())
    tmf=f'data/tm/{lang}.json'; tm=json.load(open(tmf)) if os.path.exists(tmf) else {}
    txt=open(tf).read(); n=0
    for m in re.finditer(r'^### (\d+)\n(.*?)(?=^### \d+\n|\Z)',txt,re.S|re.M):
        i=int(m.group(1)); v=m.group(2).strip()
        if v: tm[k[i]]=v; n+=1
    json.dump(tm,open(tmf,'w'),ensure_ascii=False,indent=0); print('kaydedildi',n,'toplam',len(tm))
