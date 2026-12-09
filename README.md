# Takarir — Aplikasi Pertidaksamaan dan Nilai Mutlak

Aplikasi web interaktif untuk **Kasus B: Pertidaksamaan dan Harga Mutlak**. Dibuat dengan JavaScript murni (ES Modules), tanpa pustaka pihak ketiga pada kode inti. Aplikasi tersedia sebagai web/PWA, aplikasi Android (APK), dan aplikasi desktop Windows (EXE).

## Fitur

- Input pertidaksamaan linear `ax + b operator c`.
- Input pertidaksamaan nilai mutlak `|ax + b| operator c`.
- Tanda `<`, `≤`, `>`, dan `≥`.
- Perhitungan memakai **pecahan eksak** berbasis `BigInt`, bukan pembulatan bilangan desimal.
- Langkah penyelesaian linear, termasuk pembalikan tanda ketika `a < 0`.
- Dua kasus nilai mutlak: `ax + b operator c` dan `−(ax + b) operator c`.
- Penggabungan dua kasus menggunakan **irisan** untuk `<`/`≤` dan **gabungan** untuk `>`/`≥`.
- Tiga bentuk hasil: himpunan penyelesaian (HP), grafik fungsi, dan garis bilangan.
- Penanganan kasus khusus: `a = 0`, `c < 0`, `c = 0`, himpunan kosong, seluruh real, dan solusi satu titik.
- Input desimal dengan koma atau titik, serta pecahan seperti `1/2`.
- Validasi input dengan pesan berbahasa Indonesia.
- Tampilan responsif dengan tema arsip editorial gelap terinspirasi estetika *Reverse:1999*.
- Dukungan PWA: dapat dipasang di home screen dan digunakan offline setelah pertama kali dibuka melalui HTTPS.

## Menjalankan aplikasi

### Cara utama

```bash
npm start
```

Lalu buka <http://localhost:4173>.

Versi web tidak memerlukan `npm install`. Jalankan `npm install` terlebih dahulu jika ingin membangun paket APK/EXE atau menjalankan aplikasi desktop melalui Electron.

### Cara alternatif tanpa Node.js

Dari folder proyek, jalankan server statis sederhana:

```bash
python3 -m http.server 4173
```

Lalu buka <http://localhost:4173>.

> Jangan membuka `index.html` langsung melalui `file://`. Browser membatasi pemuatan ES Modules dari protokol file; gunakan server lokal seperti perintah di atas.

### Membuka aplikasi dari HP lewat Wi-Fi

1. Jalankan `npm start` di komputer.
2. Catat alamat `http://192.168.x.x:4173` yang dicetak pada terminal.
3. Hubungkan HP dan komputer ke Wi-Fi yang sama.
4. Buka alamat tersebut di browser HP.

Aplikasi tetap dapat digunakan melalui alamat LAN HTTP. Namun, service worker dan instalasi PWA memerlukan HTTPS atau `localhost`. Untuk fitur offline dan **Add to Home Screen**, gunakan deployment Vercel yang sudah HTTPS.

### Memasang aplikasi di HP

1. Deploy proyek ke Vercel.
2. Buka URL HTTPS menggunakan Chrome atau Safari di HP.
3. Pilih **Tambahkan ke Layar Utama** / **Add to Home Screen**.
4. Setelah pertama kali dibuka, aset aplikasi akan disimpan dan dapat dibuka kembali secara offline.

### Versi desktop Windows (EXE)

Aplikasi desktop memakai Electron dan menjalankan server lokal internal pada `127.0.0.1`, sehingga tidak memerlukan koneksi internet.

```bash
npm install
npm run desktop        # menjalankan versi desktop saat pengembangan
npm run desktop:build  # membangun installer Windows
```

Hasil build berada di:

```text
release/Takarir-Setup-1.0.0-x64.exe
```

Klik dua kali berkas EXE lalu ikuti instalator. Build ini belum ditandatangani secara digital (*unsigned*), sehingga Windows SmartScreen dapat menampilkan peringatan.

### Versi Android (APK)

Proyek Android menggunakan Capacitor. Persiapkan:

- Node.js 22 atau lebih baru;
- JDK 21;
- Android SDK 36 dan Android Studio.

Build APK debug yang dapat dipasang langsung:

```bash
npm install
npm run apk:build
```

Hasil build disalin ke:

```text
release/Takarir-debug.apk
```

Salin APK ke perangkat Android lalu buka berkas tersebut. Izinkan instalasi dari sumber tidak dikenal jika diminta. Untuk membuka proyek di Android Studio atau membuat APK rilis bertanda tangan:

```bash
npm run apk:open
```

Gunakan **Build → Generate Signed Bundle / APK** pada Android Studio untuk membuat versi rilis yang siap didistribusikan.

### Build otomatis melalui GitHub Actions

