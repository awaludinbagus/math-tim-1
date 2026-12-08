# Takarir — Aplikasi Pertidaksamaan dan Nilai Mutlak

Aplikasi web interaktif untuk **Kasus B: Pertidaksamaan dan Harga Mutlak**. Dibuat dengan JavaScript murni (ES Modules), tanpa pustaka pihak ketiga, sehingga dapat dijalankan secara offline setelah Node.js tersedia.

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
- Tampilan pixel-art responsif dengan font monospace, garis tegas, dan bayangan offset.

## Menjalankan aplikasi

### Cara utama

```bash
npm start
```

Lalu buka <http://localhost:4173>.

Tidak perlu menjalankan `npm install` karena aplikasi tidak memiliki dependensi.

### Cara alternatif tanpa Node.js

Dari folder proyek, jalankan server statis sederhana:

```bash
python3 -m http.server 4173
```

Lalu buka <http://localhost:4173>.

> Jangan membuka `index.html` langsung melalui `file://`. Browser membatasi pemuatan ES Modules dari protokol file; gunakan server lokal seperti perintah di atas.

### Menjalankan pengujian

```bash
npm test
```

Pengujian mencakup pecahan eksak, interval, seluruh kasus uji wajib, kasus khusus, pemeriksaan silang dengan evaluasi langsung, dan pembentukan SVG grafik/garis bilangan.

## Struktur modul

```text
.
├── index.html                 # Kerangka halaman
├── package.json               # Perintah start dan test
├── server.js                  # Server statis lokal tanpa dependensi
├── src/
│   ├── main.js                # Inisialisasi dan penghubung event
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
│       └── pixel.css          # Lapisan tema pixel-art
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

Gunakan **irisan** HP₁ ∩ HP₂ untuk `<` dan `≤`, serta **gabungan** HP₁ ∪ HP₂ untuk `>` dan `≥`. Cara ini juga otomatis menangani `c < 0`, `c = 0`, dan `a = 0`.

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
