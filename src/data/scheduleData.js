// =======================================================
// DATA STATIS (HARDCODE) — Sumber data untuk seluruh aplikasi
// =======================================================

// 1) Data untuk Halaman Ringkasan Mata Kuliah (.map())
export const mataKuliahList = [
  {
    id: "MK001",
    nama: "Pemrograman Mobile",
    kode: "IF-401",
    sks: 3,
    dosen: "Dr. Ahmad Fauzi",
  },
  {
    id: "MK002",
    nama: "Basis Data Lanjut",
    kode: "IF-312",
    sks: 3,
    dosen: "Dr. Sari Dewi",
  },
  {
    id: "MK003",
    nama: "Kecerdasan Buatan",
    kode: "IF-405",
    sks: 3,
    dosen: "Dr. Rizal Hakim",
  },
  {
    id: "MK004",
    nama: "Jaringan Komputer",
    kode: "IF-308",
    sks: 2,
    dosen: "Dr. Putri Indah",
  },
  {
    id: "MK005",
    nama: "Rekayasa Perangkat Lunak",
    kode: "IF-402",
    sks: 3,
    dosen: "Dr. Hendra Putra",
  },
];

// 2) Data untuk Halaman Daftar Pertemuan (FlatList) — minimal 10 item
export const pertemuanList = [
  { id: "P001", matkul: "Pemrograman Mobile", pertemuanKe: 1, topik: "Pengenalan React Native", tanggal: "4 Sep 2025" },
  { id: "P002", matkul: "Basis Data Lanjut", pertemuanKe: 1, topik: "Review SQL Dasar", tanggal: "5 Sep 2025" },
  { id: "P003", matkul: "Kecerdasan Buatan", pertemuanKe: 1, topik: "Intro AI & Machine Learning", tanggal: "6 Sep 2025" },
  { id: "P004", matkul: "Pemrograman Mobile", pertemuanKe: 2, topik: "Komponen & Props", tanggal: "11 Sep 2025" },
  { id: "P005", matkul: "Jaringan Komputer", pertemuanKe: 1, topik: "Konsep Dasar Jaringan", tanggal: "12 Sep 2025" },
  { id: "P006", matkul: "Basis Data Lanjut", pertemuanKe: 2, topik: "Normalisasi Database", tanggal: "12 Sep 2025" },
  { id: "P007", matkul: "Rekayasa Perangkat Lunak", pertemuanKe: 1, topik: "Model Waterfall & Agile", tanggal: "13 Sep 2025" },
  { id: "P008", matkul: "Pemrograman Mobile", pertemuanKe: 3, topik: "State & Lifecycle", tanggal: "18 Sep 2025" },
  { id: "P009", matkul: "Kecerdasan Buatan", pertemuanKe: 2, topik: "Algoritma Searching", tanggal: "19 Sep 2025" },
  { id: "P010", matkul: "Jaringan Komputer", pertemuanKe: 2, topik: "Model OSI Layer", tanggal: "19 Sep 2025" },
  { id: "P011", matkul: "Basis Data Lanjut", pertemuanKe: 3, topik: "Transaksi & Concurrency", tanggal: "19 Sep 2025" },
  { id: "P012", matkul: "Rekayasa Perangkat Lunak", pertemuanKe: 2, topik: "Requirement Engineering", tanggal: "20 Sep 2025" },
  { id: "P013", matkul: "Pemrograman Mobile", pertemuanKe: 4, topik: "Handling Lists & Data Rendering", tanggal: "25 Sep 2025" },
  { id: "P014", matkul: "Kecerdasan Buatan", pertemuanKe: 3, topik: "Machine Learning Supervised", tanggal: "26 Sep 2025" },
  { id: "P015", matkul: "Jaringan Komputer", pertemuanKe: 3, topik: "IP Addressing & Subnetting", tanggal: "26 Sep 2025" },
  { id: "P016", matkul: "Basis Data Lanjut", pertemuanKe: 4, topik: "Query Optimization", tanggal: "26 Sep 2025" },
  { id: "P017", matkul: "Rekayasa Perangkat Lunak", pertemuanKe: 3, topik: "UML & Perancangan Sistem", tanggal: "27 Sep 2025" },
  { id: "P018", matkul: "Pemrograman Mobile", pertemuanKe: 5, topik: "Navigasi Antar Halaman", tanggal: "2 Okt 2025" },
  { id: "P019", matkul: "Kecerdasan Buatan", pertemuanKe: 4, topik: "Neural Network Dasar", tanggal: "3 Okt 2025" },
  { id: "P020", matkul: "Jaringan Komputer", pertemuanKe: 4, topik: "Routing & Switching", tanggal: "3 Okt 2025" },
];

// 3) Data untuk Halaman Jadwal per Hari (SectionList)
// Setiap section merepresentasikan satu hari, berisi array jadwal (data)
export const jadwalMingguan = [
  {
    title: "Senin",
    data: [
      { id: "S001", matkul: "Pemrograman Mobile", ruang: "Ruang A201", jamMulai: "08.00", jamSelesai: "10.30" },
      { id: "S002", matkul: "Kecerdasan Buatan", ruang: "Ruang B102", jamMulai: "13.00", jamSelesai: "15.30" },
    ],
  },
  {
    title: "Selasa",
    data: [
      { id: "S003", matkul: "Basis Data Lanjut", ruang: "Ruang C301", jamMulai: "09.00", jamSelesai: "11.30" },
      { id: "S004", matkul: "Jaringan Komputer", ruang: "Lab Jaringan", jamMulai: "13.00", jamSelesai: "14.40" },
    ],
  },
  {
    title: "Rabu",
    data: [
      { id: "S005", matkul: "Rekayasa Perangkat Lunak", ruang: "Ruang A301", jamMulai: "10.00", jamSelesai: "12.30" },
    ],
  },
];
