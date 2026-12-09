from pathlib import Path
from datetime import date

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

from docx import Document
from docx.shared import Inches as DocxInches, Pt as DocxPt, RGBColor as DocxRGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
DOCS.mkdir(exist_ok=True)

TODAY = date.today().strftime("%d %B %Y")
APP_NAME = "Takarir"
COURSE = "Matematika Dasar (RL118)"
CASE = "Kasus B: Pertidaksamaan dan Harga Mutlak"

COLORS = {
    "dark": "171A13",
    "dark_2": "24291D",
    "gold": "C3A96B",
    "gold_bright": "E0C98D",
    "parchment": "E6DCC2",
    "parchment_deep": "CFC19D",
    "ink": "24251C",
    "muted": "9D947E",
    "wine": "6F2F2A",
    "white": "FFFDF2",
    "green": "5D6D3C",
}

TEST_CASES = [
    ("1", "3x − 2 ≥ 4", "3x ≥ 6, x ≥ 2", "[2, ∞)", "Lulus"),
    ("2", "−2x + 4 > 0", "−2x > −4, tanda dibalik, x < 2", "(−∞, 2)", "Lulus"),
    ("3", "|x − 2| < 3", "−3 < x − 2 < 3", "(-1, 5)", "Lulus"),
    ("4", "|2x + 1| ≥ 5", "2x + 1 ≤ −5 atau 2x + 1 ≥ 5", "(−∞, -3] atau [2, ∞)", "Lulus"),
    ("5", "|x + 1| < −2", "Nilai mutlak tidak mungkin negatif", "∅", "Lulus"),
    ("6", "|x + 1| ≥ −2", "Nilai mutlak selalu ≥ 0", "ℝ", "Lulus"),
    ("7", "|x + 1| ≤ 0", "x + 1 = 0", "{-1}", "Lulus"),
    ("8", "|x + 1| > 0", "Semua x kecuali −1", "(−∞, -1) atau (-1, ∞)", "Lulus"),
    ("9", "0x + 2 < 1", "2 < 1 salah", "∅", "Lulus"),
    ("10", "0x + 2 ≥ 2", "2 ≥ 2 benar", "ℝ", "Lulus"),
]

