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

Situs ini statis, jadi bisa langsung di-host di:

- **GitHub Pages** — push ke repo, aktifkan Pages dari branch `main`
- **Netlify / Vercel** — drag & drop folder ini
