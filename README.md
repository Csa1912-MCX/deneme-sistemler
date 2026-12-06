# İzmir Emlak Gündemi

Bu dal, İzmir Emlak Gündemi haber sitesinin kaynağıdır.

- `tools/master.html` — sitenin ana şablonu ve haber verisi (`DATA-START` / `DATA-END` arası).
- `tools/build.py` — `python3 tools/build.py tools/master.html dist https://ALANADI` ile yayın klasörünü üretir.
- `tools/test_static.py` — `python3 tools/test_static.py dist` ile bütün tuşları test eder.
- `dist/` — yayındaki site. Cloudflare bu klasörü sunar.
