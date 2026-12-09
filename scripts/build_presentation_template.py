from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.enum.dml import MSO_THEME_COLOR

OUT = "presentasi-takarir-10-menit.pptx"
prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank = prs.slide_layouts[6]

BG = "11130F"
SURFACE = "1B1E17"
INK = "ECE4CF"
SOFT = "D2C8AE"
MUTED = "9D947E"
GOLD = "C3A96B"
GOLD_BRIGHT = "E0C98D"
GREEN = "778553"
RED = "A34B43"
LINE = "4D4838"
DARK = "171A13"


def rgb(hexstr):
    return RGBColor.from_string(hexstr)


def rect(slide, x, y, w, h, fill, line=None, radius=False):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
                                   Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(fill)
    shape.line.color.rgb = rgb(line or fill)
    if radius:
        shape.adjustments[0] = 0.08
    return shape


def line(slide, x1, y1, x2, y2, color=LINE, width=1.0):
    shape = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    shape.line.color.rgb = rgb(color)
    shape.line.width = Pt(width)
    return shape


def text(slide, x, y, w, h, value, size=16, color=INK, bold=False,
         font="Aptos", align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP,
         margin=0.02, italic=False):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.clear()
    tf.word_wrap = True
    tf.margin_left = Inches(margin)
    tf.margin_right = Inches(margin)
    tf.margin_top = Inches(margin)
    tf.margin_bottom = Inches(margin)
    tf.vertical_anchor = valign
    p = tf.paragraphs[0]
    p.alignment = align
    p.space_after = Pt(0)
    run = p.add_run()
    run.text = value
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = rgb(color)
    return box


def base(kicker, title, number, timing):
    slide = prs.slides.add_slide(blank)
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = rgb(BG)
    # quiet decorative corner and signature rule
    rect(slide, 0.55, 0.48, 0.08, 0.25, GOLD)
    text(slide, 0.75, 0.43, 9.8, 0.3, kicker.upper(), 9, GOLD_BRIGHT, True)
    rect(slide, 11.1, 0.4, 1.65, 0.34, SURFACE, LINE)
    text(slide, 11.12, 0.44, 1.6, 0.22, timing, 9, SOFT, True, align=PP_ALIGN.CENTER)
    text(slide, 0.72, 0.92, 11.9, 0.72, title, 28, INK, True, font="Aptos Display")
    line(slide, 0.72, 1.78, 12.6, 1.78, LINE, 0.8)
    line(slide, 0.72, 7.08, 12.6, 7.08, LINE, 0.8)
    text(slide, 0.72, 7.15, 7.3, 0.2, "TAKARIR  /  PRESENTASI PRODUK  /  [NAMA TIM]", 8, MUTED, True)
    text(slide, 11.8, 7.13, 0.8, 0.22, f"{number:02d} / 08", 8, MUTED, True, align=PP_ALIGN.RIGHT)
    return slide


def card(slide, x, y, w, h, title, body, accent=GOLD, label=None):
    rect(slide, x, y, w, h, SURFACE, LINE)
    rect(slide, x, y, 0.055, h, accent)
    top = y + 0.22
    if label:
        text(slide, x+0.24, top, w-0.45, 0.22, label.upper(), 8, accent, True)
        top += 0.32
    text(slide, x+0.24, top, w-0.44, 0.42, title, 16, INK, True)
    text(slide, x+0.24, top+0.53, w-0.46, h-(top-y)-0.66, body, 11, SOFT)

# 1 — Cover
s = prs.slides.add_slide(blank)
s.background.fill.solid(); s.background.fill.fore_color.rgb = rgb(BG)
rect(s, 0.0, 0.0, 0.18, 7.5, GOLD)
text(s, 0.82, 0.65, 6.5, 0.35, "PRESENTASI PRODUK  /  DURASI 10 MENIT", 10, GOLD_BRIGHT, True)
text(s, 0.82, 1.52, 7.8, 1.0, "TAKARIR", 54, INK, True, font="Aptos Display")
text(s, 0.86, 2.65, 7.1, 0.8, "Pertidaksamaan yang bisa dipahami,\nbukan sekadar dijawab.", 25, SOFT, False, font="Aptos Display")
rect(s, 0.86, 3.85, 5.6, 0.44, SURFACE, LINE)
text(s, 1.02, 3.94, 5.3, 0.22, "LINEAR  +  NILAI MUTLAK  +  VISUALISASI", 10, GOLD_BRIGHT, True)
# Abstract interval motif
line(s, 8.55, 3.55, 12.2, 3.55, LINE, 2)
line(s, 8.78, 3.55, 10.05, 3.55, GREEN, 6)
line(s, 10.8, 3.55, 12.0, 3.55, GREEN, 6)
for cx, filled in [(10.05, True), (10.8, True)]:
    c = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(cx-0.10), Inches(3.45), Inches(0.2), Inches(0.2))
    c.fill.solid(); c.fill.fore_color.rgb = rgb(GOLD if filled else BG); c.line.color.rgb = rgb(GOLD); c.line.width = Pt(1.7)
