from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import subprocess
base=Path.cwd().resolve()
class Check(HTMLParser):
 def handle_starttag(self,tag,attrs):
  if tag=='title':self.title=True
  for key in ['href','src','poster']:
   target=urlsplit(dict(attrs).get(key) or '')
   if target.scheme or target.netloc or not target.path:continue
   path=unquote(target.path)
   if tag=='a' and not Path(path).suffix:continue
   p=((base if path.startswith('/') else page.parent)/path.lstrip('/')).resolve()
   if not p.is_relative_to(base) or not p.exists(): raise ValueError((page,path))
pages=list(base.rglob('*.html'))
assert base/'index.html' in pages
for page in pages:
 c=Check()
 c.feed(page.read_text('utf-8-sig'))
 c.close()
 assert getattr(c,'title',False),page
for js in base.rglob('*.js'):subprocess.run(['node','--check',str(js)],check=True)
print(len(pages),'pages checked')