SLIDES = [
    {
        "type": "title",
        "kicker": "MATEMATIKA DASAR · RL118",
        "title": "Takarir",
        "subtitle": "Aplikasi Penyelesaian Pertidaksamaan Linear dan Nilai Mutlak",
        "meta": [CASE, "Slide Presentasi · " + TODAY, "Kelompok: [isi nama kelompok]"],
    },
    {
        "type": "two_column",
        "kicker": "01 · LATAR BELAKANG",
        "title": "Mengapa aplikasi ini dibuat?",
        "left": {
            "title": "Permasalahan",
            "bullets": [
                "Pertidaksamaan nilai mutlak sering terlihat rumit karena memiliki dua kasus.",
                "Peserta sulit menghubungkan hasil aljabar dengan grafik dan garis bilangan.",
                "Diperlukan media latihan yang interaktif, bukan hanya contoh jawaban tetap.",
            ],
        },
        "right": {
            "title": "Tujuan aplikasi",
            "bullets": [
                "Menyelesaikan pertidaksamaan linear dan nilai mutlak secara konsisten.",
                "Menampilkan langkah, HP, grafik, dan garis bilangan dalam satu tampilan.",
                "Membantu pengguna memahami alasan di balik setiap langkah perhitungan.",
            ],
        },
        "note": "Aplikasi mengikuti ruang lingkup Kasus B pada PDF Quiz 3 Matdas 2026.",
    },
    {
        "type": "bullets",
        "kicker": "02 · RUANG LINGKUP",
        "title": "Fitur wajib Kasus B",
        "bullets": [
            "Input linear ax + b dengan tanda <, ≤, >, atau ≥.",
            "Input nilai mutlak |ax + b| dengan tanda <, ≤, >, atau ≥.",
            "Langkah penyelesaian, termasuk dua kasus untuk nilai mutlak.",
            "Hasil dalam tiga bentuk: HP, grafik fungsi, dan garis bilangan.",
            "Penanganan kasus khusus: himpunan kosong dan seluruh bilangan real.",
            "Input dapat diubah dan hasil dihitung ulang secara konsisten.",
        ],
        "note": "Seluruh fitur wajib telah diimplementasikan dan diuji.",
    },
    {
        "type": "two_column",
        "kicker": "03 · KONSEP LINEAR",
        "title": "Pertidaksamaan linear",
        "left": {
            "title": "Alur perhitungan",
            "bullets": [
                "Mulai dari ax + b operator c.",
                "Pindahkan suku tetap: ax operator c − b.",
                "Bagi kedua ruas dengan a.",
                "Jika a < 0, balik tanda pertidaksamaan.",
                "Tentukan batas interval dan bulatan penuh/kosong.",
            ],
        },
        "right": {
            "title": "Contoh: −2x + 4 > 0",
            "bullets": [
                "−2x > −4.",
                "Bagi dengan −2, tanda berbalik.",
                "x < 2.",
                "HP = (−∞, 2).",
                "Garis bilangan menggunakan bulatan kosong di x = 2.",
            ],
        },
        "note": "Pembalikan tanda adalah bagian penting yang ditampilkan aplikasi.",
    },
    {
        "type": "two_column",
        "kicker": "04 · KONSEP NILAI MUTLAK",
        "title": "Dua kasus nilai mutlak",
        "left": {
            "title": "Aturan umum",
            "bullets": [
                "|ax + b| operator c diubah menjadi dua pertidaksamaan.",
                "Kasus 1: ax + b operator c.",
                "Kasus 2: −(ax + b) operator c.",
                "Untuk < atau ≤: gabungkan dengan irisan.",
                "Untuk > atau ≥: gabungkan dengan gabungan.",
            ],
        },
        "right": {
            "title": "Contoh: |2x + 1| ≥ 5",
            "bullets": [
                "Kasus 1: 2x + 1 ≥ 5 → x ≥ 2.",
                "Kasus 2: −2x − 1 ≥ 5 → x ≤ −3.",
                "HP1 = [2, ∞).",
                "HP2 = (−∞, −3].",
                "HP = (−∞, −3] atau [2, ∞).",
            ],
        },
        "note": "Aplikasi menulis kata “atau” agar tetap aman di font ponsel.",
    },
    {
        "type": "two_column",
        "kicker": "05 · ARSITEKTUR",
        "title": "Modul JavaScript yang rapi",
        "left": {
            "title": "Logika matematika",
            "bullets": [
                "core/fraction.js — pecahan eksak BigInt.",
                "core/parser.js — validasi dan parsing input.",
                "core/intervals.js — interval, irisan, gabungan.",
                "core/linear-inequality.js — penyelesaian linear.",
                "core/absolute-inequality.js — dua kasus nilai mutlak.",
            ],
        },
        "right": {
            "title": "Antarmuka dan penyajian",
            "bullets": [
                "format/ — notasi ekspresi dan HP.",
                "views/ — grafik, garis bilangan, dan langkah.",
                "ui/ — formulir, contoh cepat, dan validasi.",
                "styles/ — tema dasar dan tema arsip editorial.",
                "pwa.js + sw.js — instalasi dan dukungan offline.",
                "desktop/ + android/ — aplikasi EXE dan APK.",
            ],
        },
        "note": "JavaScript murni tanpa pustaka pihak ketiga untuk perhitungan inti.",
    },
    {
        "type": "bullets",
        "kicker": "06 · CARA KERJA",
        "title": "Dari input menjadi penyelesaian",
        "bullets": [
            "Pengguna memilih mode Linear atau Nilai mutlak.",
            "Pengguna mengisi a, b, c, dan tanda pertidaksamaan.",
            "Parser memvalidasi input serta mengubahnya menjadi pecahan eksak.",
            "Solver menentukan interval penyelesaian dan langkah perhitungan.",
            "View menampilkan HP, grafik, garis bilangan, dan langkah.",
            "Service worker menyimpan aset aplikasi untuk penggunaan offline.",
        ],
        "note": "Tidak ada evaluasi kode dari input pengguna; semua diolah sebagai data matematika.",
    },
    {
        "type": "mockup",
        "kicker": "07 · TAMPILAN APLIKASI",
        "title": "Satu halaman, seluruh hasil",
        "note": "Tema gelap editorial dengan aksen emas, responsif untuk desktop dan HP.",
    },
    {
        "type": "table",
        "kicker": "08 · KASUS KHUSUS",
        "title": "Kondisi yang harus ditangani",
        "headers": ["Kondisi", "Penanganan", "Contoh hasil"],
        "rows": [
            ["a = 0", "Periksa pernyataan konstanta", "ℝ atau ∅"],
            ["c < 0", "Nilai mutlak selalu ≥ 0", "< menghasilkan ∅; ≥ menghasilkan ℝ"],
            ["c = 0", "Periksa titik atau seluruh real", "{−1}, ℝ, atau ℝ kecuali −1"],
            ["a < 0", "Balik tanda saat membagi", "−2x + 4 > 0 → x < 2"],
        ],
        "note": "Kasus khusus diuji secara otomatis, bukan hanya contoh utama.",
    },
    {
        "type": "table",
        "kicker": "09 · HASIL UJI",
        "title": "Perbandingan manual dan aplikasi",
        "headers": ["Input", "Hasil manual", "Hasil aplikasi", "Status"],
        "rows": [
            ["3x − 2 ≥ 4", "x ≥ 2", "[2, ∞)", "Lulus"],
            ["−2x + 4 > 0", "x < 2", "(−∞, 2)", "Lulus"],
            ["|x − 2| < 3", "−1 < x < 5", "(-1, 5)", "Lulus"],
            ["|2x + 1| ≥ 5", "x ≤ −3 atau x ≥ 2", "(−∞, -3] atau [2, ∞)", "Lulus"],
            ["|x + 1| < −2", "Tidak ada solusi", "∅", "Lulus"],
            ["|x + 1| ≥ −2", "Semua real", "ℝ", "Lulus"],
        ],
        "note": "40 pengujian otomatis lulus, termasuk pemeriksaan silang dan konfigurasi APK/EXE.",
    },
    {
        "type": "bullets",
        "kicker": "10 · KESIMPULAN",
        "title": "Kelebihan aplikasi Takarir",
        "bullets": [
            "Hasil dihitung dengan pecahan eksak, tidak bergantung pada pembulatan.",
            "Langkah penyelesaian membantu pengguna memahami konsep, bukan hanya jawaban.",
            "HP, grafik, dan garis bilangan berasal dari perhitungan yang sama.",
            "Tampilan responsif dan dapat dipasang sebagai PWA di HP.",
            "Dapat dijalankan secara lokal maupun melalui Vercel.",
        ],
        "note": "Aplikasi memenuhi fitur wajib Kasus B dan telah melewati pengujian.",
    },
    {
        "type": "closing",
        "kicker": "11 · DEMO & PENUTUP",
        "title": "Terima kasih",
        "bullets": [
            "Demo: buka contoh |2x + 1| ≥ 5.",
            "Ubah koefisien dan tanda untuk melihat hasil berubah.",
            "Tunjukkan langkah dua kasus serta grafik dan garis bilangan.",
            "Jalankan npm test untuk melihat 40 pengujian lulus.",
        ],
        "note": "Statemen penggunaan AI: pengembangan dibantu Arena.ai Agent Mode; seluruh anggota tetap bertanggung jawab memahami dan menjelaskan aplikasi.",
    },
]

