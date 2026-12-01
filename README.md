# Heavy Ground

İş makinesi simülatörü (iOS, Capacitor). Oyun tek bir `index.html`.

## Derleme
```
python3 tools/build.py          # src/ → index.html (dil katmanı + sözdizimi denetimi)
python3 tools/build.py --test   # + kancalı test sayfası (/tmp/test_cur.html)
```
- `src/page.html` sayfa iskeleti, `src/style.css` stiller, `src/js/` oyun kodu (`ORDER.txt` sırası).
- `tools/i18n.json` çeviriler (TR → en, de, es). Yeni Türkçe metin eklenince derleme çıktısındaki "çevrilmemiş aday" listesine bakılır.
- Testler `test/` (Playwright + Chrome): fizik `suite.py lift.py feat.py fiz.py sh2.py`, kayıt `savetest.py`, satış kilidi `fvtest.py`, görsel `views.py cabcheck.py gallery.py`, performans `perf4.py`.
- iOS: `app/` (Capacitor 9), `app/release.py` index.html → app/www. GitHub Actions `.github/workflows/ios.yml`.
- Referans çizimler `ref/`.
