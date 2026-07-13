# AGENTS.md

Dokumen ini menjelaskan arsitektur, konvensi, dan keputusan penting proyek Sistem Report Digital untuk referensi AI Agent di masa mendatang.

## 📁 Struktur Direktori

```
├── src
│   ├── routes
│   │   ├── __root.tsx         # Layout utama HTML (Bahasa Indonesia/id, judul aplikasi)
│   │   ├── index.tsx          # Menu navigasi / Dashboard pelaporan
│   │   ├── deviasi-proses.tsx # Form Laporan Deviasi Proses
│   │   ├── deviasi-inline.tsx # Form Laporan Deviasi Filling & Tunnel (Interaktif dengan mode tab)
│   │   └── sortir.tsx         # Form Laporan Sortir Pouch Issue (Dinamis berdasarkan Tunnel E/F)
│   ├── router.tsx             # Pengaturan TanStack Router
│   └── styles.css             # Tailwind CSS global import dan styling dasar
├── README.md                  # Dokumentasi umum untuk pengembang manusia
└── AGENTS.md                  # Panduan AI Agent (Dokumen ini)
```

## 🏗️ Desain Sistem & Konvensi

1. **Routing Berbasis Berkas (File-based Routing):** Menggunakan TanStack Router. Berkas rute diletakkan langsung di dalam `src/routes/` demi performa yang cepat dan type-safe.
2. **Desain Komponen:** Didesain secara tunggal dan bersih di berkas rutenya masing-masing untuk kesederhanaan, performa maksimal, dan pemeliharaan yang mandiri.
3. **Kepatuhan Terhadap Desain Sumber Asli:** 
   - Antarmuka berbasis bahasa Indonesia.
   - Menggunakan warna korporat/komunikasi hijau gelap `#075e54` (mirip tema WhatsApp) dan hijau cerah `#25D366` untuk tombol utama & aksen.
   - Menyalin pesan WhatsApp lengkap dengan formatting tebal (`*`) dan miring (`_`).
   - Format tanggal hari lokal Indonesia (`Minggu`, `Senin`, dsb.) dengan tanggal otomatis hari ini terisi sejak halaman dimuat.
