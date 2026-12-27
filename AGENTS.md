# AGENTS.md — portal-p2-kantah-bjm

Aturan kerja dan arah desain untuk pengembangan web **Portal P2 Kantah Kota Banjarmasin (ATR/BPN)**.

## 1. Prinsip Kode (`ponytail`)
- Tulis kode seminimal, sebersih, dan sejelas mungkin.
- Hindari over-engineering, abstraksi prematur, pola berlapis yang tidak perlu, atau kode boilerplate berlebihan.
- Jangan menambah dependensi di luar stack wajib kecuali benar-benar diperlukan dan disetujui.
- Jaga struktur file tetap ramping, modular secukupnya, dan mudah dipelihara.

## 2. Stack Wajib
- **Build & Core:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Ikon:** Lucide React
- **Animasi:** Framer Motion

## 3. Sentralisasi Data (`Single Source of Truth`)
- **Semua** data teks/konten, regulasi, tautan eksternal, informasi kontak, dan dokumen **wajib** terpusat di satu file: `src/data/siteConfig.ts`.
- Komponen UI tidak boleh menanam (*hardcode*) teks konten, URL eksternal, nomor kontak, atau daftar dokumen secara tersebar.

## 4. Arah Desain — Modern Civic-Tech (Light Mode)
- **Karakter Visual:** Segar, berdimensi, modern, namun tetap resmi dan berwibawa untuk layanan publik ATR/BPN.
- **Palet Resmi ATR/BPN:**
  - Navy Utama: `#0B3563`
  - Emas Aksen: `#F5B800`
  - Latar Putih Bersih: `#F8FAFC`
- **Komposisi & Interaksi:**
  - Gunakan tata letak **Bento Grid**, *soft glassmorphism*, *ambient shadow* yang lembut, dan mikro-interaksi halus dengan Framer Motion.
  - Hormati `prefers-reduced-motion` dan hindari animasi berlebihan yang mengganggu keterbacaan.
- **Standar Kualitas:**
  - **Mobile-first ketat** (rapi dan nyaman di layar ponsel terlebih dahulu sebelum diperluas ke tablet/desktop).
  - **Aksesibel** (HTML semantik, rasio kontras memadai, target sentuh nyaman, fokus keyboard jelas).
  - **Bebas AI slop** (hindari estetika template generik, gradien mencolok tidak relevan, kartu seragam tanpa hierarki visual, dan dekorasi tanpa fungsi).
  - Gunakan skill desain `impeccable` sebagai rujukan kualitas UI saat membangun dan meninjau tampilan.