Workflow `.github/workflows/build-mobile-desktop.yml` menjalankan pengujian lalu membangun APK dan EXE pada setiap pull request yang mengubah kode aplikasi. Setelah workflow selesai, unduh artefak **Takarir-APK** atau **Takarir-EXE** dari halaman **Actions** atau tab **Files changed** pada pull request. Artefak disimpan selama 14 hari.

### Menjalankan pengujian

```bash
npm test
```

Pengujian mencakup pecahan eksak, interval, seluruh kasus uji wajib, kasus khusus, pemeriksaan silang dengan evaluasi langsung, dan pembentukan SVG grafik/garis bilangan.

## Struktur modul

```text
.
├── index.html                 # Kerangka halaman
├── manifest.webmanifest       # Metadata PWA
├── sw.js                      # Cache dan dukungan offline
├── package.json               # Perintah web, test, APK, dan EXE
├── capacitor.config.json      # Konfigurasi aplikasi Android
├── electron-builder.yml       # Konfigurasi installer Windows
├── server.js                  # Server lokal + informasi alamat LAN
├── server/
│   └── app-server.js          # Server statis yang dipakai web dan Electron
├── desktop/
│   └── main.mjs               # Proses utama aplikasi Electron
├── android/                   # Proyek native Android (Capacitor)
├── scripts/
│   ├── generate-icons.mjs     # Generator ikon web, launcher, dan splash
│   ├── build-web.mjs          # Menyalin aset web ke dist/
│   └── build-apk.mjs          # Build APK debug dan menyalinnya ke release/
├── src/
│   ├── main.js                # Inisialisasi dan penghubung event
│   ├── pwa.js                 # Registrasi service worker
│   ├── assets/                # Ikon dan tekstur grain
│   ├── core/                  # Logika matematika murni
│   │   ├── fraction.js        # Aritmetika pecahan eksak BigInt
│   │   ├── parser.js          # Validasi dan parsing input
│   │   ├── operators.js       # Operasi tanda pertidaksamaan
│   │   ├── intervals.js       # Himpunan interval, irisan, gabungan
│   │   ├── linear-inequality.js
│   │   ├── absolute-inequality.js
│   │   └── solver.js          # Titik masuk penyelesaian
│   ├── format/                # Pemformatan notasi matematika
│   │   ├── inequality.js
│   │   └── solution-set.js
│   ├── views/                 # Penyajian hasil
│   │   ├── summary.js         # Kartu HP
│   │   ├── graph.js           # Grafik SVG
│   │   ├── number-line.js     # Garis bilangan SVG
│   │   ├── plot-utils.js      # Skala, domain, dan utilitas plot
│   │   ├── steps.js           # Tampilan langkah dan dua kasus
│   │   └── results.js         # Penggabungan seluruh hasil
│   ├── ui/                    # Interaksi formulir
│   │   ├── form.js
│   │   ├── examples.js
│   │   └── dom.js
│   └── styles/
│       ├── main.css           # Tampilan dasar aplikasi
│       ├── pixel.css          # Tema pixel alternatif
│       └── reverse-1999.css   # Tema arsip editorial aktif
└── tests/                     # Pengujian otomatis Node.js
```

## Konsep matematika

### Pertidaksamaan linear

Untuk `ax + b operator c` dengan `a ≠ 0`:

1. Pindahkan `b`: `ax operator c − b`.
2. Bagi kedua ruas dengan `a`.
3. Jika `a < 0`, balik tanda pertidaksamaan.
4. Tentukan batas kiri/kanan serta bulatan penuh/kosong.

Jika `a = 0`, periksa pernyataan konstanta `b operator c`. Jika benar, HP adalah `ℝ`; jika salah, HP adalah `∅`.

### Pertidaksamaan nilai mutlak

Untuk `|ax + b| operator c`, selesaikan:

- Kasus 1: `ax + b operator c`.
- Kasus 2: `−(ax + b) operator c`.

Gunakan **irisan** HP1 dan HP2 untuk `<` dan `≤`, serta **gabungan** HP1 dan HP2 untuk `>` dan `≥`. Cara ini juga otomatis menangani `c < 0`, `c = 0`, dan `a = 0`. Pada tampilan aplikasi, gabungan interval ditulis dengan kata **“atau”** agar tetap terbaca di semua font ponsel.

## Deploy ke Vercel

Konfigurasi `vercel.json` sudah disertakan. Vercel akan menyalin `index.html` dan folder `src/` ke direktori output `public/` selama proses build.

Langkah deploy:

1. Impor repository ini ke Vercel.
2. Gunakan branch `main` sebagai production branch.
3. Biarkan pengaturan build memakai konfigurasi dari `vercel.json`.
4. Klik **Deploy**.

Tidak perlu menjalankan server Node.js di Vercel karena aplikasi berupa situs statis. `server.js` hanya digunakan untuk menjalankan aplikasi secara lokal.

## Panduan lengkap

Lihat [MANUAL.md](./MANUAL.md) untuk petunjuk penggunaan, pemetaan fitur, kasus uji manual, dan pernyataan penggunaan AI.
