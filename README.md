# ENS101 — Roket Simülasyon Oyunu Proje Yol Haritası

MATLAB / GNU Octave ile geliştirilecek **ENS101 Final Projesi (Rocket Simulation Game)** için faz bazlı mühendislik yol haritası, modüler klasör mimarisi, fizik doğrulama rehberi ve interaktif görev takip sitesi.

- **Canlı Yol Haritası Sitesi:** https://hunte-av.github.io/ens101-rocket-roadmap/
- **Detaylı Markdown Yol Haritası:** [`ROADMAP.md`](ROADMAP.md)
- **Teslim Tarihi:** 8 Ocak 2027, 17:00

## İçerik

- `index.html`, `styles.css`, `app.js` — Derleme gerektirmeyen, baskıya uygun ve tarayıcı içi (`localStorage`) görev takipli statik yol haritası sitesi.
- `ROADMAP.md` — Tüm 7 fazın (Faz 0 – Faz 6) detaylı teknik açıklamaları, fizik denklemleri ve teslimat kontrol listesi.

## Yerel Önizleme

Herhangi bir bağımlılık gerekmez; `index.html` dosyasını doğrudan tarayıcıda açabilir veya yerel bir sunucu başlatabilirsiniz:

```bash
python3 -m http.server 8000
```
