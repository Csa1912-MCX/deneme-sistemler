#!/usr/bin/env python3
"""İzmir Emlak Gündemi — statik site üretici.

Kullanım: python3 build.py master.html dist https://alanadi.com
master.html : claude.ai artifact'ındaki ana sayfa (veri bloğu dahil; DATA-START / DATA-END).
Çıktı dist/ :
  index.html, haber/<id>/index.html (+ og.jpg), kaynaklar/index.html,
  app.js (uygulama kodu), data.js (haber verisi; her güncellemede değişen tek büyük dosya),
  og.jpg, sitemap.xml, robots.txt, 404.html, _headers
Haber sayfaları yalnızca kendi haberleri değişince değişir; böylece her yayında az dosya yüklenir.
"""
import json, os, re, shutil, subprocess, sys, threading, html as H
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

SITE = "İzmir Emlak Gündemi"
DESC = "İzmir konut, kira, kredi, kentsel dönüşüm, ulaşım, proje ve mevzuat haberleri. TÜİK ve Merkez Bankası verileriyle ilçe ilçe İzmir emlak piyasası."
NAMES = "UPDATED,CATS,DIST,CMP,DRAFT,A,AGENDA"
e = H.escape


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def clean_master(src):
    """Kayıt bir kabuğun içine sarılmışsa içteki asıl belgeyi döndür."""
    i = src.find("<!DOCTYPE html>")
    if i > 0:
        j = src.rfind("</html>")
        k = src.rfind("</html>", 0, j)
        src = src[i:(k + 7 if k > i else j + 7)]
    return src


def split_master(master):
    s = master.index("<script>\n{")
    t = master.index("</script>", s)
    script = master[s + len("<script>\n"):t]
    ds = script.index("/* DATA-START")
    d0 = script.index("const UPDATED=")
    de = script.index("/* DATA-END */")
    data_src = script[d0:de]
    app = script[:ds] + f"const {{{NAMES}}}=window.__D;\n" + script[de:]
    data_js = "window.__D=(()=>{\n" + data_src + f"return {{{NAMES}}};}})();\n"
    shell = master[:s] + "<script src=\"/data.js\"></script>\n<script src=\"/app.js\"></script>" + master[t + len("</script>"):]
    return shell, app, data_js, data_src


def read_data(data_src):
    js = data_src + f"\nconsole.log(JSON.stringify({{{NAMES}}}));"
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def head(base, path, title, desc, img, ld, page, kind):
    url = base + path
    return "\n".join([
        f'<link rel="canonical" href="{e(url)}">',
        f'<meta property="og:site_name" content="{SITE}"><meta property="og:locale" content="tr_TR">',
        f'<meta property="og:type" content="{kind}">',
        f'<meta property="og:title" content="{e(title)}">',
        f'<meta property="og:description" content="{e(desc)}">',
        f'<meta property="og:url" content="{e(url)}">',
        f'<meta property="og:image" content="{e(base + img)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>',
        f'<script>window.SITE_STATIC=1;window.SITE_PAGE={json.dumps(page)};</script>',
    ])


def article_static(a):
    """Arama motorları ve önizlemeler için JavaScript olmadan da okunan haber metni (JS aynısını yeniden çizer)."""
    b = "".join(f"<p>{e(p)}</p>" for p in a["body"])
    f = "".join(f"<details><summary>{e(q)}</summary><p>{e(r)}</p></details>" for q, r in a.get("faq", []))
    vs = f"Veri kaynağı: <b>{e(a['vs'])}</b><br>" if a.get("vs") else ""
    return (f'<div class="meta"><span class="c">{e(a["cat"])}</span><span>{e(a["date"])}</span><span>{e(a["read"])} okuma</span></div>'
            f'<h1>{e(a["title"])}</h1><p class="spot">{e(a["spot"])}</p><div class="body">{b}</div>'
            f'<section class="faq"><h2>Sık sorulan sorular</h2>{f}</section>'
            f'<p class="srcl">{vs}Haber kaynağı: <a href="{e(a["src"][1])}">{e(a["src"][0])}</a> · <a href="/kaynaklar/">Kaynaklarımız ve yayın ilkelerimiz</a></p>')


