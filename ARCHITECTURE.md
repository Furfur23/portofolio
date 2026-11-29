# ARCHITECTURE.md — Struktur & Alur Kerja Sistem

## Struktur Direktori
- `index.html` : Struktur semantik utama & layout halaman
- `style.css` : Custom CSS properties, glassmorphism, gradient, & transisi kartu
- `tailwind.config.js` : Konfigurasi ekstensi tema Tailwind (font & palet warna brand)
- `script.js` : Data proyek (`PROJECTS_DATA`), renderer kartu modular, AOS init, & navbar scroll
- `assets/projects/` : Preview video (`.mp4`) dan poster/screenshot (`.webp`) proyek
- `AGENTS.md`, `ARCHITECTURE.md`, `SPECS.md` : Dokumentasi & aturan repo

## Pola Rendering Modular (Karya Terpilih)
- `index.html` menyediakan container `<div id="projects-grid">` di dalam `#works`.
- `script.js` membaca array `PROJECTS_DATA` dan merender elemen `<article class="project-card">` ke `#projects-grid`.
- Jika `PROJECTS_DATA.length === 1`, grid otomatis menyesuaikan tata letak menjadi kartu tunggal proporsional (`max-w-3xl mx-auto`). Ketika proyek ke-2 dst. ditambahkan, grid otomatis beralih ke layout 2 kolom (`md:grid-cols-2`).
