# Portofolio — Pandu Anugrah

Website portofolio pribadi berbasis HTML, CSS, dan JavaScript murni (tanpa framework/build tool).
Konten disusun dari CV & profil LinkedIn.

## Struktur

```
portofolio-pandu/
├── index.html      # seluruh markup halaman
├── css/style.css   # styling + tema terang/gelap + responsive
├── js/main.js      # interaksi: tema, menu, reveal, typing, form
└── README.md
```

## Cara menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
npx serve .
# atau
python -m http.server 8000
```

## Fitur

- Hero dengan efek mengetik & kartu kode
- Tema gelap/terang (tersimpan di `localStorage`, mengikuti preferensi sistem saat pertama kali)
- Navigasi sticky + progress bar scroll + highlight section aktif
- Animasi reveal saat scroll, animasi angka statistik & skill bar
- Timeline pengalaman kerja, grid proyek, kartu publikasi IEEE, daftar sertifikasi
- Form kontak yang membuka aplikasi email (`mailto:`)
- Responsif penuh + menghormati `prefers-reduced-motion`

## Yang perlu Anda sesuaikan

Beberapa bagian diisi berdasarkan asumsi wajar — silakan periksa dan ubah:

1. **Link GitHub** (`index.html`, bagian `.hero__socials`) — saat ini diarahkan ke
   `github.com/panduzetiaa` berdasarkan konfigurasi git lokal. Ganti bila berbeda.
2. **Persentase skill** (`index.html`, bagian `.skills__top`) — angka 90/85/75/70 adalah perkiraan.
3. **Daftar teknologi** pada kartu keahlian — sesuaikan dengan stack yang benar-benar Anda kuasai.
4. **Proyek PinjamYuk** — deskripsi disusun dari nama repo; tambahkan detail & link demo/repo.
5. **Sibamboo** — periode kerja saya tulis `2026 – Sekarang` dan jabatan `Plugin Developer`.
   Sesuaikan tanggal mulai, nama jabatan resmi, dan lokasi (saat ini hanya "Indonesia") di
   bagian `#experience`. Deskripsi plugin juga masih umum — tambahkan nama produk/fitur
   spesifik bila boleh dipublikasikan.
6. **Detail paper IEEE** — judul, penulis, venue, dan tahun sudah sesuai IEEE Xplore.
   Ringkasan isi penelitian saya susun dari judulnya saja, jadi tolong periksa agar tidak
   ada klaim yang keliru terhadap abstrak asli.
7. **Foto profil** — belum ada. Untuk menambahkan, letakkan file di `assets/foto.jpg` lalu ganti
   `.code-card` di hero dengan `<img>`.
8. **Tombol "Download CV"** — belum ditambahkan. Simpan CV sebagai `assets/CV-Pandu-Anugrah.pdf`
   lalu tambahkan `<a href="assets/CV-Pandu-Anugrah.pdf" download class="btn btn--ghost">Download CV</a>`
   di `.hero__cta`.

## Deploy

Situs ini statis murni, semua path bersifat relatif, jadi aman di-host di root domain
maupun di sub-path (`username.github.io/nama-repo/`).

### GitHub Pages

Folder ini sudah menjadi repo git tersendiri dengan branch `main`. Yang tersisa:

```bash
# 1. Buat repo kosong di github.com (tanpa README/gitignore), lalu:
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

Setelah itu buka **Settings → Pages** di repo tersebut, pilih
*Source: Deploy from a branch* → branch `main` → folder `/ (root)` → **Save**.
Situs terbit di `https://<username>.github.io/<nama-repo>/` dalam 1–2 menit.

Catatan: repo harus **public** bila akun Anda bukan GitHub Pro — Pages untuk repo
privat hanya tersedia di paket berbayar.

### Netlify / Vercel

Drag & drop folder ini ke dashboard Netlify, atau import repo-nya di Vercel
(framework preset: *Other*, tanpa build command, output directory `.`).

File `.nojekyll` disertakan agar GitHub Pages tidak memproses situs lewat Jekyll.
