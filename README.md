# Sistem Report Digital

Sebuah aplikasi pelaporan digital modern yang dirancang untuk mempermudah operasional pabrik atau manufaktur dalam melaporkan deviasi proses, deviasi filling & tunnel, dan hasil sortir pemakaian pouch issue. 

Aplikasi ini menyusun format pesan laporan secara rapi dan otomatis, kemudian menyediakannya untuk dikirim langsung ke **WhatsApp** atau disalin ke **papan klip** (Clipboard).

## 🚀 Fitur Utama

- **Landing Page Menu Digital:** Navigasi cepat dan intuitif dengan visual yang jelas.
- **Form Laporan Deviasi Proses:** Formulir lengkap dengan input identitas produk (varian, pro, batch, tanki), issue, waktu, penyebab, tindakan, hasil, dan catatan.
- **Form Laporan Deviasi Filling & Tunnel:** Tab interaktif untuk membedakan Laporan Area Filling (mesin & nozzle multi-select) dan Laporan Area Tunnel/Polybag (mesin/area multi-select).
- **Form Laporan Hasil Sortir Pouch Issue:** Formulir dinamis yang menyesuaikan kemunculan isian detail kantong (pouch) berdasarkan pilihan terowongan (Tunnel E & F).
- **Integrasi Instan WhatsApp & Clipboard:** Format teks tebal/miring standar WhatsApp otomatis terbuat untuk kenyamanan berbagi.

## 🛠️ Teknologi yang Digunakan

- **Framework:** TanStack Start (React 19)
- **Routing:** TanStack Router (File-based Routing)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript 5
- **Deployment & Hosting:** Netlify

## 💻 Menjalankan Secara Lokal

1. Pasang dependensi:
   ```bash
   npm install
   ```

2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

3. Buka browser Anda di: [http://localhost:3000](http://localhost:3000)