MANUAL_SECTIONS = [
    ("1. Ringkasan aplikasi", [
        "Takarir adalah aplikasi web interaktif untuk menyelesaikan pertidaksamaan linear dan pertidaksamaan nilai mutlak. Aplikasi menampilkan himpunan penyelesaian (HP), grafik fungsi, garis bilangan, dan langkah penyelesaian dalam satu halaman.",
        "Aplikasi dibuat dengan JavaScript murni dan ES Modules. Perhitungan menggunakan pecahan eksak berbasis BigInt sehingga hasil tidak bergantung pada pembulatan bilangan desimal.",
    ]),
    ("2. Tujuan dan ruang lingkup", [
        "Tujuan aplikasi adalah membantu pengguna memahami konsep pertidaksamaan linear dan nilai mutlak melalui penyelesaian yang interaktif dan dapat dijelaskan langkah demi langkah.",
        "Ruang lingkup mengikuti Kasus B: input ax + b operator c, input |ax + b| operator c, tanda <, ≤, >, ≥, dua kasus nilai mutlak, tiga bentuk hasil, serta penanganan himpunan kosong dan seluruh bilangan real.",
    ]),
    ("3. Kebutuhan sistem", [
        "Node.js versi 22 atau lebih baru untuk server lokal serta build APK/EXE.",
        "Browser modern yang mendukung ES Modules, SVG, dan CSS Grid.",
        "Build APK memerlukan JDK 21, Android SDK 36, dan Android Studio.",
        "Build EXE menggunakan Electron dan electron-builder; tidak memerlukan koneksi internet saat aplikasi dijalankan.",
        "Untuk fitur PWA dan offline penuh, gunakan HTTPS atau localhost.",
    ]),
    ("4. Instalasi dan menjalankan", [
        "Buka terminal pada folder proyek, lalu jalankan perintah npm start. Aplikasi dapat dibuka di http://localhost:4173.",
        "Alternatif tanpa Node.js: jalankan python3 -m http.server 4173, lalu buka alamat yang sama.",
        "Jangan membuka index.html langsung melalui file:// karena browser membatasi pemuatan ES Modules.",
        "Untuk membuka dari HP, hubungkan HP dan komputer ke Wi-Fi yang sama, lalu buka alamat LAN yang dicetak oleh server, misalnya http://192.168.1.10:4173.",
        "Untuk memasang di home screen dan membuka offline, deploy ke Vercel, buka URL HTTPS, lalu pilih Add to Home Screen.",
        "Build APK: jalankan npm install lalu npm run apk:build. Hasilnya adalah release/Takarir-debug.apk yang dapat dipasang langsung di Android.",
        "Build EXE: jalankan npm install lalu npm run desktop:build. Hasilnya adalah release/Takarir-Setup-1.0.0-x64.exe untuk Windows.",
    ]),
    ("5. Panduan penggunaan", [
        "Pilih jenis pertidaksamaan: Linear atau Nilai mutlak.",
        "Isi koefisien a, konstanta b, nilai c, dan tanda pertidaksamaan.",
        "Klik Selesaikan. Aplikasi akan memvalidasi input dan menghitung ulang hasil.",
        "Baca kartu Himpunan penyelesaian, Grafik fungsi, Garis bilangan, dan Langkah penyelesaian.",
        "Gunakan Contoh cepat untuk mencoba kasus dari materi tanpa mengetik ulang.",
        "Klik Atur ulang untuk mengosongkan formulir.",
        "Input menerima bilangan bulat, desimal titik, desimal koma, dan pecahan seperti 1/2.",
    ]),
    ("6. Daftar fitur", [
        "Input linear ax + b operator c.",
        "Input nilai mutlak |ax + b| operator c.",
        "Tanda <, ≤, >, dan ≥.",
        "Perhitungan pecahan eksak dengan BigInt.",
        "Langkah linear, termasuk pembalikan tanda ketika a < 0.",
        "Dua kasus nilai mutlak serta irisan/gabungan hasil.",
        "HP, grafik fungsi, dan garis bilangan.",
        "Penanganan a = 0, c < 0, c = 0, himpunan kosong, seluruh real, dan solusi satu titik.",
        "Validasi input dengan pesan berbahasa Indonesia.",
        "Tampilan responsif, PWA, dan dukungan offline setelah pertama kali dibuka melalui HTTPS.",
    ]),
    ("7. Konsep dan rumus", [
        "Linear: ax + b operator c → ax operator c − b → x operator (c − b)/a. Jika a < 0, tanda pertidaksamaan dibalik.",
        "Nilai mutlak: |ax + b| operator c diubah menjadi Kasus 1 (ax + b operator c) dan Kasus 2 (−(ax + b) operator c).",
        "Untuk < atau ≤, HP adalah irisan HP1 dan HP2. Untuk > atau ≥, HP adalah gabungan HP1 dan HP2.",
        "Aplikasi menuliskan gabungan interval dengan kata “atau” agar simbol matematika tidak hilang pada font ponsel tertentu.",
    ]),
    ("8. Arsitektur modul", [
        "core/: Fraction, parser, operator, interval, solver linear, dan solver nilai mutlak.",
        "format/: Pemformatan ekspresi matematika dan notasi HP.",
        "views/: Ringkasan HP, grafik SVG, garis bilangan, utilitas plot, dan langkah.",
        "ui/: Formulir, contoh cepat, validasi, dan utilitas DOM.",
        "styles/: Tema dasar dan tema arsip editorial Reverse:1999-inspired.",
        "pwa.js dan sw.js: Registrasi service worker, manifest, ikon, dan cache offline.",
        "desktop/ dan server/: Proses Electron serta server lokal internal untuk aplikasi Windows.",
        "android/ dan capacitor.config.json: Proyek native Android yang memuat aset web.",
    ]),
    ("9. Alur perhitungan", [
        "Formulir mengirim mode, a, b, c, dan operator kepada solver.",
        "Parser memvalidasi input dan mengubah bilangan desimal/pecahan menjadi Fraction.",
        "Solver linear menentukan batas dan interval. Solver nilai mutlak menyelesaikan dua kasus lalu menggabungkannya.",
        "Formatter menghasilkan notasi HP. View membuat SVG grafik dan garis bilangan.",
        "Hasil ditampilkan kembali kepada pengguna tanpa memuat ulang halaman.",
    ]),
    ("10. Kasus uji", []),
    ("11. Hasil pengujian otomatis", [
        "Perintah npm test menjalankan 40 pengujian.",
        "Pengujian mencakup pecahan eksak, parser, interval, seluruh kasus uji wajib, kasus khusus, pembentukan SVG, PWA, dan tema.",
        "Pengujian silang membandingkan hasil himpunan penyelesaian dengan evaluasi langsung untuk berbagai kombinasi a, b, c, operator, dan nilai x.",
    ]),
    ("12. Batasan", [
        "Input dibatasi pada tiga koefisien sesuai Kasus B; aplikasi tidak menerima ekspresi bebas seperti x² atau 2x + 3x.",
        "Grafik adalah visualisasi numerik, sedangkan notasi HP tetap dihitung secara eksak.",
        "Domain grafik ditentukan otomatis di sekitar titik penting dan batas penyelesaian.",
        "Service worker tidak aktif pada alamat LAN HTTP biasa; gunakan HTTPS atau localhost.",
        "APK yang dibangun oleh skrip adalah versi debug; distribusi publik memerlukan APK rilis bertanda tangan.",
        "EXE belum ditandatangani secara digital, sehingga Windows SmartScreen dapat menampilkan peringatan.",
    ]),
    ("13. Statemen penggunaan AI", [
        "Aplikasi ini dikembangkan dengan bantuan Arena.ai Agent Mode untuk membaca dan merangkum ketentuan Kasus B, merancang arsitektur modul, menulis kode perhitungan dan antarmuka, menyusun pengujian, serta membantu dokumentasi.",
        "Seluruh anggota kelompok tetap bertanggung jawab untuk memahami konsep matematika, memeriksa kebenaran perhitungan, menjelaskan alur aplikasi, dan memastikan aplikasi berjalan dengan baik.",
    ]),
    ("14. Lampiran", [
        "Referensi: 1795581364_QUIZ 3 Matdas 2026 (1).pdf, halaman 3, Kasus B.",
        "Dokumen terkait: README.md, MANUAL.md, Slide_Presentasi_Takarir.pptx, dan Manual_Aplikasi_Takarir.docx.",
        "Anggota 1: [isi nama] — peran: [isi peran].",
        "Anggota 2: [isi nama] — peran: [isi peran].",
        "Anggota 3: [isi nama] — peran: [isi peran].",
    ]),
]


