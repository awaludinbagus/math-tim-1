# Takarir — Slide Presentasi

**Matematika Dasar (RL118)**  
Kasus B: Pertidaksamaan dan Harga Mutlak


---

## Slide 1: Takarir

*MATEMATIKA DASAR · RL118*

Aplikasi Penyelesaian Pertidaksamaan Linear dan Nilai Mutlak

- Kasus B: Pertidaksamaan dan Harga Mutlak
- Slide Presentasi · 09 December 2026
- Kelompok: [isi nama kelompok]

---

## Slide 2: Mengapa aplikasi ini dibuat?

*01 · LATAR BELAKANG*


### Permasalahan

- Pertidaksamaan nilai mutlak sering terlihat rumit karena memiliki dua kasus.
- Peserta sulit menghubungkan hasil aljabar dengan grafik dan garis bilangan.
- Diperlukan media latihan yang interaktif, bukan hanya contoh jawaban tetap.

### Tujuan aplikasi

- Menyelesaikan pertidaksamaan linear dan nilai mutlak secara konsisten.
- Menampilkan langkah, HP, grafik, dan garis bilangan dalam satu tampilan.
- Membantu pengguna memahami alasan di balik setiap langkah perhitungan.

> Catatan presenter: Aplikasi mengikuti ruang lingkup Kasus B pada PDF Quiz 3 Matdas 2026.


---

## Slide 3: Fitur wajib Kasus B

*02 · RUANG LINGKUP*

- Input linear ax + b dengan tanda <, ≤, >, atau ≥.
- Input nilai mutlak |ax + b| dengan tanda <, ≤, >, atau ≥.
- Langkah penyelesaian, termasuk dua kasus untuk nilai mutlak.
- Hasil dalam tiga bentuk: HP, grafik fungsi, dan garis bilangan.
- Penanganan kasus khusus: himpunan kosong dan seluruh bilangan real.
- Input dapat diubah dan hasil dihitung ulang secara konsisten.

> Catatan presenter: Seluruh fitur wajib telah diimplementasikan dan diuji.


---

## Slide 4: Pertidaksamaan linear

*03 · KONSEP LINEAR*


### Alur perhitungan

- Mulai dari ax + b operator c.
- Pindahkan suku tetap: ax operator c − b.
- Bagi kedua ruas dengan a.
- Jika a < 0, balik tanda pertidaksamaan.
- Tentukan batas interval dan bulatan penuh/kosong.

### Contoh: −2x + 4 > 0

- −2x > −4.
- Bagi dengan −2, tanda berbalik.
- x < 2.
- HP = (−∞, 2).
- Garis bilangan menggunakan bulatan kosong di x = 2.

> Catatan presenter: Pembalikan tanda adalah bagian penting yang ditampilkan aplikasi.


---

## Slide 5: Dua kasus nilai mutlak

*04 · KONSEP NILAI MUTLAK*


### Aturan umum

- |ax + b| operator c diubah menjadi dua pertidaksamaan.
- Kasus 1: ax + b operator c.
- Kasus 2: −(ax + b) operator c.
- Untuk < atau ≤: gabungkan dengan irisan.
- Untuk > atau ≥: gabungkan dengan gabungan.

### Contoh: |2x + 1| ≥ 5

- Kasus 1: 2x + 1 ≥ 5 → x ≥ 2.
- Kasus 2: −2x − 1 ≥ 5 → x ≤ −3.
- HP1 = [2, ∞).
- HP2 = (−∞, −3].
- HP = (−∞, −3] atau [2, ∞).

> Catatan presenter: Aplikasi menulis kata “atau” agar tetap aman di font ponsel.


---

## Slide 6: Modul JavaScript yang rapi

*05 · ARSITEKTUR*


### Logika matematika

- core/fraction.js — pecahan eksak BigInt.
- core/parser.js — validasi dan parsing input.
- core/intervals.js — interval, irisan, gabungan.
- core/linear-inequality.js — penyelesaian linear.
- core/absolute-inequality.js — dua kasus nilai mutlak.

### Antarmuka dan penyajian

