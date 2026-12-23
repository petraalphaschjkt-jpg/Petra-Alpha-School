"""Prerender <main id="app"> untuk halaman statis. Pakai: python3 tools/serve.py public 8099 &  lalu python3 tools/bake.py"""
import glob,re,hashlib,os,sys
from playwright.sync_api import sync_playwright
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
v=lambda f:hashlib.md5(open(f'{P}/assets/{f}','rb').read()).hexdigest()[:10]
VJ,VC=v('app.js'),v('site.css')
SKIP={'biaya','pop-up-class','karier','pendaftaran','kunjungan'}   # isinya dari Google Sheet, jangan dibekukan
fs=sorted(glob.glob(P+'/*.html')+glob.glob(P+'/id/*.html')+[f for d in ('artikel','id/artikel') for f in glob.glob(f'{P}/{d}/pendaftaran-2027-2028-dibuka.html')+glob.glob(f'{P}/{d}/classmeet-2026*.html')])
errs=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1280,'height':900});g.on('pageerror',lambda e:errs.append(str(e)))
    for f in fs:
        r=os.path.relpath(f,P)[:-5]
        if os.path.basename(r) in SKIP: continue
        g.goto('http://127.0.0.1:8099/'+('' if r=='index' else r),wait_until='commit');g.wait_for_timeout(1500)
        m=g.evaluate("document.getElementById('app').innerHTML");m=re.sub(r'(class="[^"]*?) (?:pre|in)(?=[ "])',r'\1',m)
        s=open(f,encoding='utf-8').read();i=s.index('<main id="app">')+15;j=s.index('</main>',i)
        assert len(m)>1500,(r,len(m))
        open(f,'w',encoding='utf-8').write(s[:i]+m+s[j:])
    b.close()
for f in glob.glob(P+'/**/*.html',recursive=True):
    s=open(f,encoding='utf-8').read();n=re.sub(r'app\.js\?v=\w+','app.js?v='+VJ,s);n=re.sub(r'site\.css\?v=\w+','site.css?v='+VC,n);n=n.replace('hero-v3','hero-v4')
    if n!=s: open(f,'w',encoding='utf-8').write(n)
print('halaman',len(fs),'error JS:',errs[:3])