text(s, 8.55, 2.78, 3.8, 0.4, "HP = (−∞, −3] ∪ [2, ∞)", 17, INK, True, font="Aptos")
text(s, 8.55, 4.05, 3.5, 0.55, "Dari satu soal ke langkah,\ngrafik, dan garis bilangan.", 12, MUTED)
line(s, 0.86, 5.82, 12.5, 5.82, LINE, 0.8)
text(s, 0.86, 6.05, 3.0, 0.25, "DIPRESENTASIKAN OLEH", 8, GOLD, True)
text(s, 0.86, 6.36, 3.4, 0.34, "[NAMA TIM / PEMBICARA]", 13, INK, True)
text(s, 4.6, 6.05, 3.0, 0.25, "UNTUK", 8, GOLD, True)
text(s, 4.6, 6.36, 3.7, 0.34, "[NAMA KLIEN / KELAS]", 13, INK, True)
text(s, 9.0, 6.05, 3.0, 0.25, "TANGGAL", 8, GOLD, True)
text(s, 9.0, 6.36, 2.7, 0.34, "[TANGGAL PRESENTASI]", 13, INK, True)

# 2 — Problem
s = base("01  /  Konteks", "Titik rawan bukan cuma mencari jawaban akhir.", 2, "01:00")
text(s, 0.78, 2.05, 10.8, 0.42, "Saat belajar pertidaksamaan, satu langkah yang terlewat dapat mengubah seluruh himpunan solusi.", 14, SOFT)
card(s, 0.78, 2.78, 3.8, 2.35, "Tanda bisa terbalik", "Ketika membagi dengan koefisien negatif, tanda pertidaksamaan harus dibalik.", RED, "Risiko 01")
card(s, 4.77, 2.78, 3.8, 2.35, "Nilai mutlak = dua kasus", "Siswa perlu memilih irisan atau gabungan dengan tepat sesuai tanda pertidaksamaan.", GOLD, "Risiko 02")
card(s, 8.76, 2.78, 3.8, 2.35, "Batas sulit dibayangkan", "Interval, titik ujung terbuka/penuh, dan solusi tak terbatas sering membingungkan.", GREEN, "Risiko 03")
rect(s, 0.78, 5.55, 11.78, 0.82, DARK, LINE)
text(s, 1.02, 5.76, 2.0, 0.25, "KONTEKS KLIEN", 9, GOLD, True)
text(s, 3.0, 5.72, 9.2, 0.34, "[Tambahkan kebutuhan, tantangan kelas, atau tujuan organisasi yang paling relevan.]", 13, INK)

# 3 — Solution
s = base("02  /  Solusi", "Takarir menghubungkan input, alasan, dan visualisasi.", 3, "01:00")
text(s, 0.8, 2.03, 11.4, 0.35, "Satu alur kerja: masukkan soal → pahami proses → periksa hasil dari beberapa sudut.", 14, SOFT)
items = [
    (0.82, "01", "Masukkan soal", "Pilih Linear atau Nilai Mutlak; isi a, b, c, dan operator.", GOLD),
    (4.72, "02", "Selesaikan eksak", "Parsing dan validasi input; operasi pecahan memakai BigInt.", GREEN),
    (8.62, "03", "Pahami hasil", "HP, langkah, grafik fungsi, dan garis bilangan tampil bersama.", GOLD),
]
for x, n, title, body, accent in items:
    rect(s, x, 2.85, 3.52, 2.3, SURFACE, LINE)
    rect(s, x+0.24, 3.12, 0.48, 0.42, accent)
    text(s, x+0.24, 3.19, 0.48, 0.18, n, 10, BG, True, align=PP_ALIGN.CENTER)
    text(s, x+0.24, 3.78, 3.0, 0.38, title, 17, INK, True)
    text(s, x+0.24, 4.28, 3.0, 0.6, body, 11, SOFT)
line(s, 4.38, 4.00, 4.68, 4.00, GOLD, 2)
line(s, 8.28, 4.00, 8.58, 4.00, GOLD, 2)
text(s, 0.86, 5.73, 11.2, 0.48, "Nilai utama: bukan hanya ‘benar atau salah’, tetapi juga ‘mengapa hasilnya demikian’. ", 15, GOLD_BRIGHT, True)

