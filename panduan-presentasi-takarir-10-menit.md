# Panduan Presentasi Takarir — 10 Menit

Gunakan bersama file **`presentasi-takarir-10-menit.pptx`**. Deck ini bisa diedit; ganti teks di dalam tanda kurung siku sebelum presentasi, terutama nama tim, klien, tanggal, dan kebutuhan klien. Sisipkan tangkapan layar aplikasi bila memungkinkan.

## Tujuan presentasi

Dalam 10 menit, audiens diharapkan memahami:

1. masalah belajar yang ingin dibantu;
2. bagaimana Takarir menyelesaikan dan menjelaskan soal;
3. contoh langsung bahwa HP, langkah, grafik, dan garis bilangan saling konsisten;
4. kemampuan, batasan, dan usulan tindak lanjut.

## Alur dan naskah pembicara

| Slide | Waktu | Fokus |
|---|---:|---|
| 1. Pembuka | 0:30 | Perkenalkan produk dan tim |
| 2. Tantangan | 1:00 | Jelaskan mengapa topik ini rawan salah |
| 3. Solusi | 1:00 | Perlihatkan nilai utama aplikasi |
| 4. Alur penggunaan | 1:00 | Tunjukkan betapa singkat alurnya |
| 5. Demo langsung | 3:00 | Selesaikan satu contoh utuh |
| 6. Keakuratan | 1:30 | Bicarakan kasus khusus dan pengujian |
| 7. Kesiapan | 1:00 | Akses, batasan, dan langkah berikutnya |
| 8. Penutup | 1:00 | Minta masukan/keputusan dan buka diskusi |
| **Total** | **10:00** | |

### Slide 1 — Pembuka (0:30)

**Naskah contoh:**

> Selamat [pagi/siang]. Kami dari [nama tim] akan memperkenalkan Takarir, aplikasi untuk membantu menyelesaikan pertidaksamaan linear dan nilai mutlak. Fokus kami bukan hanya menunjukkan jawaban, tetapi juga membuat langkah dan makna solusinya lebih mudah dipahami.

**Aksi:** Sebutkan nama klien/kelas dan tujuan sesi. Jangan habiskan waktu dengan perkenalan panjang.

### Slide 2 — Tantangan (1:00)

**Naskah contoh:**

> Ada tiga titik yang sering membingungkan: tanda pertidaksamaan harus dibalik ketika membagi dengan bilangan negatif; nilai mutlak perlu diuraikan menjadi dua kasus; dan interval beserta titik batasnya sulit dibayangkan hanya dari jawaban simbolik. Takarir dirancang untuk membantu menjelaskan bagian-bagian tersebut.

**Personalisasi:** Ganti teks konteks klien di slide dengan kebutuhan nyata yang Anda ketahui. Jika belum melakukan wawancara atau pengamatan, sampaikan ini sebagai tantangan umum, bukan sebagai temuan klien.

### Slide 3 — Solusi (1:00)

**Naskah contoh:**

> Pengguna memasukkan bentuk soal dan koefisien. Aplikasi memvalidasi input, menghitung dengan pecahan eksak, lalu menyajikan himpunan penyelesaian, langkah perhitungan, grafik, dan garis bilangan. Dengan begitu, pengguna bisa memeriksa bukan hanya hasil akhir, tetapi juga alasan di baliknya.

**Tekankan:** Empat bentuk keluaran saling melengkapi; jangan mengklaim grafik numerik sebagai bukti matematis formal.

### Slide 4 — Alur penggunaan (1:00)

**Naskah contoh:**

> Alurnya sederhana: pilih mode linear atau nilai mutlak, isi a, b, c dan tanda, tekan Selesaikan, lalu bandingkan hasilnya. Input juga menerima desimal dengan koma atau titik dan pecahan seperti satu per dua.

**Aksi:** Jika menggunakan tangkapan layar, tunjukkan area pemilihan mode dan formulir. Sisakan detail untuk demo berikutnya.

### Slide 5 — Demo langsung (3:00)

**Sebelum mulai**, pastikan tautan dapat dibuka: <https://math-tim-1.vercel.app/>. Pada aplikasi pilih **Nilai mutlak**, lalu masukkan `a = 2`, `b = 1`, `c = 5`, dan tanda `≥`.

**Naskah dan aksi:**

