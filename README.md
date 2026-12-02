# PANDU-HIJAU (Prototipe Web Simulasi Awal)

Prototipe web pendukung naskah esai **Insightnovation Essay Competition (IEC) ESCAPE UI 2026** (Subtema C: Pemanfaatan Artificial Intelligence dalam Meningkatkan Kompetensi Diri dan Masyarakat).

## Fitur Prototipe
1. **Tanya-Jawab Regulasi EUDR Tertambat Pasal (Hybrid-RAG):** Menjalankan pencarian hibrida (BM25 + vektor TF-IDF kata/karakter + glosarium presisi lokal-EUDR + gerbang penolakan selektif terkalibrasi `tau = 0.193`) pada 18 klausul inti Regulasi (UE) 2023/1115 & Amandemen (UE) 2025/2650 langsung di peramban.
2. **Diagnostik Kompetensi & Modul Mikro Adaptif:** Memetakan 6 dimensi kesiapan koperasi/UMKM kopi dan menyusun rute pembelajaran mikro 5 menit secara otomatis.
3. **Transparansi Eksperimen & Simulator Ekonomi Pilot:** Menampilkan metrik eksperimen Python aktual beserta slider sensitivitas DCF/BCR 3 tahun.

## Cara Menjalankan Lokal
Cukup buka `index.html` di peramban modern, atau jalankan peladen statis ringan:
```bash
npx serve .
```

## Cara Deploy ke GitHub + Netlify
1. Inisialisasi repositori Git di folder ini lalu *push* ke GitHub (`git init && git add . && git commit -m "Initial PANDU-HIJAU PoC" && git push`).
2. Hubungkan repositori GitHub ke Netlify (atau *drag-and-drop* folder `web/` ke Netlify Drop) menggunakan berkas `netlify.toml` yang sudah tersedia.