# 4 — Flow
s = base("03  /  Alur penggunaan", "Empat langkah untuk membawa soal sampai ke pemahaman.", 4, "01:00")
steps = [
    (0.82, "Pilih mode", "Linear atau nilai mutlak"),
    (3.83, "Isi koefisien", "a, b, c, dan tanda"),
    (6.84, "Tekan Selesaikan", "Validasi dan hitung"),
    (9.85, "Bandingkan hasil", "HP, grafik, langkah"),
]
for idx, (x, title, body) in enumerate(steps, start=1):
    rect(s, x, 2.72, 2.55, 1.62, SURFACE, LINE)
    circ = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x+0.18), Inches(2.92), Inches(0.38), Inches(0.38))
    circ.fill.solid(); circ.fill.fore_color.rgb = rgb(GOLD); circ.line.color.rgb = rgb(GOLD)
    text(s, x+0.18, 3.01, 0.38, 0.14, str(idx), 9, BG, True, align=PP_ALIGN.CENTER)
    text(s, x+0.18, 3.48, 2.18, 0.3, title, 14, INK, True)
    text(s, x+0.18, 3.88, 2.18, 0.3, body, 10, MUTED)
    if idx < 4:
        line(s, x+2.58, 3.52, x+2.93, 3.52, GOLD, 1.8)
rect(s, 0.82, 4.92, 11.58, 1.0, DARK, LINE)
text(s, 1.05, 5.13, 1.65, 0.23, "FORMAT INPUT", 9, GOLD, True)
text(s, 2.8, 5.09, 9.2, 0.38, "Bilangan bulat, desimal titik/koma, dan pecahan seperti 1/2.", 14, INK)
text(s, 0.84, 6.25, 10.8, 0.28, "[Di sini Anda dapat menunjukkan tampilan halaman awal aplikasi.]", 10, MUTED, italic=True)

# 5 — Demo
s = base("04  /  Demo langsung", "Contoh: selesaikan |2x + 1| ≥ 5.", 5, "03:00")
text(s, 0.82, 2.0, 7.2, 0.34, "Buka aplikasi:  math-tim-1.vercel.app", 13, GOLD_BRIGHT, True)
# mock input card
rect(s, 0.82, 2.55, 4.45, 3.55, SURFACE, LINE)
text(s, 1.08, 2.81, 3.8, 0.26, "INPUT DEMO", 9, GOLD, True)
text(s, 1.08, 3.28, 3.7, 0.4, "|ax + b|   operator   c", 19, INK, True)
for label, value, y in [("a", "2", 3.92), ("b", "1", 4.45), ("c", "5", 4.98)]:
    text(s, 1.10, y, 0.34, 0.24, label, 11, MUTED, True)
    rect(s, 1.55, y-0.05, 1.22, 0.34, DARK, LINE)
    text(s, 1.69, y+0.01, 0.95, 0.2, value, 11, INK, True)
rect(s, 3.0, 4.47, 1.82, 0.48, GOLD, GOLD)
text(s, 3.05, 4.60, 1.72, 0.18, "≥   Lalu Selesaikan", 10, BG, True, align=PP_ALIGN.CENTER)
text(s, 1.08, 5.54, 3.8, 0.28, "Catatan: operator ≥ memakai gabungan.", 10, MUTED)
# mock result card
rect(s, 5.62, 2.55, 6.78, 3.55, DARK, LINE)
text(s, 5.9, 2.81, 5.9, 0.26, "HASIL YANG DIBAHAS", 9, GOLD, True)
text(s, 5.9, 3.23, 6.0, 0.44, "HP = (−∞, −3] atau [2, ∞)", 20, GOLD_BRIGHT, True)
text(s, 5.9, 3.86, 6.0, 0.4, "Kasus 1:  2x + 1 ≤ −5     →     x ≤ −3", 12, INK)
text(s, 5.9, 4.32, 6.0, 0.4, "Kasus 2:  2x + 1 ≥ 5       →     x ≥ 2", 12, INK)
line(s, 6.02, 5.17, 11.85, 5.17, LINE, 1)
line(s, 6.3, 5.50, 7.95, 5.50, GREEN, 5)
line(s, 9.8, 5.50, 11.5, 5.50, GREEN, 5)
for cx in [7.95, 9.8]:
    circ = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(cx-0.09), Inches(5.41), Inches(0.18), Inches(0.18))
    circ.fill.solid(); circ.fill.fore_color.rgb = rgb(GOLD); circ.line.color.rgb = rgb(GOLD)
