# PJOK Guru Pro — dikembangkan oleh MHRN

Aplikasi perangkat ajar dan administrasi untuk guru PJOK SD/SMP/SMA. Berjalan offline; data tersimpan di HP.

## Cara mendapatkan APK (tanpa Android Studio)
1. Buat akun GitHub, lalu buat repository baru (boleh private).
2. Unggah SELURUH isi folder ini (termasuk folder `.github`) ke repository.
3. Buka tab **Actions** → **Build APK PJOK Guru Pro** → **Run workflow**.
4. Setelah selesai (±5–8 menit), unduh artifact **PJOK-Guru-Pro-APK** → ekstrak → `app-debug.apk`.
5. Kirim APK ke HP, buka, izinkan "Instal dari sumber tidak dikenal", lalu instal. Mendukung Android 6.0+ (API 23).

## Cara lain
- **Android Studio**: `npm install && npm run android:add && npm run android:apk` (butuh Node 20, JDK 21, Android SDK).
- **Tanpa APK (PWA)**: unggah folder `www` ke hosting HTTPS (GitHub Pages/Netlify), buka di Chrome HP → menu ⋮ → *Tambahkan ke layar utama*.

## Ikon aplikasi
Ikon bola basket ada di folder `assets/` (`icon-only.png`, `icon-foreground.png`, `icon-background.png`) dan dipasang otomatis saat build lewat `@capacitor/assets`. Ingin ganti ikon? Timpa ketiga file PNG 1024×1024 itu.

## Catatan penting
- APK hasil workflow adalah **debug APK** (cukup untuk dipasang langsung). Untuk Play Store perlu penandatanganan rilis (keystore).
- PDF A4 dibuat dengan html2pdf.js (disalin otomatis saat build). Di HP, hasil PDF dibuka lewat menu bagikan (Simpan ke File/Drive/WhatsApp).
- **CP/TP otomatis** adalah ringkasan dan hasil generator dari pola CP per fase. Cocokkan dengan dokumen CP resmi yang berlaku, lalu sesuaikan.
- **Tombol AI** (opsional) memakai kunci API milik Anda (Profil → Pengaturan AI). Tanpa kunci, tombol "Isi otomatis" tetap menyusun langkah pembelajaran dari templat.
- Lakukan **Cadangan Data** berkala (menu Cadangan). Menghapus aplikasi/data aplikasi akan menghapus data bila belum dicadangkan.