1. **(0:30)** Tunjukkan soal `|2x + 1| ≥ 5` pada pratinjau.
2. **(0:45)** Klik **Selesaikan**. Sebutkan bahwa untuk tanda `≥`, kedua kasus digabungkan dengan “atau”.
3. **(0:45)** Jelaskan dua hasil yang setara:
   - `2x + 1 ≥ 5` menghasilkan `x ≥ 2`;
   - `2x + 1 ≤ −5` menghasilkan `x ≤ −3`.
4. **(0:30)** Baca HP: `(-∞, -3] atau [2, ∞)`. Tanda kurung siku berarti batas −3 dan 2 ikut menjadi solusi.
5. **(0:30)** Tunjuk grafik dan garis bilangan. Jelaskan bahwa keduanya memvisualisasikan dua interval solusi tersebut.

**Jika aplikasi/Internet bermasalah:** lanjutkan memakai diagram hasil pada slide. Siapkan tangkapan layar aplikasi sebelum presentasi sebagai cadangan.

### Slide 6 — Keakuratan (1:30)

**Naskah contoh:**

> Aplikasi menangani bilangan rasional secara eksak untuk perhitungan himpunan solusi. Kasus khusus yang diperiksa mencakup koefisien a sama dengan nol, nilai c negatif atau nol, himpunan kosong, seluruh bilangan real, dan solusi satu titik. Ada 38 tes otomatis pada proyek untuk menguji fungsi perhitungan dan tampilan. Pengujian membantu menemukan kesalahan, tetapi bukan pengganti peninjauan oleh pengajar atau pengguna.

**Transparansi:** Aplikasi berfokus pada bentuk `ax + b` dan `|ax + b|`; aplikasi belum menerima ekspresi bebas seperti `x²`.

### Slide 7 — Kesiapan (1:00)

**Naskah contoh:**

> Takarir dapat dibuka lewat browser pada tautan HTTPS, responsif untuk perangkat mobile, dan mendukung PWA. Setelah aset berhasil dimuat dan tersimpan, aplikasi dapat dibuka kembali secara offline. Langkah berikutnya yang kami usulkan adalah mencoba aplikasi bersama pengguna sasaran dan mengumpulkan masukan untuk menentukan prioritas pengembangan.

**Personalisasi:** Ganti `[Prioritas spesifik klien]` dengan satu tindak lanjut yang realistis, misalnya uji coba di satu kelas atau penambahan contoh sesuai materi.

### Slide 8 — Penutup (1:00)

**Naskah contoh:**

> Singkatnya, Takarir menghubungkan input yang sederhana, langkah penyelesaian yang terbuka, dan visualisasi hasil. Dari sisi [klien/kelas], bagian mana yang paling bermanfaat, dan apa yang perlu kami perbaiki sebelum uji coba berikutnya? Terima kasih. Kami siap berdiskusi.

**Aksi:** Ajukan satu pertanyaan yang spesifik. Catat masukan; jangan menjanjikan fitur atau jadwal yang belum disepakati.

## Persiapan sebelum presentasi

- Isi semua `[placeholder]` di slide; hapus instruksi internal yang tidak ingin ditampilkan.
- Coba demo dari perangkat dan jaringan yang akan dipakai. Buka tautan Vercel sebelum audiens masuk.
- Siapkan screenshot hasil contoh demo sebagai rencana cadangan.
- Uji fungsi browser fullscreen, ukuran teks, dan sambungan proyektor.
- Latihan sekali dengan timer. Jika waktu kurang, pendekkan slide 2 dan 4; pertahankan demo serta ringkasan batasan.
- Pastikan klaim sesuai kondisi terbaru aplikasi. Hindari menyebut dampak belajar atau kepuasan pengguna tanpa data.

## Pertanyaan yang mungkin muncul

- **Apa yang terjadi jika koefisien x negatif?** Tanda pertidaksamaan dibalik saat kedua ruas dibagi dengan koefisien negatif; langkahnya ditampilkan.
- **Apakah hasil desimal dibulatkan?** Perhitungan himpunan solusi memakai representasi pecahan eksak; grafik adalah visualisasi numerik.
- **Apakah dapat digunakan offline?** Dapat dibuka offline setelah aplikasi dan asetnya berhasil dimuat/dicache melalui HTTPS.
- **Apakah ini menyelesaikan semua jenis soal aljabar?** Belum. Cakupan utamanya adalah pertidaksamaan linear `ax + b` dan nilai mutlak `|ax + b|`.
- **Bagaimana kita tahu aplikasinya benar?** Ada tes otomatis untuk banyak kasus, termasuk kasus batas. Hasil tetap layak ditinjau dan diuji oleh pengguna sasaran.