text(s, 5.92, 5.82, 5.8, 0.22, "Tunjukkan langkah, grafik fungsi, lalu garis bilangan.", 9, MUTED)
text(s, 0.84, 6.45, 11.5, 0.25, "DEMO: [Ganti contoh bila klien memiliki soal / kebutuhan yang lebih relevan.]", 9, GOLD, True)

# 6 — Trust
s = base("05  /  Keakuratan", "Hasilnya diperiksa, termasuk kasus di tepi.", 6, "01:30")
card(s, 0.82, 2.35, 3.65, 2.25, "Pecahan tetap eksak", "Input desimal dan pecahan diproses sebagai nilai rasional, bukan dibulatkan saat menghitung HP.", GOLD, "Perhitungan")
card(s, 4.83, 2.35, 3.65, 2.25, "Kasus khusus", "Termasuk a = 0, c < 0, c = 0, HP kosong, seluruh real, dan satu titik solusi.", GREEN, "Cakupan")
card(s, 8.84, 2.35, 3.65, 2.25, "Validasi otomatis", "38 tes otomatis menguji operasi pecahan, interval, kasus khusus, dan tampilan hasil.", GOLD, "Pemeriksaan")
rect(s, 0.82, 5.05, 11.67, 0.86, DARK, LINE)
text(s, 1.08, 5.27, 2.2, 0.22, "BATASAN JUJUR", 9, GOLD, True)
text(s, 3.16, 5.23, 8.9, 0.4, "Fokus pada bentuk ax + b; bukan kalkulator ekspresi bebas seperti x².", 13, SOFT)
text(s, 0.86, 6.28, 10.8, 0.26, "[Sebutkan hasil evaluasi kelas / umpan balik jika sudah tersedia. Jangan mengarang angka.]", 10, MUTED, italic=True)

# 7 — Availability & next
s = base("06  /  Kesiapan", "Mudah diakses sekarang, bisa dikembangkan berikutnya.", 7, "01:00")
card(s, 0.82, 2.35, 5.55, 2.45, "Siap digunakan", "• Web app statis, tanpa dependensi pihak ketiga\n• Tautan HTTPS melalui Vercel\n• Tampilan responsif dan PWA\n• Bisa dibuka offline setelah pertama kali dimuat", GREEN, "Saat ini")
card(s, 6.7, 2.35, 5.55, 2.45, "Langkah berikutnya", "• Validasi dengan pengguna sasaran\n• Tambah koleksi soal sesuai kurikulum\n• Tingkatkan aksesibilitas / bahasa\n• [Prioritas spesifik klien]", GOLD, "Usulan")
rect(s, 0.82, 5.25, 11.43, 0.72, SURFACE, LINE)
text(s, 1.05, 5.46, 10.8, 0.25, "Akses demo: https://math-tim-1.vercel.app/  ·  Gunakan browser modern", 12, GOLD_BRIGHT, True)

# 8 — Close
s = base("07  /  Penutup", "Takarir membuat cara berpikir terlihat.", 8, "01:00")
text(s, 0.86, 2.24, 6.6, 1.02, "Input jelas.\nLangkah terbuka.\nHasil mudah diperiksa.", 26, INK, True, font="Aptos Display")
rect(s, 8.16, 2.22, 4.08, 2.32, SURFACE, LINE)
text(s, 8.48, 2.55, 3.4, 0.28, "KEPUTUSAN / MASUKAN", 9, GOLD, True)
text(s, 8.48, 3.05, 3.3, 0.92, "[Apa yang ingin kita sepakati atau pelajari selanjutnya?]", 16, SOFT, True)
line(s, 0.86, 4.92, 12.24, 4.92, LINE, 0.9)
text(s, 0.88, 5.25, 3.0, 0.3, "TERIMA KASIH", 12, GOLD_BRIGHT, True)
text(s, 0.88, 5.75, 6.4, 0.44, "Pertanyaan dan diskusi", 20, INK, True)
text(s, 8.16, 5.38, 3.8, 0.3, "KONTAK", 8, MUTED, True)
text(s, 8.16, 5.72, 3.9, 0.36, "[Email / WhatsApp / institusi]", 12, INK)

prs.core_properties.title = "Template Presentasi Takarir — 10 Menit"
prs.core_properties.subject = "Template presentasi aplikasi pertidaksamaan linear dan nilai mutlak"
prs.core_properties.author = "[Nama Tim]"
prs.core_properties.keywords = "Takarir, presentasi, pertidaksamaan"
prs.save(OUT)
print(OUT)
