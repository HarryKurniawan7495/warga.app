# Warga App REST API

Backend REST API untuk Warga App menggunakan Node.js, Express, dan MySQL.

## Setup pertama kali

1. Pastikan MySQL berjalan.
2. Import `warga_app_complete.sql` ke MySQL.
3. Salin `.env.example` ke `.env` dan sesuaikan nilai database.
4. Install dependensi:
   ```bash
   cd "c:\Users\adaap\Desktop\Warga App\backend"
   npm install
   ```
5. Jalankan server:
   ```bash
   npm run dev
   ```
6. Akses API di `http://localhost:3000/api`

## Endpoint dasar

- `GET /api/:resource`
- `GET /api/:resource/:id`
- `POST /api/:resource`
- `PUT /api/:resource/:id`
- `DELETE /api/:resource/:id`

Resource yang didukung: `users`, `warga`, `keluarga`, `pengumuman`, `iuran`, `pembayaran_iuran`, `fasilitas`, `pengaduan`, `yatim`, `kontrakan`, `umkm`, `buku_tamu`, `events`

## Menghubungkan frontend

Pada `script.js`, sudah di-set `this.apiUrl = 'http://localhost:3000/api';`.

- Untuk development lokal: jalankan frontend melalui browser dari file `index.html` atau web server statis.
- Untuk online deployment pada domain yang sama dengan backend, ubah `this.apiUrl` menjadi `'/api'` atau gunakan relative path.
- Jika frontend berada di domain berbeda, ubah `this.apiUrl` menjadi URL publik backend, misalnya `https://api-nama-kamu.example.com/api`.

## Deploy online

1. Siapkan host Node.js (mis. Render, Railway, Fly.io, DigitalOcean App Platform, atau VPS).
2. Pastikan MySQL tersedia di cloud atau host terpisah.
3. Set environment variables di host:
   - `DB_HOST`
   - `DB_PORT`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
   - `PORT`
4. Deploy repository `backend` dan jalankan `npm install`.
5. Pastikan frontend `index.html` dan `script.js` terhubung ke URL backend yang benar.
6. Jika frontend dihosting di tempat lain, aktifkan CORS pada backend (`cors()` sudah aktif di `src/app.js`).
