# Adam Idham · os3ng

Portfolio Astro statik dengan adaptasi ringan daripada susun atur ChipLayout Yukina.
Kredit dan lesen upstream ada dalam LICENSE-YUKINA.
Rujukan: https://github.com/WhitePaper233/yukina

## Preview dan edit

- Preview terus: buka `dist/index.html` dalam browser.
- Ubah kandungan: edit halaman di `src/pages/`.
- Ubah tema: edit `public/style.css`.
- Untuk dev server, guna Node.js 22 atau lebih baharu, jalankan `npm ci`, kemudian `npm run dev`.
- Selepas edit, guna `npm run build` untuk jana semula kandungan `dist/`.

## Host di GitHub Pages

1. Buat atau buka repo public untuk portfolio.
2. Upload **isi folder `dist/`** terus ke root repo. Sertakan `.nojekyll`.
3. Dalam **Settings → Pages**, pilih **Deploy from a branch → main → /(root)**.
4. Gunakan URL yang dipaparkan di **Settings → Pages**. Untuk repo `portfolio` di akaun `os3ng`, URL default ialah `https://os3ng.github.io/portfolio/`.

## Sambung domain sendiri

1. Verify domain melalui **GitHub account Settings → Pages → Add a domain**. Masukkan rekod TXT yang diberikan oleh GitHub dalam dashboard DNS.
2. Dalam **repo Settings → Pages → Custom domain**, masukkan domain sebenar tanpa `https://` dan simpan.
3. Tambah rekod DNS sesuai dengan alamat yang kau pilih.

| Alamat | Jenis | Host | Nilai |
| --- | --- | --- | --- |
| Domain utama | A | @ | 185.199.108.153 |
| Domain utama | A | @ | 185.199.109.153 |
| Domain utama | A | @ | 185.199.110.153 |
| Domain utama | A | @ | 185.199.111.153 |
| www bersama domain utama | CNAME | www | os3ng.github.io |
| Subdomain portfolio sahaja | CNAME | portfolio | os3ng.github.io |

Untuk domain utama bersama www, guna keempat-empat rekod A dan CNAME www.
Untuk subdomain seperti `portfolio.example.com`, guna satu CNAME sahaja.
Bila DNS check lulus dan sijil tersedia, aktifkan **Enforce HTTPS**.

Rujukan: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
