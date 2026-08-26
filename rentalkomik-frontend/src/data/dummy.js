// src/data/dummy.js

// Meniru bentuk 'data' dari response GET /api/kategori
export const kategoriList = [
  { id: 1, nama_kategori: 'Action Adventure' },
  { id: 2, nama_kategori: 'Romance Drama' },
  { id: 3, nama_kategori: 'Sci-Fi' },
];

// Meniru bentuk 'data' dari response GET /api/komik
// (sudah ada nama_kategori karena backend meng-eager-load relasi kategori)
export const komikList = [
  {
    id: 1,
    judul: 'Naruto Vol. 1',
    penulis: 'Masashi Kishimoto',
    kategori_id: 1,
    nama_kategori: 'Action Adventure',
    stok: 10,
    status: 'available',
    file_pdf: null,
  },
  {
    id: 2,
    judul: 'Kimi ni Todoke Vol. 3',
    penulis: 'Karuho Shiina',
    kategori_id: 2,
    nama_kategori: 'Romance Drama',
    stok: 0,
    status: 'unavailable',
    file_pdf: null,
  },
  {
    id: 3,
    judul: 'Dr. Stone Vol. 5',
    penulis: 'Riichiro Inagaki',
    kategori_id: 3,
    nama_kategori: 'Sci-Fi',
    stok: 4,
    status: 'available',
    file_pdf: null,
  },
];

// Meniru bentuk 'data' dari response GET /api/anggota
export const anggotaList = [
  {
    id: 1,
    nama: 'Budi Santoso',
    no_hp: '081234567890',
    alamat: 'Jl. Kenanga No. 12, Jakarta',
    tanggal_daftar: '2026-01-15',
  },
  {
    id: 2,
    nama: 'Siti Aminah',
    no_hp: '081298765432',
    alamat: 'Jl. Mawar No. 5, Bandung',
    tanggal_daftar: '2026-08-19',
  },
];

// Meniru bentuk 'data' dari response GET /api/peminjaman
// (sudah ada nama_anggota & judul_komik karena backend eager-load 2 relasi)
export const peminjamanList = [
  {
    id: 1,
    nama_anggota: 'Budi Santoso',
    judul_komik: 'Naruto Vol. 1',
    tanggal_pinjam: '2026-08-15',
    tanggal_kembali: null,
    status: 'dipinjam',
  },
  {
    id: 2,
    nama_anggota: 'Siti Aminah',
    judul_komik: 'Dr. Stone Vol. 5',
    tanggal_pinjam: '2026-08-10',
    tanggal_kembali: '2026-08-17',
    status: 'dikembalikan',
  },
  {
    id: 3,
    nama_anggota: 'Budi Santoso',
    judul_komik: 'Kimi ni Todoke Vol. 3',
    tanggal_pinjam: '2026-08-01',
    tanggal_kembali: null,
    status: 'telat',
  },
];