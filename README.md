# 📄 PDF Compressor (Web App)

Aplikasi web sederhana untuk **mengompres file PDF** secara offline di browser.  
Dibuat menggunakan **HTML + JavaScript**, dengan bantuan **[pdf.js](https://mozilla.github.io/pdf.js/)** untuk merender halaman PDF dan **[jsPDF](https://github.com/parallax/jsPDF)** untuk membuat ulang file hasil kompres. Styling menggunakan **Tailwind CSS**.

---

## ✨ Fitur
- ✅ Kompres PDF langsung di browser, tanpa upload ke server (aman & privat).
- ✅ Drag & drop area untuk upload file.
- ✅ Progress bar yang jelas saat proses kompres.
- ✅ Otomatis mendukung **orientasi landscape & portrait**.
- ✅ Hasil file bisa langsung diunduh.

---

## 🚀 Demo
> [Demo](https://lyntom.github.io/pdf-compressor)

---

## 📦 Instalasi & Penggunaan

1. **Clone repo ini**
   ```bash
   git clone https://github.com/lyntom/pdf-compressor.git
   cd pdf-compressor
   ```

2. **Buka file HTML di browser**
   - Tidak perlu server tambahan, cukup buka `index.html` di browser modern (Chrome/Edge/Firefox).

---

## 🛠️ Teknologi yang digunakan
- [Tailwind CSS](https://tailwindcss.com/) → styling
- [pdf.js](https://mozilla.github.io/pdf.js/) → render halaman PDF ke canvas
- [jsPDF](https://github.com/parallax/jsPDF) → generate file PDF hasil kompres

---

## ⚠️ Catatan
- Hasil kompres **berupa gambar** di dalam PDF → teks tidak bisa dicopy lagi.
- Kompresi 100% dilakukan di browser, jadi performa tergantung device.

---

## 📜 Lisensi
MIT License — bebas digunakan, dimodifikasi, dan dibagikan.
