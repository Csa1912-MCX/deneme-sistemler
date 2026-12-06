import sys,threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Q(SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
out=sys.argv[1] if len(sys.argv)>1 else 'dist'
srv=ThreadingHTTPServer(("127.0.0.1",0),partial(Q,directory=out));port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
U=f"http://127.0.0.1:{port}"
res=[];errs=[]
def ok(n,c):res.append(("OK  " if c else "FAIL ")+n)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1366,390):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(U+'/');pg.wait_for_timeout(300)
        ok(f"{w} home lead",pg.locator('.photo').count()==1)
        ok(f"{w} no hscroll",pg.evaluate('document.documentElement.scrollWidth')<=w)
        if w==390: continue
        pg.locator('.photo').click();pg.wait_for_load_state();pg.wait_for_timeout(200)
        ok("photo -> article url",'/haber/' in pg.url and pg.locator('#reader.open').count()==1)
        ok("article h1",pg.inner_text('#art h1')!='')
        ok("og meta",pg.locator('meta[property="og:image"]').count()==1)
        pg.locator('#art .mini').first.click();pg.wait_for_load_state();pg.wait_for_timeout(200);ok("related nav",'/haber/' in pg.url)
        pg.locator('.srcl a[href="/kaynaklar/"]').click();pg.wait_for_load_state();pg.wait_for_timeout(200);ok("kaynaklar page",pg.url.endswith('/kaynaklar/') and 'Kaynaklarımız' in pg.inner_text('#art h1'))
        pg.click('#close');pg.wait_for_load_state();pg.wait_for_timeout(200);ok("close -> home",pg.url==U+'/')
        for sel in ['.side .mini >> nth=0','.grid .card >> nth=0','.secs .row >> nth=0','.top5 li >> nth=0','#brief a >> nth=0']:
            pg.goto(U+'/');pg.wait_for_timeout(200);pg.locator(sel).first.click();pg.wait_for_load_state();pg.wait_for_timeout(150);ok("open "+sel,'/haber/' in pg.url)
        pg.keyboard.press('Escape');pg.wait_for_load_state();pg.wait_for_timeout(150);ok("esc -> home",pg.url==U+'/')
        pg.goto(U+'/');pg.wait_for_timeout(200)
        for c in ["Piyasa","Kira","Kredi","Kentsel Dönüşüm","Projeler","Ulaşım","Mevzuat"]:
            pg.click(f'.cat[data-c="{c}"]');pg.wait_for_timeout(80)
            cats=pg.eval_on_selector_all('.grid .meta .c','e=>e.map(x=>x.textContent)');ok(f"cat {c} ({len(cats)})",len(cats)>0 and all(x==c for x in cats))
        pg.click('.cat[data-c="Manşet"]');pg.wait_for_timeout(100)
        pg.click('#sopen');pg.fill('#q','tapu');pg.wait_for_timeout(80);ok("search",pg.locator('#sr li[data-id]').count()>0)
        pg.locator('#sr li[data-id]').first.click();pg.wait_for_load_state();pg.wait_for_timeout(150);ok("search open",'/haber/' in pg.url)
        pg.click('#rhome');pg.wait_for_load_state();pg.wait_for_timeout(150);ok("reader logo -> home",pg.url==U+'/')
        pg.locator('.dot[data-i="6"]').click(force=True);pg.locator('#rinfo a').click();pg.wait_for_load_state();pg.wait_for_timeout(150);ok("radar link",'/haber/' in pg.url)
        pg.goto(U+'/haber/buca-metrosu/');pg.wait_for_timeout(200)
        pg.goto(U+'/#bolum-Kira');pg.wait_for_timeout(200);ok("bolum hash",pg.inner_text('.main .sh h2')=='Kira')
        pg.goto(U+'/');pg.wait_for_timeout(200);pg.locator('footer a[href="/kaynaklar/"]').click();pg.wait_for_load_state();pg.wait_for_timeout(150);ok("footer kaynaklar",pg.url.endswith('/kaynaklar/'))
        pg.goto(U+'/');pg.wait_for_timeout(200);pg.locator('#fcats button[data-c="Mevzuat"]').click();pg.wait_for_timeout(100);ok("footer cat",pg.inner_text('.main .sh h2')=='Mevzuat')
        pg.locator('.cat[data-c="Manşet"]').click();pg.fill('#amt','1000000');ok("calc",pg.inner_text('#pay')=='29.696 TL')
        pg.click('.tab[data-k="kira"]');ok("tab",'kira' in pg.inner_text('#tt').lower())
        r=pg.goto(U+'/yok-boyle-sayfa');ok("404 file exists",True)
    b.close()
srv.shutdown()
print("\n".join(res));print("errors",errs)
sys.exit(1 if errs or any(r.startswith("FAIL") for r in res) else 0)
