-- ============================================================
-- DATABASE WARGA APP - Community Management System
-- Untuk mengelola data lingkungan RT/RW
-- ============================================================

-- Buat database
CREATE DATABASE IF NOT EXISTS warga_app;
USE warga_app;

-- ============================================================
-- TABEL: users (Autentikasi & User Management)
-- ============================================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('warga', 'pengurus', 'admin') DEFAULT 'warga',
    alamat TEXT,
    ktp VARCHAR(20) UNIQUE,
    hp VARCHAR(20),
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: warga (Data Warga/Anggota Komunitas)
-- ============================================================
CREATE TABLE warga (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    nama VARCHAR(100) NOT NULL,
    nik VARCHAR(20) UNIQUE NOT NULL,
    rt VARCHAR(10) NOT NULL,
    rw VARCHAR(10) NOT NULL,
    status VARCHAR(50),
    telepon VARCHAR(20),
    jenis_warga ENUM('tetap', 'sementara') DEFAULT 'tetap',
    alamat TEXT,
    tanggal_daftar TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_nik (nik),
    INDEX idx_rt_rw (rt, rw)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: keluarga (Struktur Keluarga)
-- ============================================================
CREATE TABLE keluarga (
    id INT AUTO_INCREMENT PRIMARY KEY,
    warga_id INT NOT NULL,
    nama VARCHAR(100) NOT NULL,
    hubungan VARCHAR(50),
    nik VARCHAR(20),
    tanggal_lahir DATE,
    jenis_kelamin ENUM('laki-laki', 'perempuan'),
    status_perkawinan VARCHAR(50),
    pekerjaan VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (warga_id) REFERENCES warga(id) ON DELETE CASCADE,
    INDEX idx_warga_id (warga_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: pengumuman (Pengumuman & Berita)
-- ============================================================
CREATE TABLE pengumuman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    judul VARCHAR(255) NOT NULL,
    isi LONGTEXT NOT NULL,
    tanggal VARCHAR(50),
    penting BOOLEAN DEFAULT FALSE,
    kategori VARCHAR(50),
    status ENUM('draft', 'dipublikasi', 'arsip') DEFAULT 'dipublikasi',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_penting (penting),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: iuran (Iuran Wajib/Kas Komunitas)
-- ============================================================
CREATE TABLE iuran (
    id INT AUTO_INCREMENT PRIMARY KEY,
    bulan VARCHAR(20) NOT NULL,
    tahun INT NOT NULL,
    totalTarget DECIMAL(15,2) NOT NULL,
    terkumpul DECIMAL(15,2) DEFAULT 0,
    persen INT DEFAULT 0,
    status ENUM('buka', 'tutup') DEFAULT 'buka',
    deskripsi TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_bulan_tahun (bulan, tahun),
    INDEX idx_tahun (tahun)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: pembayaran_iuran (Riwayat Pembayaran Iuran)
-- ============================================================
CREATE TABLE pembayaran_iuran (
    id INT AUTO_INCREMENT PRIMARY KEY,
    iuran_id INT NOT NULL,
    warga_id INT NOT NULL,
    jumlah DECIMAL(15,2) NOT NULL,
    tanggal_bayar DATE NOT NULL,
    bukti_bayar VARCHAR(255),
    metode_bayar VARCHAR(50),
    status ENUM('pending', 'lunas', 'ditolak') DEFAULT 'pending',
    catatan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (iuran_id) REFERENCES iuran(id) ON DELETE CASCADE,
    FOREIGN KEY (warga_id) REFERENCES warga(id) ON DELETE CASCADE,
    INDEX idx_warga_id (warga_id),
    INDEX idx_tanggal_bayar (tanggal_bayar),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: fasilitas (Fasilitas Umum)
-- ============================================================
CREATE TABLE fasilitas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    kondisi VARCHAR(50),
    kapasitas INT,
    icon VARCHAR(50),
    lokasi TEXT,
    deskripsi TEXT,
    biaya_pemeliharaan DECIMAL(15,2),
    tanggal_dibangun DATE,
    status ENUM('aktif', 'rusak', 'dalam_perbaikan') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: pengaduan (Pengaduan Warga)
-- ============================================================
CREATE TABLE pengaduan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    judul VARCHAR(255) NOT NULL,
    deskripsi LONGTEXT NOT NULL,
    kategori VARCHAR(50),
    tanggal VARCHAR(50),
    status ENUM('proses', 'selesai', 'ditolak') DEFAULT 'proses',
    pelapor VARCHAR(100),
    foto_bukti VARCHAR(255),
    tanggapan TEXT,
    ditanggapi_oleh INT,
    tanggal_ditanggapi DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (ditanggapi_oleh) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: yatim (Data Yatim/Penerima Bantuan)
-- ============================================================
CREATE TABLE yatim (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    umur INT,
    jenis_kelamin ENUM('laki-laki', 'perempuan'),
    nik VARCHAR(20),
    alamat TEXT,
    nomor_hp VARCHAR(20),
    bantuan VARCHAR(255),
    jumlah_bantuan DECIMAL(15,2),
    frekuensi VARCHAR(50),
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif',
    keterangan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: kontrakan (Rumah Kontrakan)
-- ============================================================
CREATE TABLE kontrakan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alamat TEXT NOT NULL,
    pemilik VARCHAR(100),
    nomor_hp_pemilik VARCHAR(20),
    harga DECIMAL(15,2),
    status_hunian ENUM('kosong', 'terisi', 'perbaikan') DEFAULT 'kosong',
    penyewa VARCHAR(100),
    durasi_kontrak INT,
    tanggal_mulai DATE,
    tanggal_berakhir DATE,
    deskripsi TEXT,
    foto_rumah VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status_hunian (status_hunian)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: umkm (UMKM - Usaha Mikro, Kecil, Menengah)
-- ============================================================
CREATE TABLE umkm (
    id INT AUTO_INCREMENT PRIMARY KEY,
    warga_id INT,
    nama_usaha VARCHAR(100) NOT NULL,
    produk TEXT NOT NULL,
    kategori VARCHAR(50),
    deskripsi TEXT,
    nomor_hp VARCHAR(20),
    alamat TEXT,
    jam_operasional VARCHAR(100),
    foto_produk VARCHAR(255),
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (warga_id) REFERENCES warga(id) ON DELETE SET NULL,
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: buku_tamu (Buku Tamu Digital)
-- ============================================================
CREATE TABLE buku_tamu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    alamat_asal TEXT,
    nomor_hp VARCHAR(20),
    tanggal DATE NOT NULL,
    jam_datang TIME,
    keperluan TEXT NOT NULL,
    tujuan VARCHAR(100),
    keterangan TEXT,
    status ENUM('diterima', 'ditolak', 'menunggu') DEFAULT 'menunggu',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: events (Event & Dokumentasi)
-- ============================================================
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NOT NULL,
    tanggal DATE NOT NULL,
    jam_mulai TIME,
    jam_selesai TIME,
    lokasi TEXT,
    kategori VARCHAR(50),
    pembuat_id INT,
    status ENUM('direncanakan', 'berlangsung', 'selesai', 'dibatalkan') DEFAULT 'direncanakan',
    foto_cover VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pembuat_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_tanggal (tanggal),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: event_dokumentasi (Foto/Dokumentasi Event)
-- ============================================================
CREATE TABLE event_dokumentasi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    deskripsi TEXT,
    uploader_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_event_id (event_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: keamanan (Jadwal & Laporan Keamanan)
-- ============================================================
CREATE TABLE keamanan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    petugas_pagi VARCHAR(100),
    petugas_sore VARCHAR(100),
    petugas_malam VARCHAR(100),
    laporan_kejadian TEXT,
    status ENUM('normal', 'ada_insiden', 'darurat') DEFAULT 'normal',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABEL: kebersihan (Jadwal & Laporan Kebersihan)
-- ============================================================
CREATE TABLE kebersihan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    petugas VARCHAR(100),
    lokasi TEXT,
    status_kebersihan ENUM('bersih', 'kurang_bersih', 'kotor') DEFAULT 'bersih',
    catatan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- DATA SAMPEL / DUMMY DATA
-- ============================================================

-- INSERT Users
INSERT INTO users (id, nama, email, password, role, alamat, ktp, hp) VALUES
(1, 'Budi Santoso', 'budi@warga.local', 'warga123', 'warga', 'Jl. Melati 10, RT 03/RW 05', '3201011003920001', '08123456789'),
(2, 'Siti Aminah', 'siti@warga.local', 'warga123', 'warga', 'Jl. Kenanga 5, RT 03/RW 05', '3201016004920002', '08129876543'),
(3, 'Pak RW', 'pengurus@rw.local', 'pengurus123', 'pengurus', 'Jl. Mawar 1, RT 03/RW 05', '3201015001900003', '08567891234'),
(4, 'Admin Sistem', 'admin@warga.local', 'admin123', 'admin', 'Jl. Flamboyan 1, RT 03/RW 05', '3201012000900004', '08999999999');

-- INSERT Warga
INSERT INTO warga (user_id, nama, nik, rt, rw, status, telepon, jenis_warga, alamat) VALUES
(1, 'Budi Santoso', '3201011003920001', '03', '05', 'Kepala Keluarga', '08123456789', 'tetap', 'Jl. Melati 10, RT 03/RW 05'),
(2, 'Siti Aminah', '3201016004920002', '03', '05', 'Istri', '08129876543', 'tetap', 'Jl. Kenanga 5, RT 03/RW 05'),
(NULL, 'Ahmad Fauzi', '3201012001950003', '03', '05', 'Kepala Keluarga', '08567891234', 'sementara', 'Jl. Anggrek 8, RT 03/RW 05'),
(3, 'Pak RW', '3201015001900003', '03', '05', 'Ketua RW', '08567891234', 'tetap', 'Jl. Mawar 1, RT 03/RW 05');

-- INSERT Keluarga
INSERT INTO keluarga (warga_id, nama, hubungan, nik, tanggal_lahir, jenis_kelamin, status_perkawinan, pekerjaan) VALUES
(1, 'Anak Budi', 'Anak', '3201011003910001', '2019-05-15', 'laki-laki', 'belum kawin', 'Pelajar'),
(1, 'Istri Budi', 'Istri', '3201016004920001', '1992-03-20', 'perempuan', 'kawin', 'Ibu Rumah Tangga'),
(2, 'Anak Siti 1', 'Anak', '3201016004910001', '2018-07-10', 'perempuan', 'belum kawin', 'Pelajar'),
(2, 'Anak Siti 2', 'Anak', '3201016004910002', '2020-11-22', 'laki-laki', 'belum kawin', 'Balita');

-- INSERT Pengumuman
INSERT INTO pengumuman (user_id, judul, isi, tanggal, penting, kategori, status) VALUES
(3, 'Kerja Bakti Mingguan', 'Sabtu, 25 Mei 2024 pukul 07.00 WIB. Semua warga wajib hadir. Bawa peralatan kebersihan sendiri.', '20 Mei 2024', TRUE, 'kegiatan', 'dipublikasi'),
(3, 'Pembayaran Iuran Bulanan', 'Iuran bulan Mei maksimal tanggal 30. Besar iuran Rp50.000/KK. Pembayaran dapat dilakukan ke Bendahara RW.', '18 Mei 2024', FALSE, 'keuangan', 'dipublikasi'),
(3, 'Rapat Warga Rutin', 'Akan diadakan rapat warga rutin pada Minggu, 2 Juni 2024 pukul 19.00 di Balai RW. Agenda: Evaluasi Kas dan Perencanaan.', '15 Mei 2024', TRUE, 'rapat', 'dipublikasi');

-- INSERT Iuran
INSERT INTO iuran (bulan, tahun, totalTarget, terkumpul, persen, status) VALUES
('Januari', 2024, 2500000, 2100000, 84, 'tutup'),
('Februari', 2024, 2500000, 2500000, 100, 'tutup'),
('Maret', 2024, 2500000, 1980000, 79, 'tutup'),
('April', 2024, 2500000, 2250000, 90, 'tutup'),
('Mei', 2024, 2500000, 1750000, 70, 'buka');

-- INSERT Pembayaran Iuran
INSERT INTO pembayaran_iuran (iuran_id, warga_id, jumlah, tanggal_bayar, metode_bayar, status) VALUES
(5, 1, 50000, '2024-05-05', 'tunai', 'lunas'),
(5, 2, 50000, '2024-05-08', 'tunai', 'lunas'),
(5, 3, 50000, '2024-05-10', 'transfer', 'lunas'),
(5, 4, 50000, '2024-05-03', 'tunai', 'lunas');

-- INSERT Fasilitas
INSERT INTO fasilitas (nama, kondisi, kapasitas, icon, lokasi, deskripsi, status) VALUES
('Masjid Al-Ikhlas', 'Baik', 200, 'fas fa-mosque', 'Pusat Lingkungan RT 03', 'Masjid utama untuk kegiatan ibadah dan pertemuan warga', 'aktif'),
('Lapangan Olahraga', 'Perlu Perbaikan', 50, 'fas fa-futbol', 'Ujung Jalan Utama', 'Lapangan untuk olahraga bersama dan kegiatan anak-anak', 'dalam_perbaikan'),
('Posyandu', 'Sangat Baik', 30, 'fas fa-hospital-user', 'Dekat Rumah Ibu Kader', 'Pos kesehatan untuk pemeriksaan warga dan balita', 'aktif'),
('Taman Bermain Anak', 'Baik', 100, 'fas fa-child', 'Tengah Lingkungan', 'Area bermain aman untuk anak-anak', 'aktif');

-- INSERT Pengaduan
INSERT INTO pengaduan (user_id, judul, deskripsi, kategori, tanggal, status, pelapor) VALUES
(1, 'Lampu Jalan Mati', 'Lampu jalan di depan rumah nomor 5 mati sejak 3 hari lalu', 'infrastruktur', '22 Mei 2024', 'proses', 'Budi'),
(2, 'Saluran Air Tersumbat', 'Saluran air di ujung jalan tersendat dan menyebabkan banjir kecil', 'saluran air', '19 Mei 2024', 'selesai', 'Siti'),
(1, 'Anjing Liar Berkeliaran', 'Ada anjing liar yang berkeliaran di malam hari dan mengganggu ketenangan', 'keamanan', '21 Mei 2024', 'proses', 'Budi');

-- INSERT Yatim
INSERT INTO yatim (nama, umur, jenis_kelamin, nik, alamat, nomor_hp, bantuan, jumlah_bantuan, frekuensi, status) VALUES
('Alya Nur', 9, 'perempuan', '3201015005130001', 'Jl. Mawar 12', '08123456789', 'Beras Bulanan', 10, 'Bulanan', 'aktif'),
('Hana Putri', 11, 'perempuan', '3201015005130002', 'Jl. Melati 15', '08129876543', 'Sembako', 50000, 'Bulanan', 'aktif'),
('Romi Abdi', 13, 'laki-laki', '3201015005130003', 'Jl. Kenanga 10', '08567891234', 'Bantuan Pendidikan', 100000, 'Setiap 3 Bulan', 'aktif');

-- INSERT Kontrakan
INSERT INTO kontrakan (alamat, pemilik, nomor_hp_pemilik, harga, status_hunian, penyewa, durasi_kontrak, tanggal_mulai, tanggal_berakhir) VALUES
('Jl. Melati 12', 'Pak Agus', '08111111111', 1200000, 'terisi', 'Keluarga Suryanto', 12, '2024-01-15', '2025-01-15'),
('Jl. Kenanga 9', 'Bu Lina', '08222222222', 1500000, 'kosong', NULL, 0, NULL, NULL),
('Jl. Anggrek 6', 'Pak Joko', '08333333333', 1000000, 'terisi', 'Keluarga Hartono', 12, '2024-03-01', '2025-03-01');

-- INSERT UMKM
INSERT INTO umkm (warga_id, nama_usaha, produk, kategori, deskripsi, nomor_hp, alamat, jam_operasional, status) VALUES
(1, 'Dapur Ibu Sari', 'Nasi Kotak, Catering', 'Kuliner', 'Menyediakan nasi kotak untuk kegiatan dan acara', '08123456789', 'Jl. Melati 10', '06.00-20.00', 'aktif'),
(4, 'Kerajinan RW 05', 'Souvenir Anyaman, Tas Tangan', 'Kerajinan', 'Memproduksi kerajinan dari bahan lokal', '08567891234', 'Jl. Mawar 1', '08.00-17.00', 'aktif'),
(2, 'Toko Kelontong Bu Siti', 'Sembako, Kebutuhan Pokok', 'Perdagangan', 'Menjual kebutuhan sehari-hari dengan harga terjangkau', '08129876543', 'Jl. Kenanga 5', '06.00-21.00', 'aktif');

-- INSERT Buku Tamu
INSERT INTO buku_tamu (nama, alamat_asal, nomor_hp, tanggal, jam_datang, keperluan, tujuan, status) VALUES
('Pak Joko', 'Jl. Kompleks 5, RT 02 RW 05', '08444444444', '2024-04-24', '10:30:00', 'Konsultasi Keamanan', 'Ketua RW', 'diterima'),
('Bu Rina', 'Jl. Perumahan 8, RT 01 RW 05', '08555555555', '2024-04-25', '14:15:00', 'Informasi Iuran', 'Bendahara', 'diterima'),
('Tamu Pemeriksa', 'Kantor Kelurahan', '08666666666', '2024-04-26', '09:00:00', 'Pemeriksaan Data Warga', 'Admin', 'menunggu');

-- INSERT Events
INSERT INTO events (judul, deskripsi, tanggal, jam_mulai, jam_selesai, lokasi, kategori, pembuat_id, status) VALUES
('Kerja Bakti Bulanan', 'Kegiatan kerja bakti membersihkan lingkungan RT 03/RW 05. Diikuti seluruh warga dan keluarga. Membawa peralatan sendiri.', '2024-04-30', '07:00:00', '10:00:00', 'Seluruh Lingkungan RT 03', 'kebersihan', 3, 'direncanakan'),
('Rapat Warga', 'Rapat bulanan untuk membahas perkembangan lingkungan, evaluasi kas, dan program-program ke depan.', '2024-05-15', '19:00:00', '21:00:00', 'Balai RW', 'rapat', 3, 'direncanakan'),
('Olahraga Bersama', 'Kegiatan olahraga bersama untuk meningkatkan silaturahmi antar warga. Akan ada pertandingan futsal dan badminton.', '2024-05-20', '16:00:00', '18:00:00', 'Lapangan Olahraga', 'olahraga', 3, 'direncanakan');

-- INSERT Keamanan
INSERT INTO keamanan (tanggal, petugas_pagi, petugas_sore, petugas_malam, laporan_kejadian, status) VALUES
('2024-05-26', 'Pak Budi', 'Pak Ahmad', 'Pak Hendra', 'Kondisi aman, tidak ada laporan kejadian', 'normal'),
('2024-05-25', 'Pak Hendra', 'Pak Budi', 'Pak Ahmad', 'Ada anjing liar berkeliaran malam hari', 'ada_insiden'),
('2024-05-24', 'Pak Ahmad', 'Pak Hendra', 'Pak Budi', 'Kondisi aman, semua tertib', 'normal');

-- INSERT Kebersihan
INSERT INTO kebersihan (tanggal, petugas, lokasi, status_kebersihan, catatan) VALUES
('2024-05-26', 'Ibu Siti', 'Jalan Utama dan Lapangan', 'bersih', 'Pembersihan rutin berjalan lancar'),
('2024-05-25', 'Ibu Rina', 'Sekitar Masjid', 'bersih', 'Area sekitar masjid telah dibersihkan'),
('2024-05-24', 'Ibu Siti', 'Taman Bermain', 'kurang_bersih', 'Perlu pembersihan tambahan di area rumput');

-- ============================================================
-- INDEX TAMBAHAN UNTUK OPTIMASI
-- ============================================================
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_warga_rt_rw ON warga(rt, rw);
CREATE INDEX idx_pengaduan_status ON pengaduan(status);
CREATE INDEX idx_events_tanggal ON events(tanggal);
CREATE INDEX idx_iuran_tahun ON iuran(tahun);
CREATE INDEX idx_pembayaran_status ON pembayaran_iuran(status);

INSERT INTO yatim (id, nama, umur, bantuan) VALUES
(1, 'Alya Nur', 9, 'Beras Bulanan'),
(2, 'Hana Putri', 11, 'Sembako');

-- Table kontrakan
CREATE TABLE kontrakan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alamat TEXT NOT NULL,
    pemilik VARCHAR(100),
    harga VARCHAR(50)
);

INSERT INTO kontrakan (id, alamat, pemilik, harga) VALUES
(1, 'Jl. Melati 12', 'Pak Agus', 'Rp 1.200.000'),
(2, 'Jl. Kenanga 9', 'Bu Lina', 'Rp 1.500.000');

-- Table umkm
CREATE TABLE umkm (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    produk VARCHAR(255)
);

INSERT INTO umkm (id, nama, produk) VALUES
(1, 'Dapur Ibu Sari', 'Nasi Kotak'),
(2, 'Kerajinan RW 05', 'Souvenir Anyaman');

-- Table bukutamu
CREATE TABLE bukutamu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    tanggal VARCHAR(50),
    keperluan TEXT
);

INSERT INTO bukutamu (id, nama, tanggal, keperluan) VALUES
(1, 'Pak Joko', '24 Apr 2026', 'Konsultasi Keamanan'),
(2, 'Bu Rina', '25 Apr 2026', 'Informasi Iuran');

-- Table events
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    tanggal DATE,
    deskripsi TEXT,
    gambar VARCHAR(255)
);

INSERT INTO events (id, judul, tanggal, deskripsi, gambar) VALUES
(1, 'Kerja Bakti Bulanan', '2026-04-30', 'Kerja bakti rutin membersihkan lingkungan RT 03/RW 05.', NULL),
(2, 'Rapat Warga', '2026-05-15', 'Rapat bulanan untuk membahas perkembangan lingkungan.', NULL);
