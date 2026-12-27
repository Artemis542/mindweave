import json, pathlib, html
P=pathlib.Path
parts=[]
for name,item in json.loads(P('package-lock.json').read_text())['packages'].items():
 if not name or item.get('dev'):continue
 path=P(name)
 docs=[f for f in path.iterdir() if f.is_file() and f.name.lower().startswith(('license','licence','copying'))]
 if not docs:print('Missing license',name)
 parts.append(name.split('node_modules/')[-1]+' '+item['version']+'\n'+'\n'.join(f.read_text() for f in docs))
P('THIRD-PARTY.txt').write_text('\n\n'.join(parts))
text='\n\n'.join(P(f).read_text() for f in ['NOTICE','LICENSE','BRANDING.md','THIRD-PARTY.txt'])
file=P('dist/index.html')
file.write_text(file.read_text().replace('</body>','<template id="licenses">'+html.escape(text)+'</template></body>'))