def md_cell(value):
    """Escape table delimiters for editable Markdown output."""
    return str(value).replace("|", r"\|").replace("\n", "<br>")


def rgb(hex_value):
    return RGBColor.from_string(hex_value)


def set_shape_fill(shape, color, transparency=0):
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(COLORS.get(color, color))
    if transparency:
        shape.fill.transparency = transparency


def set_shape_line(shape, color, width=1):
    shape.line.color.rgb = rgb(COLORS.get(color, color))
    shape.line.width = Pt(width)


def add_text(slide, x, y, w, h, text, size=18, color="white", bold=False,
             font="Aptos", align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.vertical_anchor = valign
    paragraph = frame.paragraphs[0]
    paragraph.alignment = align
    run = paragraph.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = rgb(COLORS.get(color, color))
    return box


def add_bullets(slide, x, y, w, h, items, size=17, color="parchment", gap=7):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    for index, item in enumerate(items):
        paragraph = frame.paragraphs[0] if index == 0 else frame.add_paragraph()
        paragraph.text = "• " + item
        paragraph.font.name = "Aptos"
        paragraph.font.size = Pt(size)
        paragraph.font.color.rgb = rgb(COLORS.get(color, color))
        paragraph.space_after = Pt(gap)
    return box


def add_rect(slide, x, y, w, h, fill, line=None, radius=False):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    set_shape_fill(shape, fill)
    if line:
        set_shape_line(shape, line, 1)
    else:
        shape.line.fill.background()
    return shape


def add_footer(slide, number, total):
    add_rect(slide, 0, 7.18, 13.333, 0.32, "dark")
    add_text(slide, 0.45, 7.22, 6.5, 0.18, "Takarir · Kasus B · Matematika Dasar", size=8, color="muted")
    add_text(slide, 11.7, 7.2, 1.15, 0.2, f"{number:02d} / {total:02d}", size=8, color="gold", align=PP_ALIGN.RIGHT)


def add_header(slide, kicker, title):
    add_text(slide, 0.55, 0.35, 11.8, 0.25, kicker, size=9, color="gold", bold=True)
    add_text(slide, 0.55, 0.72, 12.1, 0.65, title, size=29, color="parchment", font="Georgia")
    add_rect(slide, 0.55, 1.48, 1.15, 0.035, "gold")


def add_note(slide, text):
    add_text(slide, 0.6, 6.62, 12.0, 0.4, text, size=10, color="muted", font="Aptos")


def add_card(slide, x, y, w, h, title, items, accent="gold"):
    add_rect(slide, x, y, w, h, "dark_2", "gold")
    add_rect(slide, x, y, 0.06, h, accent)
    add_text(slide, x + 0.24, y + 0.2, w - 0.45, 0.4, title, size=18, color="gold_bright", font="Georgia")
    add_bullets(slide, x + 0.24, y + 0.78, w - 0.48, h - 0.95, items, size=15, gap=8)


def add_table(slide, x, y, w, h, headers, rows, font_size=12):
    table_shape = slide.shapes.add_table(len(rows) + 1, len(headers), Inches(x), Inches(y), Inches(w), Inches(h))
    table = table_shape.table
    for col_index, header in enumerate(headers):
        cell = table.cell(0, col_index)
        cell.text = header
        cell.fill.solid()
        cell.fill.fore_color.rgb = rgb(COLORS["gold"])
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        for paragraph in cell.text_frame.paragraphs:
            paragraph.font.name = "Aptos"
            paragraph.font.size = Pt(font_size)
            paragraph.font.bold = True
            paragraph.font.color.rgb = rgb(COLORS["ink"])
    for row_index, row in enumerate(rows, start=1):
        for col_index, value in enumerate(row):
            cell = table.cell(row_index, col_index)
            cell.text = str(value)
            cell.fill.solid()
            cell.fill.fore_color.rgb = rgb(COLORS["dark_2"] if row_index % 2 else COLORS["dark"])
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            for paragraph in cell.text_frame.paragraphs:
                paragraph.font.name = "Aptos"
                paragraph.font.size = Pt(font_size)
                paragraph.font.color.rgb = rgb(COLORS["parchment"])
    return table


def render_title_slide(prs, data):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_rect(slide, 0, 0, 13.333, 7.5, "dark")
    add_rect(slide, 0, 0, 0.18, 7.5, "gold")
    add_text(slide, 0.75, 0.65, 7.5, 0.3, data["kicker"], size=10, color="gold", bold=True)
    add_text(slide, 0.75, 1.45, 7.4, 1.05, data["title"], size=58, color="parchment", font="Georgia")
    add_text(slide, 0.78, 2.72, 7.1, 1.15, data["subtitle"], size=24, color="gold_bright", font="Georgia")
    add_rect(slide, 0.78, 4.18, 1.4, 0.04, "gold")
    add_text(slide, 0.78, 4.55, 7.2, 1.1, "\n".join(data["meta"]), size=12, color="muted")
    slide.shapes.add_picture(str(ROOT / "src/assets/icon-512.png"), Inches(9.25), Inches(2.0), width=Inches(2.6))
    add_text(slide, 9.0, 5.05, 3.1, 0.6, "ARSIP\nPERTIDAKSAMAAN", size=14, color="gold", bold=True, align=PP_ALIGN.CENTER)
    add_footer(slide, 1, len(SLIDES))


def render_mockup_slide(prs, data, number):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_rect(slide, 0, 0, 13.333, 7.5, "dark")
    add_header(slide, data["kicker"], data["title"])

    add_rect(slide, 0.65, 1.85, 7.35, 4.35, "dark_2", "gold")
    add_rect(slide, 0.65, 1.85, 7.35, 0.42, "gold")
    add_text(slide, 0.88, 1.94, 4.5, 0.2, "Takarir — Pertidaksamaan", size=9, color="ink", bold=True)
    add_text(slide, 0.95, 2.5, 3.0, 0.3, "Bentuk pertidaksamaan", size=15, color="parchment", font="Georgia")
    add_rect(slide, 0.95, 2.98, 3.0, 0.5, "dark", "gold")
    add_text(slide, 1.1, 3.1, 2.7, 0.22, "|2x + 1| ≥ 5", size=16, color="gold_bright", font="Georgia")
    for index, label in enumerate(["a = 2", "b = 1", "c = 5"]):
        add_rect(slide, 0.95 + index * 1.02, 3.72, 0.88, 0.42, "dark", "gold")
        add_text(slide, 1.02 + index * 1.02, 3.82, 0.72, 0.18, label, size=9, color="parchment")
    add_rect(slide, 0.95, 4.42, 3.0, 0.5, "gold")
    add_text(slide, 1.1, 4.55, 2.7, 0.2, "Selesaikan", size=11, color="ink", bold=True, align=PP_ALIGN.CENTER)
    add_text(slide, 0.95, 5.22, 3.2, 0.55, "Input → validasi → solver → hasil", size=10, color="muted")

    add_rect(slide, 4.35, 2.5, 3.35, 1.25, "parchment", "gold")
    add_text(slide, 4.55, 2.67, 2.95, 0.2, "HIMPUNAN PENYELESAIAN", size=8, color="green", bold=True)
    add_text(slide, 4.55, 3.0, 2.95, 0.42, "(−∞, -3] atau [2, ∞)", size=16, color="ink", font="Georgia")
    add_rect(slide, 4.35, 4.0, 3.35, 1.72, "dark", "gold")
    add_text(slide, 4.55, 4.18, 2.95, 0.25, "Grafik fungsi", size=12, color="gold_bright", font="Georgia")
    add_rect(slide, 4.65, 5.35, 2.8, 0.02, "muted")
    add_rect(slide, 5.0, 4.62, 0.02, 0.75, "muted")
    add_text(slide, 4.7, 5.43, 2.7, 0.18, "Garis bilangan + dua kasus", size=8, color="muted", align=PP_ALIGN.CENTER)

    add_card(slide, 8.35, 1.85, 4.3, 2.0, "Tiga bentuk hasil", [
        "Himpunan penyelesaian (HP).",
        "Grafik fungsi dan garis y = c.",
        "Garis bilangan dengan bulatan penuh/kosong.",
    ], accent="wine")
    add_card(slide, 8.35, 4.08, 4.3, 2.12, "Detail yang membantu", [
        "Langkah linear dan dua kasus nilai mutlak.",
        "Kasus kosong, seluruh real, dan a = 0.",
        "Pecahan eksak serta tampilan mobile.",
    ], accent="gold")
    add_note(slide, data["note"])
    add_footer(slide, number, len(SLIDES))


def build_pptx():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    for number, data in enumerate(SLIDES, start=1):
        slide_type = data["type"]
        if slide_type == "title":
            render_title_slide(prs, data)
            continue
        if slide_type == "mockup":
            render_mockup_slide(prs, data, number)
            continue

        slide = prs.slides.add_slide(prs.slide_layouts[6])
        add_rect(slide, 0, 0, 13.333, 7.5, "dark")
        add_header(slide, data["kicker"], data["title"])

        if slide_type == "two_column":
            add_card(slide, 0.65, 1.85, 5.95, 4.45, data["left"]["title"], data["left"]["bullets"], accent="wine")
            add_card(slide, 6.75, 1.85, 5.95, 4.45, data["right"]["title"], data["right"]["bullets"], accent="gold")
        elif slide_type == "bullets":
            add_rect(slide, 0.65, 1.85, 12.05, 4.45, "dark_2", "gold")
            add_bullets(slide, 0.95, 2.15, 11.45, 3.85, data["bullets"], size=19, gap=12)
        elif slide_type == "table":
            add_table(slide, 0.65, 1.85, 12.05, 4.35, data["headers"], data["rows"], font_size=12)
        elif slide_type == "closing":
            add_rect(slide, 0.65, 1.85, 12.05, 4.45, "dark_2", "gold")
            add_bullets(slide, 0.95, 2.2, 11.45, 3.6, data["bullets"], size=20, gap=14)
            add_text(slide, 0.95, 5.72, 11.4, 0.3, "Pertanyaan dan diskusi", size=15, color="gold_bright", font="Georgia")

        add_note(slide, data.get("note", ""))
        add_footer(slide, number, len(SLIDES))

    output = DOCS / "Slide_Presentasi_Takarir.pptx"
    prs.save(output)
    return output


def set_cell_shading(cell, color):
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), COLORS.get(color, color))
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_text_color(cell, color):
    for paragraph in cell.paragraphs:
        for run in paragraph.runs:
            run.font.color.rgb = DocxRGBColor.from_string(COLORS.get(color, color))


