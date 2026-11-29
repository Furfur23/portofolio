# AGENTS.md — Aturan Pengembangan & Konsistensi Kode

## Prinsip Utama
1. **Arsitektur Tanpa Build Step**: Pertahankan vanilla HTML5, CSS3, dan ES6+ JavaScript secara terpisah (`index.html`, `style.css`, `script.js`, `tailwind.config.js`). Jangan migrasi ke Next.js, React, atau bundler berat.
2. **Zero Inline Code**: Dilarang menulis inline `<style>`, atribut `style="..."`, atau inline `<script>` di dalam `index.html`. Semua konfigurasi Tailwind wajib berada di `tailwind.config.js`.
3. **Deployment Vercel**: Setiap perubahan yang di-push ke branch `main` harus langsung siap tayang sebagai static site di `https://portofolio-rho-rosy.vercel.app/` tanpa perintah build tambahan.

## Aturan Penambahan Proyek Baru
- Data proyek dikelola secara terpusat di array `PROJECTS_DATA` pada `script.js`.
- Hanya tampilkan proyek yang sudah **selesai dan dapat diakses** (memiliki Live Demo dan/atau repo publik). Dilarang menambahkan kartu placeholder "Segera Hadir".
- Aset visual proyek disimpan di `/assets/projects/` dengan format:
  - Video preview: `.mp4` (H.264, durasi 5–8 detik, ukuran maksimal 2.5 MB, rasio 16:9).
  - Fallback / Poster / Screenshot: `.webp` (kompresi kualitas 80%, rasio 16:9).
- Jangan tambahkan tombol filter kategori sebelum jumlah proyek selesai mencapai minimal 4 proyek dengan kategori berbeda.

## Standar Performa & Aksesibilitas
- Semua tautan eksternal (`target="_blank"`) wajib menyertakan `rel="noopener noreferrer"`.
- Elemen `<video>` preview proyek wajib memiliki atribut `autoplay loop muted playsinline preload="metadata"` serta atribut `poster`.
- Gunakan semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
