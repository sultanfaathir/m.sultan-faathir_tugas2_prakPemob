# Sistem Jadwal Kuliah — React Native (Expo)

Tugas Praktikum Pemrograman Mobile: **Handling Lists & Data Rendering**

## Fitur

1. **Halaman Ringkasan Mata Kuliah** (`src/screens/SummaryScreen.js`) — dirender menggunakan `.map()` pada array statis, dengan `key` unik per item.
2. **Halaman Daftar Pertemuan** (`src/screens/MeetingsScreen.js`) — menggunakan `FlatList` dengan 20 item, dan lengkap dengan 4 props wajib:
   - `keyExtractor`
   - `ItemSeparatorComponent`
   - `ListHeaderComponent`
   - `ListEmptyComponent`
3. **Halaman Jadwal per Hari** (`src/screens/WeeklyScheduleScreen.js`) — menggunakan `SectionList`, dikelompokkan per hari (Senin, Selasa, Rabu), dengan header seksi yang bergaya berbeda (background biru) dari item biasa.
4. Seluruh data bersumber dari array statis di `src/data/scheduleData.js` (tidak ada API/database eksternal).

Navigasi antar ketiga halaman menggunakan Bottom Tab Navigator (`@react-navigation/bottom-tabs`).

## Struktur Proyek

```
jadwal-kuliah-app/
├── App.js
├── app.json
├── package.json
└── src/
    ├── data/
    │   └── scheduleData.js       # Data statis (hardcode)
    └── screens/
        ├── SummaryScreen.js      # Halaman 1 — .map()
        ├── MeetingsScreen.js     # Halaman 2 — FlatList
        └── WeeklyScheduleScreen.js # Halaman 3 — SectionList
```

## Cara Menjalankan (Expo Go SDK 56)

Proyek ini menargetkan **Expo SDK 56**. Supaya versi setiap paket (React, React Native, React Navigation, dll) otomatis cocok dengan Expo Go di HP kamu — tanpa perlu tebak-tebak nomor versi — install semuanya lewat `expo install`, bukan `npm install` biasa.

1. Pastikan Node.js versi terbaru (≥ 20.19.4) sudah terpasang.
2. Install `expo` dulu:
   ```bash
   npm install
   ```
3. Install sisa dependency lewat Expo CLI (ini yang otomatis memilih versi yang kompatibel dengan SDK 56):
   ```bash
   npx expo install react react-native
   npx expo install @react-navigation/native @react-navigation/bottom-tabs
   npx expo install react-native-screens react-native-safe-area-context expo-status-bar
   ```
4. Jalankan proyek:
   ```bash
   npx expo start
   ```
5. Scan QR code dengan aplikasi **Expo Go** di HP kamu (pastikan Expo Go juga versi SDK 56), atau tekan `w` untuk membuka di web browser, `a` untuk Android emulator, `i` untuk iOS simulator.

> Kalau nanti Expo Go di HP kamu update ke SDK lain, ganti angka versi `"expo"` di `package.json` sesuai SDK terbaru, hapus folder `node_modules`, lalu ulangi langkah 2–3.

## Cara Mengunggah ke GitHub

```bash
cd jadwal-kuliah-app
git init
git add .
git commit -m "Tugas: Sistem Jadwal Kuliah - Handling Lists & Data Rendering"
git branch -M main
git remote add origin <URL_REPO_GITHUB_ANDA>
git push -u origin main
```

Lalu kumpulkan link repository GitHub sesuai ketentuan pengumpulan.