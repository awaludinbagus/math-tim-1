# Manual Aplikasi Takarir

**Kasus B: Pertidaksamaan dan Harga Mutlak**

Mata kuliah Matematika Dasar (RL118)

## 1. Tujuan aplikasi

Takarir membantu pengguna memahami penyelesaian pertidaksamaan linear dan pertidaksamaan nilai mutlak. Aplikasi tidak hanya menampilkan jawaban akhir, tetapi juga langkah perhitungan, himpunan penyelesaian (HP), grafik fungsi, dan garis bilangan.

## 2. Cara mengakses dan menjalankan

### Mengakses melalui Vercel

Aplikasi dapat langsung digunakan secara online tanpa mengunduh berkas atau memasang Node.js:

1. Pastikan perangkat terhubung ke internet, lalu buka [https://math-tim-1.vercel.app/](https://math-tim-1.vercel.app/) menggunakan browser modern.
2. Setelah halaman Takarir terbuka, pilih jenis pertidaksamaan, isi nilai yang diperlukan, lalu klik **Selesaikan**. Lihat panduan penggunaan pada bagian 3 untuk penjelasan fitur dan format input.
3. Di HP, buka tautan yang sama melalui browser. Jika ingin akses cepat, gunakan menu browser **Tambahkan ke layar utama** atau **Install app** (nama menu dapat berbeda menurut perangkat dan browser).

Situs menggunakan HTTPS dan dapat menyimpan berkas aplikasi di perangkat melalui service worker. Setelah aplikasi berhasil dimuat dan tersimpan, beberapa fitur dapat tetap dibuka saat offline; untuk pertama kali membuka situs atau memperbarui aplikasi, koneksi internet diperlukan.

### Menjalankan secara lokal

### Kebutuhan

- Node.js versi 18 atau lebih baru untuk cara utama.
- Browser modern yang mendukung ES Modules dan SVG.
- Tidak memerlukan koneksi internet setelah aplikasi dan Node.js tersedia.

### Langkah menjalankan

1. Buka terminal pada folder proyek.
2. Jalankan:

   ```bash
   npm start
   ```

3. Buka alamat <http://localhost:4173> di browser.
4. Aplikasi langsung menampilkan contoh `|2x + 1| ≥ 5`.

Jika tidak menggunakan Node.js, jalankan:

```bash
python3 -m http.server 4173
```

lalu buka alamat yang sama.

### Menggunakan di HP

- Pastikan HP dan komputer terhubung ke Wi-Fi yang sama.
- Jalankan `npm start`, lalu buka alamat LAN yang tercetak, misalnya `http://192.168.1.10:4173`.
- Untuk memasang aplikasi ke home screen dan membukanya offline, gunakan URL HTTPS dari Vercel. Service worker tidak aktif pada alamat LAN HTTP biasa.

## 3. Cara menggunakan

1. Pilih jenis pertidaksamaan:
   - **Linear** untuk `ax + b operator c`.
   - **Nilai mutlak** untuk `|ax + b| operator c`.
2. Isi koefisien `a`, konstanta `b`, dan nilai `c`.
3. Pilih tanda `<`, `≤`, `>`, atau `≥`.
4. Klik **Selesaikan**.
5. Baca hasil pada:
   - kartu **Himpunan penyelesaian**;
   - **Grafik fungsi**;
   - **Garis bilangan**;
   - **Langkah penyelesaian**.
6. Gunakan **Contoh cepat** untuk mencoba kasus dari materi tanpa mengetik ulang.
7. Klik **Atur ulang** untuk mengosongkan formulir.

### Format input yang diterima

| Bentuk | Contoh | Diartikan sebagai |
|---|---|---|
| Bilangan bulat | `-2` | −2 |
| Desimal titik | `1.5` | 3/2 |
| Desimal koma | `1,5` | 3/2 |
| Pecahan | `1/2` | 1/2 |

Input tidak valid, kosong, atau memiliki penyebut nol akan menampilkan pesan kesalahan. Pada HP yang keyboard angkanya tidak menampilkan tanda minus, tekan tombol **±** di samping kolom `a`, `b`, atau `c` untuk menambah/menghapus tanda negatif.

## 4. Daftar fitur dan pemetaan ketentuan

| Ketentuan Kasus B | Implementasi |
|---|---|
| Input linear `ax + b operator c` | Formulir mode Linear |
| Input nilai mutlak `|ax + b| operator c` | Formulir mode Nilai mutlak |
| Tanda `<`, `≤`, `>`, `≥` | Pilihan tanda pada formulir |
| Langkah penyelesaian | Panel Langkah penyelesaian |
| Dua kasus nilai mutlak | Kartu Kasus 1 dan Kasus 2 |
| Notasi HP | Kartu Himpunan penyelesaian |
| Grafik `y = ax + b` atau `y = |ax + b|` dan `y = c` | Grafik SVG |
| Garis bilangan dan bulatan penuh/kosong | SVG Garis bilangan |
| Himpunan kosong | Notasi `∅`, grafik tanpa arsiran, garis bilangan tanpa solusi |
| Seluruh bilangan real | Notasi `ℝ`, seluruh sumbu x ditandai |
| Pembalikan tanda untuk `a < 0` | Catatan pada langkah pembagian |
| Hasil konsisten dan input dapat diubah | Perhitungan ulang setiap kali tombol Selesaikan diklik |

## 5. Rumus yang digunakan

### Linear

```text
ax + b operator c
ax operator c − b
x operator (c − b) / a
```

Jika `a < 0`, tanda pertidaksamaan dibalik.

### Nilai mutlak

```text
|ax + b| operator c

Kasus 1: ax + b operator c
Kasus 2: −(ax + b) operator c
```

- Untuk `<` atau `≤`: `HP = HP1 irisan HP2`.
- Untuk `>` atau `≥`: `HP = HP1 gabungan HP2`.

Aplikasi menuliskan gabungan interval dengan kata **“atau”** agar simbol matematika tidak hilang pada font ponsel tertentu.

## 6. Kasus uji

Seluruh kasus berikut telah dijalankan pada aplikasi dan pengujian otomatis.

| No | Input | Hasil manual | Hasil aplikasi | Status |
|---:|---|---|---|---|
| 1 | `3x − 2 ≥ 4` | `3x ≥ 6`, sehingga `x ≥ 2`; HP = `[2, ∞)` | `[2, ∞)` | Lulus |
| 2 | `−2x + 4 > 0` | `−2x > −4`; tanda dibalik, `x < 2`; HP = `(−∞, 2)` | `(−∞, 2)` | Lulus |
| 3 | `|x − 2| < 3` | `−3 < x − 2 < 3`; HP = `(−1, 5)` | `(-1, 5)` | Lulus |
| 4 | `|2x + 1| ≥ 5` | `2x + 1 ≤ −5` atau `2x + 1 ≥ 5`; HP = `(−∞, −3] atau [2, ∞)` | `(−∞, -3] atau [2, ∞)` | Lulus |
| 5 | `|x + 1| < −2` | Nilai mutlak tidak mungkin negatif; HP = `∅` | `∅` | Lulus |
| 6 | `|x + 1| ≥ −2` | Nilai mutlak selalu ≥ 0 > −2; HP = `ℝ` | `ℝ` | Lulus |
| 7 | `|x + 1| ≤ 0` | Hanya jika `x + 1 = 0`; HP = `{−1}` | `{-1}` | Lulus |
| 8 | `|x + 1| > 0` | Semua x kecuali `x = −1`; HP = `(−∞, -1) atau (-1, ∞)` | `(−∞, -1) atau (-1, ∞)` | Lulus |
| 9 | `0x + 2 < 1` | `2 < 1` salah untuk semua x; HP = `∅` | `∅` | Lulus |
| 10 | `0x + 2 ≥ 2` | `2 ≥ 2` benar untuk semua x; HP = `ℝ` | `ℝ` | Lulus |

Catatan: perbedaan karakter minus pada tabel hanya disebabkan tampilan tipografi; nilai matematiknya sama.

## 7. Pemeriksaan tambahan

Selain 10 kasus di atas, pengujian otomatis membandingkan hasil himpunan penyelesaian dengan evaluasi langsung untuk kombinasi:

- mode linear dan nilai mutlak;
- `a = −2, −1, 0, 1, 2`;
- beberapa nilai `b` dan `c`, termasuk nol dan negatif;
- keempat tanda pertidaksamaan;
- nilai uji `x = −4` sampai `4`.

Dengan demikian, batas interval dan bulatan penuh/kosong juga diperiksa, bukan hanya contoh utama.

## 8. Pembatasan

- Grafik adalah visualisasi numerik; notasi HP tetap dihitung secara eksak dengan pecahan.
- Domain grafik ditentukan otomatis di sekitar titik penting, seperti titik potong, puncak nilai mutlak, dan batas penyelesaian.
- Aplikasi tidak menerima ekspresi bebas seperti `x²` atau `2x + 3x`; input dibatasi pada tiga koefisien sesuai Kasus B.

## 9. Statemen penggunaan AI

Aplikasi ini dikembangkan dengan bantuan **Arena.ai Agent Mode** untuk:

- membantu membaca dan merangkum ketentuan Kasus B dari PDF materi;
- membantu merancang arsitektur modul JavaScript;
- membantu menulis kode perhitungan, antarmuka, dan pengujian;
- membantu menyusun manual serta memeriksa hasil kasus uji.

Seluruh anggota kelompok tetap bertanggung jawab untuk memahami konsep matematika, memeriksa kebenaran perhitungan, menjelaskan alur aplikasi, dan memastikan aplikasi berjalan dengan baik.
