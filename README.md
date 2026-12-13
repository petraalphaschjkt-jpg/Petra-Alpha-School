# Website Petra Alpha School (petraalpha.sch.id)

Sumber website statis yang di-deploy ke Cloudflare Worker `petraalpha-website` (akun petraalpha.sch.jkt@gmail.com).

- `public/` = isi website persis seperti yang tayang.
- `wrangler.jsonc` = konfigurasi deploy (static assets saja).
- Artikel bawaan ada di `public/assets/app.js` (`ARTIKEL_BAWAAN`), halaman statisnya di `public/artikel/<slug>.html` dan `public/id/artikel/<slug>.html`, plus `sitemap.xml`.
- Artikel mingguan otomatis (stok terjadwal) terbit dari Google Sheet "Artikel Website Petra" setiap Senin 07.00 WIB.
- `tools/` = skrip bantu Claude (data artikel baru, server lokal untuk prerender).

Snapshot awal diambil dari situs live 14 Des 2026, ditambah 2 artikel berita (Natal 2026, Pendaftaran 2027/2028).
