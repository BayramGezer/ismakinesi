# Kaynak (derleme) — v0.26

index.html tek dosya; bu klasör onu üreten yamaları içerir.

## Derleme
```
cp kaynak/v015b.html index.html
for f in p16 p17 p18 p19 p20 p21 p22 p23 p24 p25 p26 p27 p28 p29 p30 p31 p32 p33 p34 p35 p36 p37 p38 p39 p40 p41 p42 p43 p44; do python3 kaynak/parts/$f.py; done; node kaynak/parts/i18n.js index.html kaynak/parts/i18n.json  # dil katmanı (acorn gerekir; ACORN_DIR)
```
Yamalar `/home/claude/ekskavator/index.html` ve `/home/claude/ekskavator/parts/` yollarını kullanır; başka yerde derlerken yolları düzelt.
Her yama `rep(a,b,cnt)` ile tam metin değiştirir ve eşleşme sayısını doğrular.

Sözdizimi: en uzun `<script>` bloğunu çıkar, `node --check` ile denetle.

## Test
`test/hook.sh` index.html'den `__*` kancalı test.html üretir; `test/*.py` Playwright + swiftshader ile çalışır
(hole.py: gömülen kova deliği, v16sv.py: kayıt/devam, dig3.py: kinematik kazı yükü, bk24.py: kova görüntüleri, rng.py: kova-arm çarpışma aralığı).

## v0.25 fizik doğrulama
`test/fiz.py`: görev tanımındaki 9 testi ve adım süresini ölçer (kütle defteri dahil). Sonuçlar `/tmp/fiz.json`.
`test/jump2.py`: kepçe-zemin teması / zıplama testi (6 senaryo: makine kalkma açısı, adım başı sıçrama, salınım, kuvvet sıçraması, tahliye oranı).
`test/kova.py`: 6 noktada operatör sırası (bom indir → arm+kepçe → kepçe kapat → bom kaldır → dön → boşalt), her adımda kova yükü.

## App Store (iOS) paketi — `app/`
- `app/app.json`: uygulama adı, paket kimliği, sürüm. İsim değişince burası + `capacitor.config.json` + `ios/App/App/Info.plist` (CFBundleDisplayName).
- `app/release.py`: `index.html` → `app/www/` (three.js ve yazı tipleri gömülü, yorumlar silinir, prototip etiketi/QR kalkar, yasaklı marka kelimesi denetimi).
- `.github/workflows/ios.yml`: GitHub'ın Mac makinesinde derler. Elle çalıştırıp "upload" işaretlenirse App Store Connect'e yükler (TestFlight).
  Gerekli gizli değişkenler (Settings → Secrets → Actions): `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (.p8 dosyasının içeriği), `APPLE_TEAM_ID`.
- `privacy.html`: gizlilik politikası (App Store'da istenen adres).

## Dil (v0.34)
- `kaynak/parts/i18n.json`: Türkçe metin → [İngilizce, Almanca, İspanyolca]. Derlemenin son adımı `i18n.js` JS metin sabitlerini `__L18(n)` çağrısına çevirir, HTML metinleri açılışta çevrilir. Dil: ana menüde / Ayarlar'da; `localStorage ism_lang`, yoksa cihaz dili, yoksa İngilizce.
- Yeni arayüz metni eklenince `i18n.js`'nin yazdığı aday listesine bak, sözlüğe ekle.
- Sesler `snd/` (ekskavatör ve dozer motoru döngü, patlatma). Bayram'ın yüklediği kayıtlar.
