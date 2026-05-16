const schemas = {
  users: {
    table: 'users',
    allowedFields: ['nama','email','password','role','alamat','ktp','hp','status'],
    requiredFields: ['nama','email','password']
  },
  warga: {
    table: 'warga',
    allowedFields: ['user_id','nama','nik','rt','rw','status','telepon','jenis_warga','alamat'],
    requiredFields: ['nama','nik','rt','rw']
  },
  keluarga: {
    table: 'keluarga',
    allowedFields: ['warga_id','nama','hubungan','nik','tanggal_lahir','jenis_kelamin','status_perkawinan','pekerjaan'],
    requiredFields: ['warga_id','nama']
  },
  pengumuman: {
    table: 'pengumuman',
    allowedFields: ['user_id','judul','isi','tanggal','penting','kategori','status'],
    requiredFields: ['user_id','judul','isi']
  },
  iuran: {
    table: 'iuran',
    allowedFields: ['bulan','tahun','totalTarget','terkumpul','persen','status','deskripsi'],
    requiredFields: ['bulan','tahun','totalTarget']
  },
  pembayaran_iuran: {
    table: 'pembayaran_iuran',
    allowedFields: ['iuran_id','warga_id','jumlah','tanggal_bayar','bukti_bayar','metode_bayar','status','catatan'],
    requiredFields: ['iuran_id','warga_id','jumlah','tanggal_bayar']
  },
  fasilitas: {
    table: 'fasilitas',
    allowedFields: ['nama','kondisi','kapasitas','icon','lokasi','deskripsi','biaya_pemeliharaan','tanggal_dibangun','status'],
    requiredFields: ['nama']
  },
  pengaduan: {
    table: 'pengaduan',
    allowedFields: ['user_id','judul','deskripsi','kategori','tanggal','status','pelapor','foto_bukti','tanggapan','ditanggapi_oleh','tanggal_ditanggapi'],
    requiredFields: ['user_id','judul','deskripsi']
  },
  yatim: {
    table: 'yatim',
    allowedFields: ['nama','umur','jenis_kelamin','nik','alamat','nomor_hp','bantuan','jumlah_bantuan','frekuensi','status','keterangan'],
    requiredFields: ['nama']
  },
  kontrakan: {
    table: 'kontrakan',
    allowedFields: ['alamat','pemilik','nomor_hp_pemilik','harga','status_hunian','penyewa','durasi_kontrak','tanggal_mulai','tanggal_berakhir','deskripsi','foto_rumah'],
    requiredFields: ['alamat']
  },
  umkm: {
    table: 'umkm',
    allowedFields: ['warga_id','nama_usaha','produk','kategori','deskripsi','nomor_hp','alamat','jam_operasional','foto_produk','status'],
    requiredFields: ['nama_usaha','produk']
  },
  buku_tamu: {
    table: 'buku_tamu',
    allowedFields: ['nama','alamat_asal','nomor_hp','tanggal','jam_datang','keperluan','tujuan','keterangan','status'],
    requiredFields: ['nama','tanggal','keperluan']
  },
  events: {
    table: 'events',
    allowedFields: ['judul','deskripsi','tanggal','jam_mulai','jam_selesai','lokasi','kategori','pembuat_id','status','foto_cover'],
    requiredFields: ['judul','deskripsi','tanggal']
  }
};

module.exports = schemas;
