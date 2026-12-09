# Manual Aplikasi Takarir

**Matematika Dasar (RL118)**  
Kasus B: Pertidaksamaan dan Harga Mutlak  
Tanggal: 09 December 2026


## 1. Ringkasan aplikasi

Takarir adalah aplikasi web interaktif untuk menyelesaikan pertidaksamaan linear dan pertidaksamaan nilai mutlak. Aplikasi menampilkan himpunan penyelesaian (HP), grafik fungsi, garis bilangan, dan langkah penyelesaian dalam satu halaman.

Aplikasi dibuat dengan JavaScript murni dan ES Modules. Perhitungan menggunakan pecahan eksak berbasis BigInt sehingga hasil tidak bergantung pada pembulatan bilangan desimal.


## 2. Tujuan dan ruang lingkup

Tujuan aplikasi adalah membantu pengguna memahami konsep pertidaksamaan linear dan nilai mutlak melalui penyelesaian yang interaktif dan dapat dijelaskan langkah demi langkah.

Ruang lingkup mengikuti Kasus B: input ax + b operator c, input |ax + b| operator c, tanda <, ≤, >, ≥, dua kasus nilai mutlak, tiga bentuk hasil, serta penanganan himpunan kosong dan seluruh bilangan real.


## 3. Kebutuhan sistem

Node.js versi 22 atau lebih baru untuk server lokal serta build APK/EXE.

Browser modern yang mendukung ES Modules, SVG, dan CSS Grid.

Build APK memerlukan JDK 21, Android SDK 36, dan Android Studio.

Build EXE menggunakan Electron dan electron-builder; tidak memerlukan koneksi internet saat aplikasi dijalankan.

Untuk fitur PWA dan offline penuh, gunakan HTTPS atau localhost.


## 4. Instalasi dan menjalankan

Buka terminal pada folder proyek, lalu jalankan perintah npm start. Aplikasi dapat dibuka di http://localhost:4173.

Alternatif tanpa Node.js: jalankan python3 -m http.server 4173, lalu buka alamat yang sama.

Jangan membuka index.html langsung melalui file:// karena browser membatasi pemuatan ES Modules.

Untuk membuka dari HP, hubungkan HP dan komputer ke Wi-Fi yang sama, lalu buka alamat LAN yang dicetak oleh server, misalnya http://192.168.1.10:4173.

Untuk memasang di home screen dan membuka offline, deploy ke Vercel, buka URL HTTPS, lalu pilih Add to Home Screen.

Build APK: jalankan npm install lalu npm run apk:build. Hasilnya adalah release/Takarir-debug.apk yang dapat dipasang langsung di Android.

Build EXE: jalankan npm install lalu npm run desktop:build. Hasilnya adalah release/Takarir-Setup-1.0.0-x64.exe untuk Windows.


## 5. Panduan penggunaan

Pilih jenis pertidaksamaan: Linear atau Nilai mutlak.

Isi koefisien a, konstanta b, nilai c, dan tanda pertidaksamaan.

Klik Selesaikan. Aplikasi akan memvalidasi input dan menghitung ulang hasil.

Baca kartu Himpunan penyelesaian, Grafik fungsi, Garis bilangan, dan Langkah penyelesaian.

Gunakan Contoh cepat untuk mencoba kasus dari materi tanpa mengetik ulang.

Klik Atur ulang untuk mengosongkan formulir.

Input menerima bilangan bulat, desimal titik, desimal koma, dan pecahan seperti 1/2.


## 6. Daftar fitur

Input linear ax + b operator c.

Input nilai mutlak |ax + b| operator c.

Tanda <, ≤, >, dan ≥.

Perhitungan pecahan eksak dengan BigInt.

Langkah linear, termasuk pembalikan tanda ketika a < 0.

Dua kasus nilai mutlak serta irisan/gabungan hasil.

HP, grafik fungsi, dan garis bilangan.

Penanganan a = 0, c < 0, c = 0, himpunan kosong, seluruh real, dan solusi satu titik.

Validasi input dengan pesan berbahasa Indonesia.

Tampilan responsif, PWA, dan dukungan offline setelah pertama kali dibuka melalui HTTPS.


## 7. Konsep dan rumus

Linear: ax + b operator c → ax operator c − b → x operator (c − b)/a. Jika a < 0, tanda pertidaksamaan dibalik.

Nilai mutlak: |ax + b| operator c diubah menjadi Kasus 1 (ax + b operator c) dan Kasus 2 (−(ax + b) operator c).

Untuk < atau ≤, HP adalah irisan HP1 dan HP2. Untuk > atau ≥, HP adalah gabungan HP1 dan HP2.

Aplikasi menuliskan gabungan interval dengan kata “atau” agar simbol matematika tidak hilang pada font ponsel tertentu.