def add_page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = paragraph.add_run("Halaman ")
    run.font.size = DocxPt(8)
    fld_char1 = OxmlElement("w:fldChar")
    fld_char1.set(qn("w:fldCharType"), "begin")
    instr_text = OxmlElement("w:instrText")
    instr_text.set(qn("xml:space"), "preserve")
    instr_text.text = "PAGE"
    fld_char2 = OxmlElement("w:fldChar")
    fld_char2.set(qn("w:fldCharType"), "end")
    run._r.append(fld_char1)
    run._r.append(instr_text)
    run._r.append(fld_char2)


def add_doc_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    header_cells = table.rows[0].cells
    for index, header in enumerate(headers):
        header_cells[index].text = header
        set_cell_shading(header_cells[index], "gold")
        set_cell_text_color(header_cells[index], "ink")
        header_cells[index].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        for run in header_cells[index].paragraphs[0].runs:
            run.font.bold = True
            run.font.size = DocxPt(9)

    for row_index, row in enumerate(rows):
        cells = table.add_row().cells
        for index, value in enumerate(row):
            cells[index].text = str(value)
            cells[index].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if row_index % 2 == 0:
                set_cell_shading(cells[index], "F3F0E6")
            for paragraph in cells[index].paragraphs:
                for run in paragraph.runs:
                    run.font.size = DocxPt(8.5)

    if widths:
        for row in table.rows:
            for index, width in enumerate(widths):
                row.cells[index].width = DocxInches(width)
    return table


