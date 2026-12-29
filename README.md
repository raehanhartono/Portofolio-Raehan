# Portofolio Teknik Industri — Mohamad Raehan Vigo Hartono

Website portofolio modern yang disesuaikan dengan pengalaman **S1 Teknik Industri (Universitas Mercu Buana)**, magang **Finished Goods Warehouse di PT Indah Kiat Pulp & Paper Tbk**, pencapaian **PKM Kewirausahaan**, serta pengalaman organisasi & kepanitiaan (**HMTI, KPU, HARIN 2025, INDEV 2025, Mubes, PPDK**).

## Fitur Utama (Sesuai Video Referensi)
- **Floating Pill Navbar** dengan toggle **Light / Dark Mode** animasi *circular reveal* (`View Transitions API`).
- **Hero Section** dengan tipografi *outlined marquee* dan stage portrait.
- **Work Gallery** dengan *3D fanned card carousel*, modal detail proyek, dan halaman arsip lengkap (`work.html` / `/work`).
- **What I Can Do**: grid interaktif 16 tool Teknik Industri & Warehouse (`SAP`, `Spectralink`, `MLS`, `Minitab`, `SPSS`, `POM-QM`, `AutoCAD`, `Visio`, `Excel`, dll.) serta 2 kartu kapabilitas bernomor (`01` & `02`).
- **About Me**: animasi *typewriter*, ringkasan IPK `3.59/4.00`, bento status `Currently`, dan kartu `Trait` interaktif yang bisa diklik.
- **Awards & Experience**: galeri pencapaian, daftar sertifikat, serta *alternating slideshow* pengalaman kerja & organisasi.
- **Floating Appreciation Counter (`☕`)** & **Floating `Send Me a Message` Drawer** yang terhubung ke **Google Apps Script + Google Sheets + Email** serta **Google Drive**.

---

## Struktur Proyek
```text
c:\Portofolio Raehan\
├── index.html          # Halaman utama portofolio
├── work.html           # Halaman arsip proyek (/work)
├── vercel.json         # Konfigurasi clean URLs & header keamanan Vercel
├── css/
│   └── styles.css      # Design system Light/Dark mode & animasi
├── js/
│   ├── config.js       # Pusat konfigurasi link GDrive, Apps Script, & konten CV
│   ├── api.js          # Integrasi Google Drive & Google Apps Script API
│   └── app.js          # Render UI & interaksi frontend
├── assets/             # (Opsional) Taruh portrait.png lokal jika tidak pakai GDrive
└── backend/
    └── Code.gs         # Kode backend Google Apps Script (Web App API)
```

---

## Cara Setup Backend Google Apps Script (2 Menit)
1. Buka [Google Apps Script](https://script.google.com/) dan klik **New project**.
2. Hapus isi `Code.gs` bawaan, lalu salin seluruh isi file `backend/Code.gs` ke dalamnya.
3. Tekan `Ctrl + S` untuk menyimpan project (misalnya beri nama `Raehan Portfolio API`).
4. Klik **Deploy** → **New deployment**.
5. Pilih ikon gerigi (**Select type**) → **Web app**.
6. Atur konfigurasi berikut:
   - **Execute as**: `Me (raehanhartono@gmail.com)`
   - **Who has access**: `Anyone`
7. Klik **Deploy** → **Authorize access** → pilih akun Google Anda (*jika muncul peringatan "Google hasn't verified this app", klik Advanced → Go to ... (unsafe) → Allow*).
8. Salin **Web App URL** (yang berakhiran `/exec`), lalu tempel ke `APPS_SCRIPT_URL` di file `js/config.js`:
   ```js
   APPS_SCRIPT_URL: "https://script.google.com/macros/s/PASTE_ID_ANDA/exec",
   ```

> **Catatan:** Saat pertama kali ada pesan masuk atau klik counter, Google Apps Script otomatis membuat spreadsheet bernama **"Raehan Portfolio Database"** di Google Drive Anda untuk menyimpan tab `Messages` dan `Stats`, sekaligus mengirim notifikasi email ke `raehanhartono@gmail.com`.

---

## Cara Memasang Link Google Drive (CV, Foto, Sertifikat)
1. Upload CV PDF, foto portrait (disarankan PNG transparan / studio), dan sertifikat Anda ke Google Drive.
2. Klik kanan file → **Bagikan (Share)** → ubah akses menjadi **Siapa saja yang memiliki link (Anyone with the link) — Viewer**.
3. Salin link Google Drive tersebut dan tempel ke objek `GDRIVE_LINKS` di `js/config.js` (misalnya `resumePdf`, `portraitHero`, `certPkm`, `certInternship`, dll.).
   - Anda cukup menempel link share apa adanya (`https://drive.google.com/file/d/.../view`), karena `js/api.js` otomatis mengonversinya untuk preview gambar maupun unduhan.

---

## Cara Deploy Manual ke GitHub + Vercel
1. Buat repository baru di GitHub (misalnya `raehan-portfolio`).
2. Upload/push seluruh isi folder `c:\Portofolio Raehan` ke repository GitHub tersebut.
3. Buka [Vercel Dashboard](https://vercel.com/new) → **Add New Project** → pilih repository GitHub Anda.
4. Framework Preset biarkan **Other** (karena statis tanpa build command), lalu klik **Deploy**.
5. Setelah selesai, halaman utama dan `/work` akan langsung aktif dengan URL Vercel Anda!
