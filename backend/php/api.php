<?php
require_once __DIR__ . '/config.php';

$action = $_GET['action'] ?? null;
$method = $_SERVER['REQUEST_METHOD'];
$input = null;

if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        $input = [];
    }
}

function getInput($key, $default = null) {
    global $input;
    return isset($input[$key]) ? $input[$key] : $default;
}

if (!$action) {
    jsonResponse(['error' => 'Parameter action diperlukan. Gunakan api.php?action=warga'], 400);
}

try {
    switch ($action) {
        case 'warga':
            $stmt = $pdo->query('SELECT id, user_id, nama, nik, rt, rw, status, telepon, jenis_warga, alamat, tanggal_daftar FROM warga ORDER BY nama');
            jsonResponse($stmt->fetchAll());
            break;

        case 'pengumuman':
            $stmt = $pdo->query('SELECT id, user_id, judul, isi, tanggal, penting, kategori, status, created_at FROM pengumuman ORDER BY created_at DESC');
            jsonResponse($stmt->fetchAll());
            break;

        case 'iuran':
            $stmt = $pdo->query('SELECT id, bulan, tahun, totalTarget, terkumpul, persen, status, deskripsi FROM iuran ORDER BY tahun DESC, FIELD(bulan, "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember")');
            jsonResponse($stmt->fetchAll());
            break;

        case 'pengaduan':
            $stmt = $pdo->query('SELECT id, user_id, judul, deskripsi, kategori, tanggal, status, pelapor FROM pengaduan ORDER BY tanggal DESC');
            jsonResponse($stmt->fetchAll());
            break;

        case 'yatim':
            $stmt = $pdo->query('SELECT id, nama, umur, jenis_kelamin, nik, alamat, nomor_hp, bantuan, jumlah_bantuan, frekuensi, status, keterangan FROM yatim ORDER BY nama');
            jsonResponse($stmt->fetchAll());
            break;

        case 'kontrakan':
            $stmt = $pdo->query('SELECT id, alamat, pemilik, nomor_hp_pemilik, harga, status_hunian, penyewa, durasi_kontrak, tanggal_mulai, tanggal_berakhir, deskripsi, foto_rumah FROM kontrakan ORDER BY id');
            jsonResponse($stmt->fetchAll());
            break;

        case 'umkm':
            $stmt = $pdo->query('SELECT id, warga_id, nama_usaha, produk, kategori, deskripsi, nomor_hp, alamat, jam_operasional, foto_produk, status FROM umkm ORDER BY nama_usaha');
            jsonResponse($stmt->fetchAll());
            break;

        case 'bukutamu':
            $stmt = $pdo->query('SELECT id, nama, alamat_asal, nomor_hp, tanggal, jam_datang, keperluan, tujuan, keterangan, status FROM buku_tamu ORDER BY tanggal DESC');
            jsonResponse($stmt->fetchAll());
            break;

        case 'events':
            $stmt = $pdo->query('SELECT id, judul, deskripsi, tanggal, jam_mulai, jam_selesai, lokasi, kategori, pembuat_id, status, foto_cover FROM events ORDER BY tanggal DESC');
            jsonResponse($stmt->fetchAll());
            break;

        case 'fasilitas':
            $stmt = $pdo->query('SELECT id, nama, kondisi, kapasitas, icon, lokasi, deskripsi, biaya_pemeliharaan, tanggal_dibangun, status FROM fasilitas ORDER BY nama');
            jsonResponse($stmt->fetchAll());
            break;

        case 'add_iuran':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan iuran'], 405);
            }
            $bulan = trim(getInput('bulan') ?? '');
            $tahun = intval(getInput('tahun') ?? 0);
            $totalTarget = floatval(getInput('totalTarget') ?? 0);
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $status = trim(getInput('status') ?? 'buka');

            if (!$bulan || $tahun <= 0) {
                jsonResponse(['error' => 'Bulan dan tahun wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO iuran (bulan, tahun, totalTarget, terkumpul, persen, status, deskripsi) VALUES (?, ?, ?, 0, 0, ?, ?)');
            $stmt->execute([$bulan, $tahun, $totalTarget, $status, $deskripsi]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'bulan' => $bulan, 'tahun' => $tahun, 'totalTarget' => $totalTarget, 'deskripsi' => $deskripsi, 'status' => $status]);
            break;

        case 'add_pembayaran':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan pembayaran iuran'], 405);
            }
            $iuran_id = getInput('iuran_id') !== null ? intval(getInput('iuran_id')) : null;
            $warga_id = getInput('warga_id') !== null ? intval(getInput('warga_id')) : null;
            $jumlah = floatval(getInput('jumlah') ?? 0);
            $tanggal_bayar = trim(getInput('tanggal_bayar') ?? date('Y-m-d'));
            $bukti_bayar = trim(getInput('bukti_bayar') ?? null);
            $metode_bayar = trim(getInput('metode_bayar') ?? 'tunai');
            $status = trim(getInput('status') ?? 'lunas');
            $catatan = trim(getInput('catatan') ?? '');

            if ($jumlah <= 0) {
                jsonResponse(['error' => 'Jumlah pembayaran harus lebih besar dari 0'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO pembayaran_iuran (iuran_id, warga_id, jumlah, tanggal_bayar, bukti_bayar, metode_bayar, status, catatan) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$iuran_id, $warga_id, $jumlah, $tanggal_bayar, $bukti_bayar, $metode_bayar, $status, $catatan]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'iuran_id' => $iuran_id, 'warga_id' => $warga_id, 'jumlah' => $jumlah, 'tanggal_bayar' => $tanggal_bayar, 'metode_bayar' => $metode_bayar, 'status' => $status]);
            break;

        case 'add_event':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan event'], 405);
            }
            $judul = trim(getInput('judul') ?? '');
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $tanggal = trim(getInput('tanggal') ?? null);
            $jam_mulai = trim(getInput('jam_mulai') ?? null);
            $jam_selesai = trim(getInput('jam_selesai') ?? null);
            $lokasi = trim(getInput('lokasi') ?? '');
            $kategori = trim(getInput('kategori') ?? '');
            $pembuat_id = getInput('pembuat_id') !== null ? intval(getInput('pembuat_id')) : null;
            $status = trim(getInput('status') ?? 'direncanakan');

            if (!$judul || !$tanggal) {
                jsonResponse(['error' => 'Judul dan tanggal event wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO events (judul, deskripsi, tanggal, jam_mulai, jam_selesai, lokasi, kategori, pembuat_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$judul, $deskripsi, $tanggal, $jam_mulai, $jam_selesai, $lokasi, $kategori, $pembuat_id, $status]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'judul' => $judul, 'deskripsi' => $deskripsi, 'tanggal' => $tanggal, 'pembuat_id' => $pembuat_id, 'status' => $status]);
            break;

        case 'add_warga':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan warga'], 405);
            }
            $nama = trim(getInput('nama') ?? '');
            $nik = trim(getInput('nik') ?? '');
            $rt = trim(getInput('rt') ?? '03');
            $rw = trim(getInput('rw') ?? '05');
            $status = trim(getInput('status') ?? '');
            $telepon = trim(getInput('telepon') ?? '');
            $jenis_warga = trim(getInput('jenis_warga') ?? 'tetap');
            $alamat = trim(getInput('alamat') ?? '');

            if (!$nama || !$nik || !$status || !$telepon) {
                jsonResponse(['error' => 'Nama, NIK, status, dan telepon wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO warga (user_id, nama, nik, rt, rw, status, telepon, jenis_warga, alamat) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([null, $nama, $nik, $rt, $rw, $status, $telepon, $jenis_warga, $alamat]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'user_id' => null, 'nama' => $nama, 'nik' => $nik, 'rt' => $rt, 'rw' => $rw, 'status' => $status, 'telepon' => $telepon, 'jenis_warga' => $jenis_warga, 'alamat' => $alamat]);
            break;

        case 'add_pengumuman':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan pengumuman'], 405);
            }
            $user_id = intval(getInput('user_id') ?? 0);
            $judul = trim(getInput('judul') ?? '');
            $isi = trim(getInput('isi') ?? '');
            $tanggal = trim(getInput('tanggal') ?? date('d F Y'));
            $penting = getInput('penting') ? 1 : 0;
            $kategori = trim(getInput('kategori') ?? 'umum');
            $status = trim(getInput('status') ?? 'dipublikasi');

            if (!$judul || !$isi) {
                jsonResponse(['error' => 'Judul dan isi pengumuman wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO pengumuman (user_id, judul, isi, tanggal, penting, kategori, status) VALUES (?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$user_id, $judul, $isi, $tanggal, $penting, $kategori, $status]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'user_id' => $user_id, 'judul' => $judul, 'isi' => $isi, 'tanggal' => $tanggal, 'penting' => $penting, 'kategori' => $kategori, 'status' => $status]);
            break;

        case 'add_fasilitas':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan fasilitas'], 405);
            }
            $nama = trim(getInput('nama') ?? '');
            $kondisi = trim(getInput('kondisi') ?? '');
            $kapasitas = intval(getInput('kapasitas') ?? 0);
            $icon = trim(getInput('icon') ?? '');
            $lokasi = trim(getInput('lokasi') ?? '');
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $biaya = floatval(getInput('biaya_pemeliharaan') ?? 0);
            $tanggal_dibangun = trim(getInput('tanggal_dibangun') ?? null);
            $status = trim(getInput('status') ?? 'aktif');

            if (!$nama || !$kondisi || !$kapasitas || !$icon) {
                jsonResponse(['error' => 'Nama, kondisi, kapasitas, dan icon wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO fasilitas (nama, kondisi, kapasitas, icon, lokasi, deskripsi, biaya_pemeliharaan, tanggal_dibangun, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$nama, $kondisi, $kapasitas, $icon, $lokasi, $deskripsi, $biaya, $tanggal_dibangun, $status]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'nama' => $nama, 'kondisi' => $kondisi, 'kapasitas' => $kapasitas, 'icon' => $icon, 'lokasi' => $lokasi, 'deskripsi' => $deskripsi, 'biaya_pemeliharaan' => $biaya, 'tanggal_dibangun' => $tanggal_dibangun, 'status' => $status]);
            break;

        case 'add_umkm':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan UMKM'], 405);
            }
            $warga_id = getInput('warga_id') !== null ? intval(getInput('warga_id')) : null;
            $nama_usaha = trim(getInput('nama_usaha') ?? '');
            $produk = trim(getInput('produk') ?? '');
            $kategori = trim(getInput('kategori') ?? 'Umum');
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $nomor_hp = trim(getInput('nomor_hp') ?? '');
            $alamat = trim(getInput('alamat') ?? '');
            $jam_operasional = trim(getInput('jam_operasional') ?? '');
            $foto_produk = trim(getInput('foto_produk') ?? '');
            $status = trim(getInput('status') ?? 'aktif');

            if (!$nama_usaha || !$produk) {
                jsonResponse(['error' => 'Nama usaha dan produk wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO umkm (warga_id, nama_usaha, produk, kategori, deskripsi, nomor_hp, alamat, jam_operasional, foto_produk, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$warga_id, $nama_usaha, $produk, $kategori, $deskripsi, $nomor_hp, $alamat, $jam_operasional, $foto_produk, $status]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'warga_id' => $warga_id, 'nama_usaha' => $nama_usaha, 'produk' => $produk, 'kategori' => $kategori, 'deskripsi' => $deskripsi, 'nomor_hp' => $nomor_hp, 'alamat' => $alamat, 'jam_operasional' => $jam_operasional, 'foto_produk' => $foto_produk, 'status' => $status]);
            break;

        case 'add_bukutamu':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan buku tamu'], 405);
            }
            $nama = trim(getInput('nama') ?? '');
            $alamat_asal = trim(getInput('alamat_asal') ?? '');
            $nomor_hp = trim(getInput('nomor_hp') ?? '');
            $tanggal = trim(getInput('tanggal') ?? '');
            $jam_datang = trim(getInput('jam_datang') ?? null);
            $keperluan = trim(getInput('keperluan') ?? '');
            $tujuan = trim(getInput('tujuan') ?? '');
            $keterangan = trim(getInput('keterangan') ?? '');
            $status = trim(getInput('status') ?? 'diterima');

            if (!$nama || !$tanggal || !$keperluan) {
                jsonResponse(['error' => 'Nama, tanggal, dan keperluan wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO buku_tamu (nama, alamat_asal, nomor_hp, tanggal, jam_datang, keperluan, tujuan, keterangan, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$nama, $alamat_asal, $nomor_hp, $tanggal, $jam_datang, $keperluan, $tujuan, $keterangan, $status]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'nama' => $nama, 'alamat_asal' => $alamat_asal, 'nomor_hp' => $nomor_hp, 'tanggal' => $tanggal, 'jam_datang' => $jam_datang, 'keperluan' => $keperluan, 'tujuan' => $tujuan, 'keterangan' => $keterangan, 'status' => $status]);
            break;

        case 'add_pengaduan':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan pengaduan'], 405);
            }
            $user_id = intval(getInput('user_id') ?? 0);
            $judul = trim(getInput('judul') ?? '');
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $kategori = trim(getInput('kategori') ?? 'umum');
            $tanggal = trim(getInput('tanggal') ?? date('d F Y'));
            $pelapor = trim(getInput('pelapor') ?? '');
            $status = trim(getInput('status') ?? 'proses');
            $foto_bukti = trim(getInput('foto_bukti') ?? null);
            $tanggapan = trim(getInput('tanggapan') ?? null);

            if (!$judul || !$deskripsi) {
                jsonResponse(['error' => 'Judul dan deskripsi wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO pengaduan (user_id, judul, deskripsi, kategori, tanggal, status, pelapor, foto_bukti, tanggapan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$user_id, $judul, $deskripsi, $kategori, $tanggal, $status, $pelapor, $foto_bukti, $tanggapan]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'user_id' => $user_id, 'judul' => $judul, 'deskripsi' => $deskripsi, 'kategori' => $kategori, 'tanggal' => $tanggal, 'status' => $status, 'pelapor' => $pelapor]);
            break;

        case 'add_yatim':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan data yatim'], 405);
            }
            $nama = trim(getInput('nama') ?? '');
            $umur = intval(getInput('umur') ?? 0);
            $jenis_kelamin = trim(getInput('jenis_kelamin') ?? null);
            $nik = trim(getInput('nik') ?? null);
            $alamat = trim(getInput('alamat') ?? '');
            $nomor_hp = trim(getInput('nomor_hp') ?? '');
            $bantuan = trim(getInput('bantuan') ?? '');
            $jumlah_bantuan = floatval(getInput('jumlah_bantuan') ?? 0);
            $frekuensi = trim(getInput('frekuensi') ?? 'Bulanan');
            $status = trim(getInput('status') ?? 'aktif');
            $keterangan = trim(getInput('keterangan') ?? '');

            if (!$nama || $umur <= 0 || !$bantuan) {
                jsonResponse(['error' => 'Nama, umur, dan bantuan wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO yatim (nama, umur, jenis_kelamin, nik, alamat, nomor_hp, bantuan, jumlah_bantuan, frekuensi, status, keterangan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$nama, $umur, $jenis_kelamin, $nik, $alamat, $nomor_hp, $bantuan, $jumlah_bantuan, $frekuensi, $status, $keterangan]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'nama' => $nama, 'umur' => $umur, 'jenis_kelamin' => $jenis_kelamin, 'nik' => $nik, 'alamat' => $alamat, 'nomor_hp' => $nomor_hp, 'bantuan' => $bantuan, 'jumlah_bantuan' => $jumlah_bantuan, 'frekuensi' => $frekuensi, 'status' => $status, 'keterangan' => $keterangan]);
            break;

        case 'add_kontrakan':
            if ($method !== 'POST') {
                jsonResponse(['error' => 'Gunakan POST untuk menambahkan kontrakan'], 405);
            }
            $alamat = trim(getInput('alamat') ?? '');
            $pemilik = trim(getInput('pemilik') ?? '');
            $nomor_hp_pemilik = trim(getInput('nomor_hp_pemilik') ?? '');
            $harga = trim(getInput('harga') ?? '');
            $status_hunian = trim(getInput('status_hunian') ?? 'kosong');
            $penyewa = trim(getInput('penyewa') ?? '');
            $durasi_kontrak = intval(getInput('durasi_kontrak') ?? 0);
            $tanggal_mulai = trim(getInput('tanggal_mulai') ?? null);
            $tanggal_berakhir = trim(getInput('tanggal_berakhir') ?? null);
            $deskripsi = trim(getInput('deskripsi') ?? '');
            $foto_rumah = trim(getInput('foto_rumah') ?? '');

            if (!$alamat || !$pemilik || !$harga) {
                jsonResponse(['error' => 'Alamat, pemilik, dan harga wajib diisi'], 400);
            }
            $stmt = $pdo->prepare('INSERT INTO kontrakan (alamat, pemilik, nomor_hp_pemilik, harga, status_hunian, penyewa, durasi_kontrak, tanggal_mulai, tanggal_berakhir, deskripsi, foto_rumah) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([$alamat, $pemilik, $nomor_hp_pemilik, $harga, $status_hunian, $penyewa, $durasi_kontrak, $tanggal_mulai, $tanggal_berakhir, $deskripsi, $foto_rumah]);
            jsonResponse(['id' => $pdo->lastInsertId(), 'alamat' => $alamat, 'pemilik' => $pemilik, 'nomor_hp_pemilik' => $nomor_hp_pemilik, 'harga' => $harga, 'status_hunian' => $status_hunian, 'penyewa' => $penyewa, 'durasi_kontrak' => $durasi_kontrak, 'tanggal_mulai' => $tanggal_mulai, 'tanggal_berakhir' => $tanggal_berakhir, 'deskripsi' => $deskripsi, 'foto_rumah' => $foto_rumah]);
            break;

        case 'update':
            if ($method !== 'POST') jsonResponse(['error' => 'Gunakan POST untuk update'], 405);
            $table = trim(getInput('table') ?? '');
            $id = intval(getInput('id') ?? 0);
            $data = getInput('data') ?? [];
            if (!$table || $id <= 0 || !is_array($data) || empty($data)) {
                jsonResponse(['error' => 'Parameter table, id, dan data wajib diisi'], 400);
            }

            // Whitelist columns per table
            $allowed = [
                'warga' => ['nama','nik','rt','rw','status','telepon','jenis_warga','alamat'],
                'pengumuman' => ['judul','isi','tanggal','penting','kategori','status'],
                'iuran' => ['bulan','tahun','totalTarget','terkumpul','persen','status','deskripsi'],
                'pengaduan' => ['judul','deskripsi','kategori','tanggal','status','pelapor','tanggapan'],
                'yatim' => ['nama','umur','jenis_kelamin','nik','alamat','nomor_hp','bantuan','jumlah_bantuan','frekuensi','status','keterangan'],
                'kontrakan' => ['alamat','pemilik','nomor_hp_pemilik','harga','status_hunian','penyewa','durasi_kontrak','tanggal_mulai','tanggal_berakhir','deskripsi','foto_rumah'],
                'umkm' => ['warga_id','nama_usaha','produk','kategori','deskripsi','nomor_hp','alamat','jam_operasional','foto_produk','status'],
                'buku_tamu' => ['nama','alamat_asal','nomor_hp','tanggal','jam_datang','keperluan','tujuan','keterangan','status'],
                'events' => ['judul','deskripsi','tanggal','jam_mulai','jam_selesai','lokasi','kategori','pembuat_id','status','foto_cover'],
                'fasilitas' => ['nama','kondisi','kapasitas','icon','lokasi','deskripsi','biaya_pemeliharaan','tanggal_dibangun','status'],
                'pembayaran_iuran' => ['iuran_id','warga_id','jumlah','tanggal_bayar','bukti_bayar','metode_bayar','status','catatan']
            ];

            if (!isset($allowed[$table])) jsonResponse(['error' => 'Tabel tidak diizinkan untuk update'], 400);
            $cols = [];
            $vals = [];
            foreach ($data as $k => $v) {
                if (in_array($k, $allowed[$table])) {
                    $cols[] = "`$k` = ?";
                    $vals[] = $v;
                }
            }
            if (empty($cols)) jsonResponse(['error' => 'Tidak ada kolom valid untuk diupdate'], 400);
            $sql = "UPDATE `$table` SET " . implode(', ', $cols) . " WHERE id = ?";
            $vals[] = $id;
            $stmt = $pdo->prepare($sql);
            $stmt->execute($vals);
            jsonResponse(['success' => true, 'id' => $id]);
            break;

        case 'delete':
            if ($method !== 'POST') jsonResponse(['error' => 'Gunakan POST untuk delete'], 405);
            $table = trim(getInput('table') ?? '');
            $id = intval(getInput('id') ?? 0);
            if (!$table || $id <= 0) jsonResponse(['error' => 'Parameter table dan id wajib diisi'], 400);
            $allowedTables = ['warga','pengumuman','iuran','pengaduan','yatim','kontrakan','umkm','buku_tamu','events','fasilitas','pembayaran_iuran','buku_tamu'];
            if (!in_array($table, $allowedTables)) jsonResponse(['error' => 'Tabel tidak diizinkan untuk delete'], 400);
            $stmt = $pdo->prepare("DELETE FROM `$table` WHERE id = ?");
            $stmt->execute([$id]);
            jsonResponse(['success' => true, 'id' => $id]);
            break;

        default:
            jsonResponse(['error' => 'Parameter action tidak valid. Gunakan salah satu: warga, pengumuman, iuran, pengaduan, yatim, kontrakan, umkm, bukutamu, events, fasilitas, add_warga, add_pengumuman, add_fasilitas, add_umkm, add_bukutamu, add_pengaduan, add_yatim, add_kontrakan'], 400);
    }
} catch (PDOException $e) {
    jsonResponse(['error' => 'Query gagal: ' . $e->getMessage()], 500);
}