def add_code_block(doc, text):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.left_indent = DocxInches(0.2)
    paragraph.paragraph_format.right_indent = DocxInches(0.2)
    run = paragraph.add_run(text)
    run.font.name = "Consolas"
    run.font.size = DocxPt(9)
    run.font.color.rgb = DocxRGBColor.from_string(COLORS["ink"])
    p_pr = paragraph._p.get_or_add_pPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), "F1EEE3")
    p_pr.append(shading)


def build_docx():
    doc = Document()
    section = doc.sections[0]
    section.top_margin = DocxInches(0.7)
    section.bottom_margin = DocxInches(0.7)
    section.left_margin = DocxInches(0.75)
    section.right_margin = DocxInches(0.75)

    styles = doc.styles
    styles["Normal"].font.name = "Aptos"
    styles["Normal"].font.size = DocxPt(10)
    styles["Normal"].paragraph_format.space_after = DocxPt(6)
    for style_name, size, color in [("Title", 30, "ink"), ("Heading 1", 18, "green"), ("Heading 2", 13, "wine")]:
        style = styles[style_name]
        style.font.name = "Georgia"
        style.font.size = DocxPt(size)
        style.font.color.rgb = DocxRGBColor.from_string(COLORS[color])

    header = section.header.paragraphs[0]
    header.text = "Takarir · Manual Aplikasi · Kasus B"
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    for run in header.runs:
        run.font.size = DocxPt(8)
        run.font.color.rgb = DocxRGBColor.from_string(COLORS["muted"])
    add_page_number(section.footer.paragraphs[0])

    cover = doc.add_paragraph()
    cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cover.paragraph_format.space_before = DocxPt(70)
    run = cover.add_run(APP_NAME)
    run.font.name = "Georgia"
    run.font.size = DocxPt(42)
    run.font.bold = True
    run.font.color.rgb = DocxRGBColor.from_string(COLORS["ink"])

    subtitle = doc.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = subtitle.add_run("Manual Aplikasi Penyelesaian\nPertidaksamaan Linear dan Nilai Mutlak")
    run.font.name = "Georgia"
    run.font.size = DocxPt(20)
    run.font.color.rgb = DocxRGBColor.from_string(COLORS["green"])

    doc.add_paragraph()
    meta = doc.add_table(rows=5, cols=2)
    meta.style = "Table Grid"
    meta.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_rows = [
        ("Mata kuliah", COURSE),
        ("Studi kasus", CASE),
        ("Tanggal", TODAY),
        ("Kelompok", "[isi nama kelompok]"),
        ("Versi dokumen", "1.0"),
    ]
    for row_index, (label, value) in enumerate(meta_rows):
        meta.cell(row_index, 0).text = label
        meta.cell(row_index, 1).text = value
        set_cell_shading(meta.cell(row_index, 0), "gold")
        for run in meta.cell(row_index, 0).paragraphs[0].runs:
            run.font.bold = True
            run.font.size = DocxPt(9)

    doc.add_page_break()

    doc.add_heading("Daftar Isi", level=1)
    for title, _ in MANUAL_SECTIONS:
        doc.add_paragraph(title, style="List Bullet")
    doc.add_page_break()

    for section_index, (title, paragraphs) in enumerate(MANUAL_SECTIONS):
        doc.add_heading(title, level=1)
        for paragraph_text in paragraphs:
            doc.add_paragraph(paragraph_text)

        if title.startswith("4."):
            doc.add_heading("Menjalankan server lokal", level=2)
            add_code_block(doc, "npm start")
            doc.add_paragraph("Buka http://localhost:4173 pada browser.")
            doc.add_heading("Alternatif tanpa Node.js", level=2)
            add_code_block(doc, "python3 -m http.server 4173")
            doc.add_heading("Menjalankan pengujian", level=2)
            add_code_block(doc, "npm test")

        if title.startswith("7."):
            doc.add_heading("Rumus linear", level=2)
            add_code_block(doc, "ax + b operator c\nax operator c − b\nx operator (c − b) / a")
            doc.add_paragraph("Jika a < 0, tanda pertidaksamaan dibalik.")
            doc.add_heading("Rumus nilai mutlak", level=2)
            add_code_block(doc, "|ax + b| operator c\nKasus 1: ax + b operator c\nKasus 2: −(ax + b) operator c")
            doc.add_paragraph("Untuk < atau ≤: HP = HP1 irisan HP2. Untuk > atau ≥: HP = HP1 gabungan HP2.")

        if title.startswith("10."):
            add_doc_table(doc, ["No", "Input", "Hasil manual", "Hasil aplikasi", "Status"], TEST_CASES, widths=[0.35, 1.35, 2.2, 1.85, 0.65])
            doc.add_paragraph("Catatan: seluruh kasus uji telah dijalankan pada aplikasi dan pengujian otomatis.")

        if section_index < len(MANUAL_SECTIONS) - 1:
            doc.add_paragraph()

    output = DOCS / "Manual_Aplikasi_Takarir.docx"
    doc.save(output)
    return output