- format/ — notasi ekspresi dan HP.
- views/ — grafik, garis bilangan, dan langkah.
- ui/ — formulir, contoh cepat, dan validasi.
- styles/ — tema dasar dan tema arsip editorial.
- pwa.js + sw.js — instalasi dan dukungan offline.
- desktop/ + android/ — aplikasi EXE dan APK.

> Catatan presenter: JavaScript murni tanpa pustaka pihak ketiga untuk perhitungan inti.


---

## Slide 7: Dari input menjadi penyelesaian

*06 · CARA KERJA*

- Pengguna memilih mode Linear atau Nilai mutlak.
- Pengguna mengisi a, b, c, dan tanda pertidaksamaan.
- Parser memvalidasi input serta mengubahnya menjadi pecahan eksak.
- Solver menentukan interval penyelesaian dan langkah perhitungan.
- View menampilkan HP, grafik, garis bilangan, dan langkah.
- Service worker menyimpan aset aplikasi untuk penggunaan offline.

> Catatan presenter: Tidak ada evaluasi kode dari input pengguna; semua diolah sebagai data matematika.


---

## Slide 8: Satu halaman, seluruh hasil

*07 · TAMPILAN APLIKASI*

Mockup: panel input di kiri, kartu HP dan grafik di kanan, serta penjelasan fitur.


> Catatan presenter: Tema gelap editorial dengan aksen emas, responsif untuk desktop dan HP.


---

## Slide 9: Kondisi yang harus ditangani

*08 · KASUS KHUSUS*

| Kondisi | Penanganan | Contoh hasil |
|---|---|---|
| a = 0 | Periksa pernyataan konstanta | ℝ atau ∅ |
| c < 0 | Nilai mutlak selalu ≥ 0 | < menghasilkan ∅; ≥ menghasilkan ℝ |
| c = 0 | Periksa titik atau seluruh real | {−1}, ℝ, atau ℝ kecuali −1 |
| a < 0 | Balik tanda saat membagi | −2x + 4 > 0 → x < 2 |

> Catatan presenter: Kasus khusus diuji secara otomatis, bukan hanya contoh utama.


---

## Slide 10: Perbandingan manual dan aplikasi

*09 · HASIL UJI*

| Input | Hasil manual | Hasil aplikasi | Status |
|---|---|---|---|
| 3x − 2 ≥ 4 | x ≥ 2 | [2, ∞) | Lulus |
| −2x + 4 > 0 | x < 2 | (−∞, 2) | Lulus |
| \|x − 2\| < 3 | −1 < x < 5 | (-1, 5) | Lulus |
| \|2x + 1\| ≥ 5 | x ≤ −3 atau x ≥ 2 | (−∞, -3] atau [2, ∞) | Lulus |
| \|x + 1\| < −2 | Tidak ada solusi | ∅ | Lulus |
| \|x + 1\| ≥ −2 | Semua real | ℝ | Lulus |

> Catatan presenter: 40 pengujian otomatis lulus, termasuk pemeriksaan silang dan konfigurasi APK/EXE.


---

## Slide 11: Kelebihan aplikasi Takarir

*10 · KESIMPULAN*

- Hasil dihitung dengan pecahan eksak, tidak bergantung pada pembulatan.
- Langkah penyelesaian membantu pengguna memahami konsep, bukan hanya jawaban.
- HP, grafik, dan garis bilangan berasal dari perhitungan yang sama.
- Tampilan responsif dan dapat dipasang sebagai PWA di HP.
- Dapat dijalankan secara lokal maupun melalui Vercel.

> Catatan presenter: Aplikasi memenuhi fitur wajib Kasus B dan telah melewati pengujian.


---

## Slide 12: Terima kasih

*11 · DEMO & PENUTUP*

- Demo: buka contoh |2x + 1| ≥ 5.
- Ubah koefisien dan tanda untuk melihat hasil berubah.
- Tunjukkan langkah dua kasus serta grafik dan garis bilangan.
- Jalankan npm test untuk melihat 40 pengujian lulus.

> Catatan presenter: Statemen penggunaan AI: pengembangan dibantu Arena.ai Agent Mode; seluruh anggota tetap bertanggung jawab memahami dan menjelaskan aplikasi.