def render(shell, base, path, title, desc, img, ld, page, kind, art_html=None, main_html=None):
    h = shell
    h = re.sub(r"<title>.*?</title>", f"<title>{e(title)}</title>", h, count=1, flags=re.S)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{e(desc)}">', h, count=1)
    h = h.replace("</head>", head(base, path, title, desc, img, ld, page, kind) + "\n</head>", 1)
    h = h.replace('<a class="logo" href="#"', '<a class="logo" href="/"', 1)
    h = h.replace('<a class="rl" href="#"', '<a class="rl" href="/"', 1)
    h = h.replace('href="#kaynaklar"', 'href="/kaynaklar/"')
    if art_html is not None:
        h = h.replace('<div id="reader" role="dialog"', '<div id="reader" class="open" role="dialog"', 1)
        h = h.replace('<article class="art" id="art"></article>', f'<article class="art" id="art">{art_html}</article>', 1)
    if main_html is not None:
        h = h.replace('<main id="main"></main>', f'<main id="main">{main_html}</main>', 1)
    return h


def main():
    master_path, out, base = sys.argv[1], sys.argv[2], sys.argv[3].rstrip("/")
    master = clean_master(open(master_path, encoding="utf-8").read())
    shell, app, data_js, data_src = split_master(master)
    data = read_data(data_src)
    A = sorted(data["A"], key=lambda a: (a["iso"], a.get("imp", 0)), reverse=True)
    if os.path.isdir(out):
        shutil.rmtree(out)
    os.makedirs(out)
    open(os.path.join(out, "app.js"), "w", encoding="utf-8").write(app)
    open(os.path.join(out, "data.js"), "w", encoding="utf-8").write(data_js)
    org = {"@type": "NewsMediaOrganization", "name": SITE, "url": base + "/"}
    pages = []
    links = "".join(f'<li><a href="/haber/{a["id"]}/">{e(a["title"])}</a> <small>{e(a["date"])}</small></li>' for a in A)
    pages.append(("/", "index.html", "", render(shell, base, "/", f"{SITE} | İzmir emlak, konut ve kira haberleri", DESC, "/og.jpg",
        {"@context": "https://schema.org", "@type": "WebSite", "name": SITE, "url": base + "/", "inLanguage": "tr", "publisher": org},
        "", "website", main_html=f'<section class="wrap band"><h2>Son haberler</h2><ul>{links}</ul></section>')))
    for a in A:
        p = f"/haber/{a['id']}/"
        ld = [{"@context": "https://schema.org", "@type": "NewsArticle", "headline": a["title"][:110], "description": a["spot"],
               "datePublished": a["iso"], "dateModified": a["iso"], "inLanguage": "tr", "articleSection": a["cat"],
               "image": [base + p + "og.jpg"], "mainEntityOfPage": base + p, "publisher": org, "author": org, "isBasedOn": a["src"][1]}]
        if a.get("faq"):
            ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in a["faq"]]})
        pages.append((p, f"haber/{a['id']}/index.html", a["id"], render(shell, base, p, f"{a['title']} | {SITE}", a["spot"], p + "og.jpg", ld,
            a["id"], "article", art_html=article_static(a))))
    pages.append(("/kaynaklar/", "kaynaklar/index.html", "kaynaklar", render(shell, base, "/kaynaklar/", f"Kaynaklarımız ve yayın ilkelerimiz | {SITE}",
        "İzmir Emlak Gündemi'nin kullandığı resmî kaynaklar, veri sağlayıcılar ve yayın ilkeleri.", "/og.jpg",
        {"@context": "https://schema.org", "@type": "AboutPage", "name": "Kaynaklarımız ve yayın ilkelerimiz", "url": base + "/kaynaklar/"},
        "kaynaklar", "website", art_html="<h1>Kaynaklarımız ve yayın ilkelerimiz</h1>")))
    for _, f, _, h in pages:
        os.makedirs(os.path.dirname(os.path.join(out, f)) or out, exist_ok=True)
        open(os.path.join(out, f), "w", encoding="utf-8").write(h)

    # Paylaşım görselleri (1200x630) ve sayfa hatası kontrolü
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=out))
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    errors = []
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        pg = b.new_page(viewport={"width": 1200, "height": 630})
        pg.on("pageerror", lambda x: errors.append(str(x)))
        for path, f, page, _ in pages:
            pg.goto(f"http://127.0.0.1:{port}{path}")
            pg.wait_for_timeout(250)
            if not page or page == "kaynaklar":
                continue
            pg.evaluate("""() => {const a=document.querySelector('#art');const svg=a.querySelector('.hero-i').innerHTML;const t=a.querySelector('h1').textContent;const c=a.querySelector('.meta .c').textContent;
              const d=document.createElement('div');d.id='ogc';d.style.cssText='position:fixed;left:0;top:0;width:1200px;height:630px;z-index:99;background:#121417;overflow:hidden';
              d.innerHTML=`<div style="position:absolute;inset:0">${svg}</div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(8,10,12,.88) 72%)"></div>
              <div style="position:absolute;left:56px;right:56px;bottom:48px;color:#fff"><span style="font:700 22px 'Inter Tight',Arial,sans-serif;background:#d4261c;padding:8px 12px">${c}</span>
              <div style="font:700 54px/1.08 Newsreader,Georgia,serif;margin-top:18px;letter-spacing:-.01em">${t.replace(/</g,'&lt;')}</div>
              <div style="font:600 24px 'Inter Tight',Arial,sans-serif;margin-top:18px;opacity:.9">İzmir Emlak Gündemi · Asisst Gayrimenkul &amp; İnşaat katkılarıyla</div></div>`;
              d.querySelector('svg').style.cssText='width:100%;height:100%';document.body.appendChild(d);}""")
            pg.locator("#ogc").screenshot(path=os.path.join(out, path.strip("/"), "og.jpg"), type="jpeg", quality=82)
        pg.goto(f"http://127.0.0.1:{port}/")
        pg.wait_for_timeout(250)
        pg.evaluate("""() => {const s=document.querySelector('.photo svg').outerHTML;const d=document.createElement('div');d.id='ogc';d.style.cssText='position:fixed;left:0;top:0;width:1200px;height:630px;z-index:99;overflow:hidden';
          d.innerHTML=`<div style="position:absolute;inset:0">${s}</div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(8,10,12,.85) 80%)"></div><div style="position:absolute;left:56px;bottom:52px;color:#fff"><div style="font:700 84px/1 Newsreader,Georgia,serif;letter-spacing:-.03em">İzmir <i style="font-weight:500">Emlak</i> Gündemi</div><div style="font:600 26px 'Inter Tight',Arial,sans-serif;margin-top:16px">Konut, kira, kredi ve kentsel dönüşüm. Gün boyu güncel haber.</div><div style="font:500 22px 'Inter Tight',Arial,sans-serif;margin-top:10px;opacity:.85">Asisst Gayrimenkul &amp; İnşaat katkılarıyla</div></div>`;
          d.querySelector('svg').style.cssText='width:100%;height:100%';document.body.appendChild(d);}""")
        pg.locator("#ogc").screenshot(path=os.path.join(out, "og.jpg"), type="jpeg", quality=82)
        b.close()
    srv.shutdown()

    urls = [("/", A[0]["iso"])] + [(f"/haber/{a['id']}/", a["iso"]) for a in A] + [("/kaynaklar/", "2026-12-06")]
    open(os.path.join(out, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        "".join(f"<url><loc>{base}{u}</loc><lastmod>{d}</lastmod></url>\n" for u, d in urls) + "</urlset>\n")
    open(os.path.join(out, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n")
    open(os.path.join(out, "404.html"), "w").write('<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sayfa bulunamadı | İzmir Emlak Gündemi</title><style>body{font:18px/1.6 Georgia,serif;max-width:640px;margin:15vh auto;padding:0 20px;color:#1a1d21}a{color:#d4261c}</style></head><body><h1>Aradığınız sayfa bulunamadı</h1><p>Haber kaldırılmış ya da adresi değişmiş olabilir.</p><p><a href="/">İzmir Emlak Gündemi ana sayfasına dönün</a></p></body></html>')
    open(os.path.join(out, "_headers"), "w").write("/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/data.js\n  Cache-Control: no-cache\n/app.js\n  Cache-Control: no-cache\n/*.jpg\n  Cache-Control: public, max-age=86400\n")
    if errors:
        print("SAYFA HATALARI:", errors, file=sys.stderr)
        sys.exit(1)
    print(f"Tamam: {len(pages)} sayfa, {len(A)} haber -> {out}")


if __name__ == "__main__":
    main()