def build_markdown():
    slide_md = [f"# {APP_NAME} — Slide Presentasi\n", f"**{COURSE}**  \n{CASE}\n"]
    for index, slide in enumerate(SLIDES, start=1):
        slide_md.append(f"\n---\n\n## Slide {index}: {slide['title']}\n")
        if slide.get("kicker"):
            slide_md.append(f"*{slide['kicker']}*\n")
        if slide["type"] == "title":
            slide_md.append(f"{slide['subtitle']}\n")
            slide_md.extend(f"- {item}" for item in slide["meta"])
        elif slide["type"] == "two_column":
            for side in ("left", "right"):
                slide_md.append(f"\n### {slide[side]['title']}\n")
                slide_md.extend(f"- {item}" for item in slide[side]["bullets"])
        elif slide["type"] == "table":
            slide_md.append("| " + " | ".join(slide["headers"]) + " |")
            slide_md.append("|" + "|".join(["---"] * len(slide["headers"])) + "|")
            slide_md.extend("| " + " | ".join(md_cell(value) for value in row) + " |" for row in slide["rows"])
        elif slide["type"] == "mockup":
            slide_md.append("Mockup: panel input di kiri, kartu HP dan grafik di kanan, serta penjelasan fitur.\n")
        else:
            slide_md.extend(f"- {item}" for item in slide.get("bullets", []))
        if slide.get("note"):
            slide_md.append(f"\n> Catatan presenter: {slide['note']}\n")

    (DOCS / "Slide_Presentasi_Takarir.md").write_text("\n".join(slide_md), encoding="utf-8")

    manual_md = [f"# Manual Aplikasi {APP_NAME}\n", f"**{COURSE}**  \n{CASE}  \nTanggal: {TODAY}\n"]
    for title, paragraphs in MANUAL_SECTIONS:
        manual_md.append(f"\n## {title}\n")
        manual_md.extend(f"{paragraph}\n" for paragraph in paragraphs)
        if title.startswith("10."):
            manual_md.append("| No | Input | Hasil manual | Hasil aplikasi | Status |")
            manual_md.append("|---:|---|---|---|---|")
            manual_md.extend("| " + " | ".join(md_cell(value) for value in row) + " |" for row in TEST_CASES)

    (DOCS / "Manual_Aplikasi_Takarir.md").write_text("\n".join(manual_md), encoding="utf-8")


def main():
    pptx_path = build_pptx()
    docx_path = build_docx()
    build_markdown()
    print(f"Dibuat: {pptx_path.relative_to(ROOT)}")
    print(f"Dibuat: {docx_path.relative_to(ROOT)}")
    print(f"Dibuat: {(DOCS / 'Slide_Presentasi_Takarir.md').relative_to(ROOT)}")
    print(f"Dibuat: {(DOCS / 'Manual_Aplikasi_Takarir.md').relative_to(ROOT)}")


if __name__ == "__main__":
    main()