## 8. Arsitektur modul

core/: Fraction, parser, operator, interval, solver linear, dan solver nilai mutlak.

format/: Pemformatan ekspresi matematika dan notasi HP.

views/: Ringkasan HP, grafik SVG, garis bilangan, utilitas plot, dan langkah.

ui/: Formulir, contoh cepat, validasi, dan utilitas DOM.

styles/: Tema dasar dan tema arsip editorial Reverse:1999-inspired.

pwa.js dan sw.js: Registrasi service worker, manifest, ikon, dan cache offline.

desktop/ dan server/: Proses Electron serta server lokal internal untuk aplikasi Windows.

android/ dan capacitor.config.json: Proyek native Android yang memuat aset web.


## 9. Alur perhitungan

Formulir mengirim mode, a, b, c, dan operator kepada solver.

Parser memvalidasi input dan mengubah bilangan desimal/pecahan menjadi Fraction.

Solver linear menentukan batas dan interval. Solver nilai mutlak menyelesaikan dua kasus lalu menggabungkannya.

Formatter menghasilkan notasi HP. View membuat SVG grafik dan garis bilangan.

Hasil ditampilkan kembali kepada pengguna tanpa memuat ulang halaman.


## 10. Kasus uji

| No | Input | Hasil manual | Hasil aplikasi | Status |
|---:|---|---|---|---|
| 1 | 3x − 2 ≥ 4 | 3x ≥ 6, x ≥ 2 | [2, ∞) | Lulus |
| 2 | −2x + 4 > 0 | −2x > −4, tanda dibalik, x < 2 | (−∞, 2) | Lulus |
| 3 | \|x − 2\| < 3 | −3 < x − 2 < 3 | (-1, 5) | Lulus |
| 4 | \|2x + 1\| ≥ 5 | 2x + 1 ≤ −5 atau 2x + 1 ≥ 5 | (−∞, -3] atau [2, ∞) | Lulus |
| 5 | \|x + 1\| < −2 | Nilai mutlak tidak mungkin negatif | ∅ | Lulus |
| 6 | \|x + 1\| ≥ −2 | Nilai mutlak selalu ≥ 0 | ℝ | Lulus |
| 7 | \|x + 1\| ≤ 0 | x + 1 = 0 | {-1} | Lulus |
| 8 | \|x + 1\| > 0 | Semua x kecuali −1 | (−∞, -1) atau (-1, ∞) | Lulus |
| 9 | 0x + 2 < 1 | 2 < 1 salah | ∅ | Lulus |
| 10 | 0x + 2 ≥ 2 | 2 ≥ 2 benar | ℝ | Lulus |

## 11. Hasil pengujian otomatis

Perintah npm test menjalankan 40 pengujian.

Pengujian mencakup pecahan eksak, parser, interval, seluruh kasus uji wajib, kasus khusus, pembentukan SVG, PWA, dan tema.

Pengujian silang membandingkan hasil himpunan penyelesaian dengan evaluasi langsung untuk berbagai kombinasi a, b, c, operator, dan nilai x.


## 12. Batasan

Input dibatasi pada tiga koefisien sesuai Kasus B; aplikasi tidak menerima ekspresi bebas seperti x² atau 2x + 3x.

Grafik adalah visualisasi numerik, sedangkan notasi HP tetap dihitung secara eksak.

Domain grafik ditentukan otomatis di sekitar titik penting dan batas penyelesaian.

Service worker tidak aktif pada alamat LAN HTTP biasa; gunakan HTTPS atau localhost.

APK yang dibangun oleh skrip adalah versi debug; distribusi publik memerlukan APK rilis bertanda tangan.

EXE belum ditandatangani secara digital, sehingga Windows SmartScreen dapat menampilkan peringatan.


## 13. Statemen penggunaan AI

Aplikasi ini dikembangkan dengan bantuan Arena.ai Agent Mode untuk membaca dan merangkum ketentuan Kasus B, merancang arsitektur modul, menulis kode perhitungan dan antarmuka, menyusun pengujian, serta membantu dokumentasi.

Seluruh anggota kelompok tetap bertanggung jawab untuk memahami konsep matematika, memeriksa kebenaran perhitungan, menjelaskan alur aplikasi, dan memastikan aplikasi berjalan dengan baik.


## 14. Lampiran

Referensi: 1795581364_QUIZ 3 Matdas 2026 (1).pdf, halaman 3, Kasus B.

Dokumen terkait: README.md, MANUAL.md, Slide_Presentasi_Takarir.pptx, dan Manual_Aplikasi_Takarir.docx.

Anggota 1: [isi nama] — peran: [isi peran].

Anggota 2: [isi nama] — peran: [isi peran].

Anggota 3: [isi nama] — peran: [isi peran].
