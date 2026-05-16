// ==================== DATA SIMULASI (Bisa diganti API nanti) ====================
const AppData = {
    users: [
        { id: 1, nama: "Budi Santoso", email: "budi@warga.local", password: "warga123", role: "warga", alamat: "Jl. Melati 10, RT 03/RW 05", ktp: "3201011003920001", hp: "08123456789" },
        { id: 2, nama: "Siti Aminah", email: "siti@warga.local", password: "warga123", role: "warga", alamat: "Jl. Kenanga 5, RT 03/RW 05", ktp: "3201016004920002", hp: "08129876543" },
        { id: 3, nama: "Pak RW", email: "pengurus@rw.local", password: "pengurus123", role: "pengurus", alamat: "Jl. Mawar 1, RT 03/RW 05", ktp: "3201015001900003", hp: "08567891234" },
    ],
    warga: [
        { id: 1, nama: "Budi Santoso", nik: "3201011003920001", rt: "03", rw: "05", status: "Kepala Keluarga", telepon: "08123456789", jenis_warga: "tetap" },
        { id: 2, nama: "Siti Aminah", nik: "3201016004920002", rt: "03", rw: "05", status: "Istri", telepon: "08129876543", jenis_warga: "tetap" },
        { id: 3, nama: "Ahmad Fauzi", nik: "3201012001950003", rt: "03", rw: "05", status: "Kepala Keluarga", telepon: "08567891234", jenis_warga: "sementara" },
    ],
    pengumuman: [
        { id: 1, judul: "Kerja Bakti Mingguan", isi: "Sabtu, 25 Mei 2024 pukul 07.00 WIB. Semua warga wajib hadir.", tanggal: "20 Mei 2024", penting: true },
        { id: 2, judul: "Pembayaran Iuran Bulanan", isi: "Iuran bulan Mei maksimal tanggal 30. Besar iuran Rp50.000/KK.", tanggal: "18 Mei 2024", penting: false },
    ],
    iuran: [
        { bulan: "Januari", totalTarget: 2500000, terkumpul: 2100000, persen: 84 },
        { bulan: "Februari", totalTarget: 2500000, terkumpul: 2500000, persen: 100 },
        { bulan: "Maret", totalTarget: 2500000, terkumpul: 1980000, persen: 79 },
    ],
    fasilitas: [
        { nama: "Masjid Al-Ikhlas", kondisi: "Baik", kapasitas: 200, icon: "fas fa-mosque" },
        { nama: "Lapangan Olahraga", kondisi: "Perlu Perbaikan", kapasitas: 50, icon: "fas fa-futbol" },
        { nama: "Posyandu", kondisi: "Sangat Baik", kapasitas: 30, icon: "fas fa-hospital-user" },
    ],
    pengaduan: [
        { id: 1, judul: "Lampu Jalan Mati", tanggal: "22 Mei 2024", status: "Proses", pelapor: "Budi" },
        { id: 2, judul: "Saluran Air Tersumbat", tanggal: "19 Mei 2024", status: "Selesai", pelapor: "Siti" },
    ],
    yatim: [
        { id: 1, nama: "Alya Nur", umur: 9, bantuan: "Beras Bulanan" },
        { id: 2, nama: "Hana Putri", umur: 11, bantuan: "Sembako" },
    ],
    kontrakan: [
        { id: 1, alamat: "Jl. Melati 12", pemilik: "Pak Agus", harga: "Rp 1.200.000" },
        { id: 2, alamat: "Jl. Kenanga 9", pemilik: "Bu Lina", harga: "Rp 1.500.000" },
    ],
    umkm: [
        { id: 1, nama: "Dapur Ibu Sari", produk: "Nasi Kotak" },
        { id: 2, nama: "Kerajinan RW 05", produk: "Souvenir Anyaman" },
    ],
    bukutamu: [
        { id: 1, nama: "Pak Joko", tanggal: "24 Apr 2026", keperluan: "Konsultasi Keamanan" },
        { id: 2, nama: "Bu Rina", tanggal: "25 Apr 2026", keperluan: "Informasi Iuran" },
    ],
    events: [
        { id: 1, judul: "Kerja Bakti Bulanan", tanggal: "2026-04-30", deskripsi: "Kerja bakti rutin membersihkan lingkungan RT 03/RW 05." },
        { id: 2, judul: "Rapat Warga", tanggal: "2026-05-15", deskripsi: "Rapat bulanan untuk membahas perkembangan lingkungan." },
    ]
};

// ==================== MODUL RENDERER (Dinamis) ====================
const Renderer = {
    // Dashboard utama (ringkasan untuk warga & pengurus)
    dashboard: () => `
        <div class="space-y-6">
            <h2 class="text-2xl font-bold text-gray-800 flex items-center gap-2"><i class="fas fa-chart-line text-emerald-600"></i> Dashboard Lingkungan</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                ${Renderer._statCard("Total Warga", AppData.warga.length, "users", "emerald")}
                ${Renderer._statCard("Pengumuman Aktif", AppData.pengumuman.length, "bullhorn", "blue")}
                ${Renderer._statCard("Iuran Bulan Ini", "Rp 2.450.000", "hand-holding-usd", "amber")}
                ${Renderer._statCard("Pengaduan Masuk", AppData.pengaduan.length, "exclamation-triangle", "rose")}
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl shadow-sm border border-purple-100">
                    <h3 class="font-semibold text-purple-700 mb-3"><i class="fas fa-bullhorn text-purple-500 mr-2"></i> Pengumuman Terbaru</h3>
                    <div class="space-y-3">
                        ${AppData.pengumuman.slice(0,3).map(p => `
                            <div class="border-l-4 ${p.penting ? 'border-red-400' : 'border-emerald-400'} pl-3 py-1 ${p.penting ? 'bg-red-50' : 'bg-emerald-50'} rounded-r-lg">
                                <p class="font-medium text-gray-800">${p.judul}</p>
                                <p class="text-xs text-gray-400">${p.tanggal}</p>
                            </div>
                        `).join('')}
                    </div>
                    <button onclick="window.app.navigateTo('pengumuman')" class="mt-4 text-sm text-purple-600 hover:underline">Lihat semua →</button>
                </div>
                <div class="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-2xl shadow-sm border border-indigo-100">
                    <h3 class="font-semibold text-indigo-700 mb-3"><i class="fas fa-chart-simple text-indigo-500 mr-2"></i> Progress Iuran Terkini</h3>
                    ${AppData.iuran.slice(0,3).map(i => `
                        <div class="mb-3">
                            <div class="flex justify-between text-sm"><span>${i.bulan}</span><span>${i.persen}%</span></div>
                            <div class="w-full bg-gray-200 rounded-full h-2"><div class="bg-gradient-to-r from-indigo-500 to-blue-500 h-2 rounded-full" style="width: ${i.persen}%"></div></div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="bg-gradient-to-r from-emerald-100 via-teal-100 to-cyan-100 rounded-2xl p-5 border border-emerald-200">
                <p class="text-gray-700"><i class="fas fa-hand-peace mr-2 text-emerald-600"></i>Yuk jaga kebersihan & keamanan lingkungan bersama-sama!</p>
            </div>
        </div>
    `,
    
    _statCard: (title, value, icon, color) => {
        const colors = { 
            emerald: { bg: "bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-100", text: "text-emerald-700", num: "text-emerald-800", iconBg: "bg-emerald-100", iconText: "text-emerald-600" },
            blue: { bg: "bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100", text: "text-blue-700", num: "text-blue-800", iconBg: "bg-blue-100", iconText: "text-blue-600" },
            amber: { bg: "bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-100", text: "text-amber-700", num: "text-amber-800", iconBg: "bg-amber-100", iconText: "text-amber-600" },
            rose: { bg: "bg-gradient-to-br from-rose-50 to-pink-50 border-rose-100", text: "text-rose-700", num: "text-rose-800", iconBg: "bg-rose-100", iconText: "text-rose-600" }
        };
        const c = colors[color];
        return `<div class="${c.bg} rounded-xl p-5 shadow-sm border flex justify-between items-center">
                    <div><p class="${c.text} text-sm">${title}</p><p class="text-2xl font-bold ${c.num}">${value}</p></div>
                    <div class="h-10 w-10 rounded-full ${c.iconBg} ${c.iconText} flex items-center justify-center"><i class="fas fa-${icon} text-lg"></i></div>
                </div>`;
    },

    // Data warga (tabel responsif)
    warga: () => `
        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-sm p-5 border border-blue-100">
            <div class="flex flex-wrap justify-between items-center mb-5"><h2 class="text-xl font-bold text-blue-800"><i class="fas fa-users mr-2 text-blue-600"></i> Data Warga RT 03</h2><button id="btnTambahWarga" onclick="window.app.openFormWarga()" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm shadow hover:from-blue-600 hover:to-indigo-700"><i class="fas fa-plus mr-1"></i>Tambah Warga</button></div>
            <div class="overflow-x-auto"><table class="min-w-full text-sm"><thead class="bg-gradient-to-r from-blue-100 to-indigo-100"><tr><th class="p-3 text-left text-blue-700">Nama</th><th class="p-3 text-left text-blue-700">NIK</th><th class="p-3 text-left text-blue-700">Status</th><th class="p-3 text-left text-blue-700">Jenis Warga</th><th class="p-3 text-left text-blue-700">Telepon</th><th class="p-3 text-center text-blue-700">Aksi</th></tr></thead><tbody>
                ${AppData.warga.map(w => `<tr class="border-b border-blue-200"><td class="p-3 font-medium">${w.nama}</td><td class="p-3 text-gray-600">${w.nik}</td><td class="p-3">${w.status}</td><td class="p-3">${w.jenis_warga === 'tetap' ? 'Warga Tetap' : 'Warga Sementara'}</td><td class="p-3">${w.telepon}</td><td class="p-3 text-center"><button onclick="window.app.hapusWarga(${w.id})" class="text-red-500 hover:text-red-700"><i class="fas fa-trash-alt"></i></button></td></tr>`).join('')}
            </tbody></table></div>
        </div>
    `,

    pengumuman: () => `
        <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-sm p-5 border border-purple-100"><h2 class="text-xl font-bold mb-4 text-purple-800"><i class="fas fa-bullhorn mr-2 text-purple-600"></i> Pengumuman Resmi</h2><div class="space-y-4">${AppData.pengumuman.map(p => `<div class="border rounded-xl p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"><div class="flex justify-between"><h3 class="font-bold text-purple-800">${p.judul}</h3><span class="text-xs text-purple-400">${p.tanggal}</span></div><p class="text-gray-600 text-sm mt-1">${p.isi}</p>${p.penting ? '<span class="inline-block mt-2 text-red-500 text-xs bg-red-50 px-2 py-1 rounded-full"><i class="fas fa-flag"></i> Penting</span>' : ''}</div>`).join('')}</div><button onclick="window.app.buatPengumuman()" class="mt-5 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-5 py-2 rounded-lg hover:from-purple-600 hover:to-pink-700">+ Buat Pengumuman Baru</button></div>
    `,

    iuran: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5"><div class="flex justify-between items-center mb-4"><h2 class="text-xl font-bold"><i class="fas fa-hand-holding-usd mr-2 text-emerald-600"></i> Laporan Iuran Wajib</h2><button onclick="window.app.openCreateIuran()" class="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm">+ Tambah Iuran</button></div><div class="space-y-4">${AppData.iuran.map(i => `<div class="flex items-center justify-between"><div><strong>${i.bulan} ${i.tahun}</strong> <small class="text-gray-500">(${i.status || 'aktif'})</small></div><div class="flex items-center gap-3"><span>Rp ${i.terkumpul.toLocaleString()} / Rp ${i.totalTarget.toLocaleString()}</span><button title="Edit" onclick="window.app.editIuran(${i.id})" class="text-blue-600 hover:text-blue-800"><i class="fas fa-edit"></i></button><button title="Hapus" onclick="window.app.hapusIuran(${i.id})" class="text-red-500 hover:text-red-700"><i class="fas fa-trash-alt"></i></button></div></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="bg-emerald-500 h-3 rounded-full" style="width: ${i.persen}%"></div></div>`).join('')}</div><div class="mt-6 p-4 bg-emerald-50 rounded-xl text-center"><p class="text-emerald-800">💡 Total Kas Saat Ini: Rp 6.580.000</p></div></div>
    `,

    fasilitas: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5">
            <div class="flex flex-wrap justify-between items-center mb-5"><h2 class="text-xl font-bold"><i class="fas fa-building mr-2 text-emerald-600"></i> Fasilitas Umum</h2><button id="btnTambahFasilitas" onclick="window.app.openFormFasilitas()" class="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm shadow hover:bg-emerald-700">+ Tambah Fasilitas</button></div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${AppData.fasilitas.map(f => `<div class="border rounded-xl p-4 flex gap-3"><div class="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xl"><i class="${f.icon}"></i></div><div><h3 class="font-bold">${f.nama}</h3><p class="text-sm">Kondisi: ${f.kondisi} | Kapasitas: ${f.kapasitas}</p></div></div>`).join('')}</div>
        </div>
    `,

    pengaduan: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5"><h2 class="text-xl font-bold mb-4"><i class="fas fa-exclamation-triangle mr-2 text-emerald-600"></i> Pengaduan Warga</h2><div class="space-y-3">${AppData.pengaduan.map(p => `<div class="flex justify-between items-center border-b pb-2"><div><p class="font-medium">${p.judul}</p><p class="text-xs text-gray-400">${p.tanggal} - Pelapor: ${p.pelapor}</p></div><span class="text-sm px-2 py-1 rounded-full ${p.status === 'Proses' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}">${p.status}</span></div>`).join('')}</div><button onclick="window.app.buatPengaduan()" class="mt-5 w-full bg-gray-800 text-white py-2 rounded-lg">+ Laporkan Pengaduan Baru</button></div>
    `,

    yatim: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5">
            <h2 class="text-xl font-bold mb-4"><i class="fas fa-child mr-2 text-emerald-600"></i> Data Yatim</h2>
            <div class="overflow-x-auto"><table class="min-w-full text-sm"><thead class="bg-gray-50"><tr><th class="p-3 text-left">Nama</th><th class="p-3 text-left">Umur</th><th class="p-3 text-left">Bantuan</th></tr></thead><tbody>${AppData.yatim.map(item => `<tr class="border-b"><td class="p-3">${item.nama}</td><td class="p-3">${item.umur} th</td><td class="p-3">${item.bantuan}</td></tr>`).join('')}</tbody></table></div>
        </div>
    `,

    kontrakan: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5">
            <h2 class="text-xl font-bold mb-4"><i class="fas fa-home mr-2 text-emerald-600"></i> Daftar Kontrakan</h2>
            <div class="overflow-x-auto"><table class="min-w-full text-sm"><thead class="bg-gray-50"><tr><th class="p-3 text-left">Alamat</th><th class="p-3 text-left">Pemilik</th><th class="p-3 text-left">Harga</th></tr></thead><tbody>${AppData.kontrakan.map(item => `<tr class="border-b"><td class="p-3">${item.alamat}</td><td class="p-3">${item.pemilik}</td><td class="p-3">${item.harga}</td></tr>`).join('')}</tbody></table></div>
        </div>
    `,

    umkm: () => `
        <div class="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-sm p-5 border border-indigo-100">
            <div class="flex flex-wrap justify-between items-center mb-5"><h2 class="text-xl font-bold text-indigo-800"><i class="fas fa-store mr-2 text-indigo-600"></i> UMKM Lokal</h2><button onclick="window.app.openFormUmkm()" class="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-lg text-sm shadow hover:from-indigo-600 hover:to-blue-700">+ Tambah UMKM</button></div>
            <div class="space-y-4">${AppData.umkm.map(item => `<div class="border rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200"><h3 class="font-semibold text-indigo-800">${item.nama}</h3><p class="text-sm text-indigo-600">Produk: ${item.produk}</p></div>`).join('')}</div>
        </div>
    `,

    bukutamu: () => `
        <div class="bg-white rounded-2xl shadow-sm p-5">
            <h2 class="text-xl font-bold mb-4"><i class="fas fa-book mr-2 text-emerald-600"></i> Buku Tamu</h2>
            <div class="overflow-x-auto"><table class="min-w-full text-sm"><thead class="bg-gray-50"><tr><th class="p-3 text-left">Nama</th><th class="p-3 text-left">Tanggal</th><th class="p-3 text-left">Keperluan</th></tr></thead><tbody>${AppData.bukutamu.map(item => `<tr class="border-b"><td class="p-3">${item.nama}</td><td class="p-3">${item.tanggal}</td><td class="p-3">${item.keperluan}</td></tr>`).join('')}</tbody></table></div>
        </div>
    `,

    event: () => `
        <div class="bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl shadow-sm p-5 border border-teal-100">
            <h2 class="text-xl font-bold mb-4 text-teal-800"><i class="fas fa-calendar-alt mr-2 text-teal-600"></i> Dokumentasi Event</h2>
            <div class="space-y-4">${AppData.events.map(event => `<div class="border rounded-xl p-4 bg-gradient-to-r from-teal-50 to-green-50 border-teal-200">${event.gambar ? `<img src="${event.gambar}" alt="${event.judul}" class="w-full h-32 object-cover rounded-lg mb-3">` : ''}<div class="flex justify-between"><h3 class="font-semibold text-teal-800">${event.judul}</h3><span class="text-xs text-teal-400">${event.tanggal}</span></div><p class="text-gray-600 text-sm mt-1">${event.deskripsi}</p></div>`).join('')}</div>
        </div>
    `,

    auth: (message = '') => `
        <div class="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold text-gray-800">Masuk ke Warga App</h1>
                <p class="text-gray-500 mt-2">Silakan masuk sebagai warga atau pengurus.</p>
            </div>
            ${message ? `<div class="mb-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 p-4">${message}</div>` : ''}
            <form id="signInForm" class="space-y-4">
                <div>
                    <label class="text-sm text-gray-600">Email</label>
                    <input id="signinEmail" type="email" class="w-full border rounded-xl px-4 py-3 mt-2" placeholder="email@contoh.com" required>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Kata Sandi</label>
                    <div class="relative mt-2">
                        <input id="signinPassword" type="password" class="w-full border rounded-xl px-4 py-3" placeholder="Masukkan kata sandi" required>
                        <button id="signinToggle" type="button" class="absolute inset-y-0 right-3 flex items-center text-gray-500 px-2">
                            <i id="signinToggleIcon" class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Login sebagai</label>
                    <select id="signinRole" class="w-full border rounded-xl px-4 py-3 mt-2">
                        <option value="warga">Warga</option>
                        <option value="pengurus">Pengurus</option>
                    </select>
                </div>
                <button type="submit" class="w-full bg-emerald-600 text-white rounded-xl py-3 font-semibold">Masuk</button>
            </form>
            <p class="text-center text-gray-500 mt-4">Belum punya akun? <button onclick="window.app.navigateTo('register')" class="text-emerald-600 font-semibold hover:underline">Daftar sekarang</button></p>
        </div>
    `,

    register: () => `
        <div class="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold text-gray-800">Daftar Akun Baru</h1>
                <p class="text-gray-500 mt-2">Buat akun warga atau pengurus.</p>
            </div>
            <form id="signUpForm" class="space-y-4">
                <div>
                    <label class="text-sm text-gray-600">Nama Lengkap</label>
                    <input id="signupName" type="text" class="w-full border rounded-xl px-4 py-3 mt-2" placeholder="Nama Anda" required>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Email</label>
                    <input id="signupEmail" type="email" class="w-full border rounded-xl px-4 py-3 mt-2" placeholder="email@contoh.com" required>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Kata Sandi</label>
                    <div class="relative mt-2">
                        <input id="signupPassword" type="password" class="w-full border rounded-xl px-4 py-3" placeholder="Buat kata sandi" required>
                        <button id="signupToggle" type="button" class="absolute inset-y-0 right-3 flex items-center text-gray-500 px-2">
                            <i id="signupToggleIcon" class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Daftar sebagai</label>
                    <select id="signupRole" class="w-full border rounded-xl px-4 py-3 mt-2">
                        <option value="warga">Warga</option>
                        <option value="pengurus">Pengurus</option>
                    </select>
                </div>
                <button type="submit" class="w-full bg-emerald-600 text-white rounded-xl py-3 font-semibold">Daftar</button>
            </form>
            <p class="text-center text-gray-500 mt-4">Sudah punya akun? <button onclick="window.app.navigateTo('auth')" class="text-emerald-600 font-semibold hover:underline">Masuk di sini</button></p>
        </div>
    `,

    // Modal content helper
    modalTambahWarga: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Warga Baru</h3><form id="formWargaModal"><input type="text" placeholder="Nama Lengkap" class="w-full border rounded-lg p-2 mb-2"><input type="text" placeholder="NIK" class="w-full border rounded-lg p-2 mb-2"><input type="text" placeholder="Status (Kepala Keluarga, Istri, dll)" class="w-full border rounded-lg p-2 mb-2"><select class="w-full border rounded-lg p-2 mb-2"><option value="">Pilih Jenis Warga</option><option value="tetap">Warga Tetap</option><option value="sementara">Warga Sementara (Pengontrak)</option></select><input type="tel" placeholder="Telepon" class="w-full border rounded-lg p-2 mb-4"><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan</button></form></div>
    `,
    modalPengumuman: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Buat Pengumuman</h3><form id="formPengumumanModal"><input type="text" placeholder="Judul" class="w-full border rounded-lg p-2 mb-2"><textarea placeholder="Isi Pengumuman" rows="3" class="w-full border rounded-lg p-2 mb-2"></textarea><label class="flex items-center gap-2 mb-4"><input type="checkbox"> Tandai Penting</label><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Publikasikan</button></form></div>
    `,
    modalIuran: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Pembayaran Iuran</h3><form id="formIuranModal" class="space-y-3">
            <div>
                <label class="text-sm text-gray-600">Nama Warga</label>
                <select id="iuranNamaWarga" class="w-full border rounded-lg px-3 py-2 mt-1" required>
                    <option value="">Pilih Warga</option>
                    <option value="Budi Santoso">Budi Santoso</option>
                    <option value="Siti Aminah">Siti Aminah</option>
                    <option value="Ahmad Fauzi">Ahmad Fauzi</option>
                </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div>
                    <label class="text-sm text-gray-600">Bulan</label>
                    <select id="iuranBulan" class="w-full border rounded-lg px-3 py-2 mt-1" required>
                        <option value="">Pilih Bulan</option>
                        <option value="Januari">Januari</option>
                        <option value="Februari">Februari</option>
                        <option value="Maret">Maret</option>
                        <option value="April">April</option>
                        <option value="Mei">Mei</option>
                        <option value="Juni">Juni</option>
                        <option value="Juli">Juli</option>
                        <option value="Agustus">Agustus</option>
                        <option value="September">September</option>
                        <option value="Oktober">Oktober</option>
                        <option value="November">November</option>
                        <option value="Desember">Desember</option>
                    </select>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Tahun</label>
                    <select id="iuranTahun" class="w-full border rounded-lg px-3 py-2 mt-1" required>
                        <option value="">Pilih Tahun</option>
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="text-sm text-gray-600">Nominal Pembayaran (Rp)</label>
                <input id="iuranNominal" type="number" class="w-full border rounded-lg px-3 py-2 mt-1" placeholder="Misal: 50000" min="0" required>
            </div>
            <div>
                <label class="text-sm text-gray-600">Metode Pembayaran</label>
                <div class="flex gap-3 mt-2">
                    <label class="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="iuranMetode" value="Tunai" required> <span class="text-sm">Tunai</span>
                    </label>
                    <label class="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="iuranMetode" value="Transfer"> <span class="text-sm">Transfer</span>
                    </label>
                </div>
            </div>
            <button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold">Simpan Pembayaran</button>
        </form></div>
    `,
    modalBuatIuran: (data = {}) => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Buat Iuran Baru</h3>
            <form id="formBuatIuran">
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="text-sm text-gray-600">Bulan</label>
                        <select id="buatIuranBulan" class="w-full border rounded-lg px-3 py-2 mt-1" required>
                            <option value="">Pilih Bulan</option>
                            ${['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'].map(m => `<option value="${m}" ${data.bulan===m? 'selected':''}>${m}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="text-sm text-gray-600">Tahun</label>
                        <input id="buatIuranTahun" type="number" min="2020" class="w-full border rounded-lg px-3 py-2 mt-1" value="${data.tahun || new Date().getFullYear()}" required>
                    </div>
                </div>
                <div class="mt-3">
                    <label class="text-sm text-gray-600">Target Total (Rp)</label>
                    <input id="buatIuranTotal" type="number" class="w-full border rounded-lg px-3 py-2 mt-1" value="${data.totalTarget||0}" required>
                </div>
                <div class="mt-3">
                    <label class="text-sm text-gray-600">Deskripsi</label>
                    <textarea id="buatIuranDeskripsi" class="w-full border rounded-lg px-3 py-2 mt-1">${data.deskripsi||''}</textarea>
                </div>
                <div class="mt-4"><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan Iuran</button></div>
            </form>
        </div>
    `,
    modalPengaduan: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Lapor Pengaduan Baru</h3><form id="formPengaduanModal"><input type="text" placeholder="Judul Pengaduan" class="w-full border rounded-lg p-2 mb-2" required><textarea placeholder="Deskripsi masalah" rows="4" class="w-full border rounded-lg p-2 mb-2" required></textarea><input type="text" placeholder="Nama Pelapor" class="w-full border rounded-lg p-2 mb-4"><button type="submit" class="w-full bg-gray-800 text-white py-2 rounded-lg">Kirim Pengaduan</button></form></div>
    `,
    modalBukuTamu: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Buku Tamu</h3><form id="formBukuTamuModal"><input type="text" placeholder="Nama Tamu" class="w-full border rounded-lg p-2 mb-2" required><input type="date" class="w-full border rounded-lg p-2 mb-2" required><textarea placeholder="Keperluan" rows="3" class="w-full border rounded-lg p-2 mb-4" required></textarea><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan Tamu</button></form></div>
    `,
    modalYatim: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Data Yatim</h3><form id="formYatimModal"><input type="text" placeholder="Nama Anak Yatim" class="w-full border rounded-lg p-2 mb-2" required><input type="number" placeholder="Umur" min="1" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Bantuan yang Diberikan" class="w-full border rounded-lg p-2 mb-4" required><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan Data</button></form></div>
    `,
    modalKontrakan: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Daftar Kontrakan</h3><form id="formKontrakanModal"><input type="text" placeholder="Alamat Kontrakan" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Nama Pemilik" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Harga Sewa" class="w-full border rounded-lg p-2 mb-4" required><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan Kontrakan</button></form></div>
    `,
    modalFasilitas: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah Fasilitas Umum</h3><form id="formFasilitasModal"><input type="text" placeholder="Nama Fasilitas" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Icon Font Awesome (contoh: fas fa-mosque)" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Kondisi" class="w-full border rounded-lg p-2 mb-2" required><input type="number" placeholder="Kapasitas" min="1" class="w-full border rounded-lg p-2 mb-4" required><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan Fasilitas</button></form></div>
    `,
    modalUmkm: () => `
        <div class="p-5"><h3 class="text-xl font-bold mb-3">Tambah UMKM</h3><form id="formUmkmModal"><input type="text" placeholder="Nama UMKM" class="w-full border rounded-lg p-2 mb-2" required><input type="text" placeholder="Produk Utama" class="w-full border rounded-lg p-2 mb-4" required><button type="submit" class="w-full bg-emerald-600 text-white py-2 rounded-lg">Simpan UMKM</button></form></div>
    `
};

// ==================== APP CONTROLLER (Module utama) ====================
class AppController {
    constructor() {
        this.users = this.loadSavedUsers();
        this.currentNav = "auth";
        this.user = this.loadUser();
        this.apiUrl = 'http://localhost:3000/api';
        this.loadedData = {};
        this.initEventListeners();
        if (this.user) {
            this.currentNav = "dashboard";
            this.updateUIState();
            this.loadContent("dashboard");
        } else {
            this.updateUIState();
            this.loadContent("auth");
        }
    }

    loadSavedUsers() {
        const saved = localStorage.getItem("wargaAppUsers");
        return saved ? JSON.parse(saved) : AppData.users;
    }

    saveUsers() {
        localStorage.setItem("wargaAppUsers", JSON.stringify(this.users));
    }

    loadUser() {
        const saved = localStorage.getItem("wargaAppUser");
        return saved ? JSON.parse(saved) : null;
    }

    saveUser(user) {
        if (user) localStorage.setItem("wargaAppUser", JSON.stringify(user));
        else localStorage.removeItem("wargaAppUser");
    }

    initEventListeners() {
        document.querySelectorAll("[data-nav]").forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const nav = link.getAttribute("data-nav");
                this.navigateTo(nav);
            });
        });
        const menuBtn = document.getElementById("mobileMenuBtn");
        const sidebar = document.getElementById("sidebar");
        if(menuBtn) menuBtn.onclick = () => sidebar.classList.toggle("-translate-x-full");

        // Settings sidebar
        const settingsBtn = document.getElementById("settingsBtn");
        const closeSettingsBtn = document.getElementById("closeSettingsBtn");
        const settingsSidebar = document.getElementById("settingsSidebar");
        if(settingsBtn) settingsBtn.onclick = () => {
            settingsSidebar.classList.toggle("translate-x-full");
            this.loadProfileData();
        };
        if(closeSettingsBtn) closeSettingsBtn.onclick = () => settingsSidebar.classList.add("translate-x-full");

        // Profile form
        const profileForm = document.getElementById("profileForm");
        if(profileForm) profileForm.addEventListener("submit", (e) => {
            e.preventDefault();
            this.saveProfile();
        });

        // Password form
        const passwordForm = document.getElementById("passwordForm");
        if(passwordForm) passwordForm.addEventListener("submit", (e) => {
            e.preventDefault();
            this.changePassword();
        });

        // Event sidebar
        const eventBtn = document.querySelector("[data-nav='event']");
        const closeEventBtn = document.getElementById("closeEventBtn");
        const eventSidebar = document.getElementById("eventSidebar");
        if(eventBtn) eventBtn.onclick = () => {
            if (!this.user) return this.navigateTo("auth");
            eventSidebar.classList.toggle("translate-x-full");
            this.loadEventList();
            this.checkPengurusAccess();
        };
        if(closeEventBtn) closeEventBtn.onclick = () => eventSidebar.classList.add("translate-x-full");

        // Event form
        const eventForm = document.getElementById("eventForm");
        if(eventForm) eventForm.addEventListener("submit", (e) => {
            e.preventDefault();
            this.addEvent();
        });
    }

    async fetchApi(action) {
        const resourceMap = {
            warga: 'warga',
            pengumuman: 'pengumuman',
            iuran: 'iuran',
            pengaduan: 'pengaduan',
            fasilitas: 'fasilitas',
            yatim: 'yatim',
            kontrakan: 'kontrakan',
            umkm: 'umkm',
            bukutamu: 'buku_tamu',
            events: 'events'
        };
        const resource = resourceMap[action];
        if (!resource) {
            console.warn(`Resource API tidak ditemukan untuk action: ${action}`);
            return null;
        }

        try {
            const response = await fetch(`${this.apiUrl}/${resource}`);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} ${response.statusText}`);
            }
            const data = await response.json();
            if (data && data.error) {
                throw new Error(data.error);
            }
            return data;
        } catch (error) {
            console.error(`API fetch gagal untuk ${action}:`, error);
            return null;
        }
    }

    async postApi(action, payload) {
        let url = this.apiUrl;
        let method = 'POST';
        let body = null;

        switch (action) {
            case 'add_warga':
                url += '/warga';
                body = payload;
                break;
            case 'add_pengumuman':
                url += '/pengumuman';
                body = payload;
                break;
            case 'add_fasilitas':
                url += '/fasilitas';
                body = payload;
                break;
            case 'add_umkm':
                url += '/umkm';
                body = payload;
                break;
            case 'add_bukutamu':
                url += '/buku_tamu';
                body = payload;
                break;
            case 'add_pengaduan':
                url += '/pengaduan';
                body = payload;
                break;
            case 'add_yatim':
                url += '/yatim';
                body = payload;
                break;
            case 'add_kontrakan':
                url += '/kontrakan';
                body = payload;
                break;
            case 'add_iuran':
                url += '/iuran';
                body = payload;
                break;
            case 'add_pembayaran':
                url += '/pembayaran_iuran';
                body = payload;
                break;
            case 'add_event':
                url += '/events';
                body = payload;
                break;
            case 'update':
                if (!payload || !payload.table || !payload.id) {
                    throw new Error('Payload update tidak lengkap');
                }
                url += `/${payload.table}/${payload.id}`;
                method = 'PUT';
                body = payload.data;
                break;
            case 'delete':
                if (!payload || !payload.table || !payload.id) {
                    throw new Error('Payload delete tidak lengkap');
                }
                url += `/${payload.table}/${payload.id}`;
                method = 'DELETE';
                break;
            default:
                console.warn(`Action API tidak dikenali: ${action}`);
                return null;
        }

        try {
            const options = { method, headers: { 'Content-Type': 'application/json' } };
            if (body !== null) {
                options.body = JSON.stringify(body);
            }
            const response = await fetch(url, options);
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP ${response.status} ${response.statusText} - ${errorText}`);
            }
            if (response.status === 204) return { success: true };
            const data = await response.json();
            if (data && data.error) {
                throw new Error(data.error);
            }
            return data;
        } catch (error) {
            console.error(`API POST gagal untuk ${action}:`, error);
            return null;
        }
    }

    async loadData(page) {
        const pageActions = {
            dashboard: ['warga', 'pengumuman', 'iuran', 'pengaduan'],
            warga: ['warga'],
            pengumuman: ['pengumuman'],
            iuran: ['iuran'],
            pengaduan: ['pengaduan'],
            fasilitas: ['fasilitas'],
            yatim: ['yatim'],
            kontrakan: ['kontrakan'],
            umkm: ['umkm'],
            bukutamu: ['bukutamu'],
            event: ['events']
        };

        const actions = pageActions[page] || [];
        if (!actions.length) return;

        const missing = actions.filter(action => !this.loadedData[action]);
        if (!missing.length) return;

        const results = await Promise.all(missing.map(action => this.fetchApi(action).then(data => ({ action, data }))));
        results.forEach(({ action, data }) => {
            if (Array.isArray(data)) {
                AppData[action] = data;
                this.loadedData[action] = true;
            } else {
                console.warn(`Tidak memuat ${action} karena API gagal atau data tidak valid.`);
            }
        });
    }

    async navigateTo(page) {
        if (!this.user && page !== "auth" && page !== "register") {
            page = "auth";
        }
        this.currentNav = page;
        await this.loadContent(page);
        const sidebar = document.getElementById("sidebar");
        if(window.innerWidth < 768) sidebar.classList.add("-translate-x-full");
        document.querySelectorAll("[data-nav]").forEach(link => {
            const isActive = link.getAttribute("data-nav") === page;
            link.classList.toggle("bg-emerald-50", isActive);
            link.classList.toggle("text-emerald-700", isActive);
            link.classList.toggle("text-gray-600", !isActive);
        });
    }

    async loadContent(page) {
        const contentDiv = document.getElementById("mainContent");
        if (page === "auth") {
            contentDiv.innerHTML = Renderer.auth();
        } else if (page === "register") {
            contentDiv.innerHTML = Renderer.register();
        } else if (!this.user) {
            contentDiv.innerHTML = Renderer.auth();
        } else {
            await this.loadData(page);
            await this.loadPageHtml(page, contentDiv);
        }
        this.attachPageEvents(page);
    }

    async loadPageHtml(page, contentDiv) {
        if (Renderer[page]) {
            contentDiv.innerHTML = Renderer[page]();
            return;
        }

        const path = `pages/${page}.html`;
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error("Not found");
            contentDiv.innerHTML = await response.text();
        } catch (error) {
            contentDiv.innerHTML = `<div class='bg-red-50 p-5 rounded-xl'>Gagal memuat halaman "${page}". Pastikan file ${path} tersedia.</div>`;
        }
    }

    attachPageEvents(page) {
        if (page === "auth") {
            document.getElementById("signInForm")?.addEventListener("submit", (e) => {
                e.preventDefault();
                this.signIn();
            });
            this.setupPasswordToggle("signinPassword", "signinToggle", "signinToggleIcon");
        }
        if (page === "register") {
            document.getElementById("signUpForm")?.addEventListener("submit", (e) => {
                e.preventDefault();
                this.signUp();
            });
            this.setupPasswordToggle("signupPassword", "signupToggle", "signupToggleIcon");
        }
        this.applyRoleRestrictions(page);
    }

    setupPasswordToggle(inputId, buttonId, iconId) {
        const input = document.getElementById(inputId);
        const button = document.getElementById(buttonId);
        const icon = document.getElementById(iconId);
        if (!input || !button || !icon) return;
        button.onclick = () => {
            const isHidden = input.type === "password";
            input.type = isHidden ? "text" : "password";
            icon.classList.toggle("fa-eye");
            icon.classList.toggle("fa-eye-slash");
        };
    }

    updateUIState() {
        const greeting = document.getElementById("userGreeting");
        const topActions = document.getElementById("topActions");
        const sidebar = document.getElementById("sidebar");
        if (this.user) {
            if (greeting) greeting.textContent = `${this.user.nama}`;
            if (topActions) topActions.innerHTML = `<button onclick="window.app.signOut()" class="bg-red-500 text-white px-4 py-2 rounded-lg text-sm">Keluar</button>`;
            if (sidebar) {
                sidebar.classList.remove("opacity-50", "pointer-events-none");
            }
            this.updateSidebarUser();
        } else {
            if (greeting) greeting.textContent = "Warga & Pengurus";
            if (topActions) topActions.innerHTML = "";
            if (sidebar) {
                sidebar.classList.add("opacity-50", "pointer-events-none");
            }
        }
    }

    async signIn() {
        const email = document.getElementById("signinEmail")?.value.trim();
        const password = document.getElementById("signinPassword")?.value;
        const role = document.getElementById("signinRole")?.value;
        if (!email || !password) return alert("Lengkapi email dan kata sandi.");
        const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role);
        if (!user) {
            return alert("Email, kata sandi, atau peran tidak cocok.");
        }
        this.user = { id: user.id, nama: user.nama, email: user.email, role: user.role, alamat: user.alamat, ktp: user.ktp, hp: user.hp, password: user.password };
        this.saveUser(this.user);
        this.currentNav = "dashboard";
        this.updateUIState();
        await this.loadContent("dashboard");
    }

    async signUp() {
        const name = document.getElementById("signupName")?.value.trim();
        const email = document.getElementById("signupEmail")?.value.trim();
        const password = document.getElementById("signupPassword")?.value;
        const role = document.getElementById("signupRole")?.value;
        if (!name || !email || !password) return alert("Lengkapi semua data pendaftaran.");
        if (this.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            return alert("Email sudah terdaftar. Silakan gunakan email lain atau masuk.");
        }
        const newUser = { id: Date.now(), nama: name, email, password, role };
        this.users.push(newUser);
        this.saveUsers();
        this.user = { id: newUser.id, nama: newUser.nama, email: newUser.email, role: newUser.role };
        this.saveUser(this.user);
        this.currentNav = "dashboard";
        this.updateUIState();
        await this.loadContent("dashboard");
        alert("Registrasi berhasil! Anda sekarang masuk.");
    }

    signOut() {
        this.user = null;
        this.saveUser(null);
        this.currentNav = "auth";
        this.updateUIState();
        this.loadContent("auth");
    }

    userIsPengurus() {
        return this.user && this.user.role === "pengurus";
    }

    applyRoleRestrictions(page) {
        if (!this.user) return;
        const isPengurus = this.userIsPengurus();
        if (page === "warga") {
            const btn = document.getElementById("btnTambahWarga");
            if (btn && !isPengurus) {
                btn.disabled = true;
                btn.classList.add("opacity-50", "pointer-events-none");
                btn.textContent = "Hanya pengurus yang dapat menambah";
            }
        }
        if (page === "pengumuman") {
            const btn = document.getElementById("btnBuatPengumuman");
            if (btn && !isPengurus) {
                btn.disabled = true;
                btn.classList.add("opacity-50", "pointer-events-none");
                btn.textContent = "Hanya pengurus yang dapat menambah";
            }
        }
        if (page === "fasilitas") {
            const btn = document.getElementById("btnTambahFasilitas");
            if (btn && !isPengurus) {
                btn.disabled = true;
                btn.classList.add("opacity-50", "pointer-events-none");
                btn.textContent = "Hanya pengurus yang dapat menambah";
            }
        }
    }

    async openFormWarga() {
        if (!this.user) return this.navigateTo("auth");
        if (!this.userIsPengurus()) return alert("Hanya pengurus yang dapat menambahkan warga.");
        this._showModal(Renderer.modalTambahWarga());
        document.getElementById("formWargaModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const nama = form.querySelector("input[placeholder='Nama Lengkap']")?.value.trim();
            const nik = form.querySelector("input[placeholder='NIK']")?.value.trim();
            const status = form.querySelector("input[placeholder='Status (Kepala Keluarga, Istri, dll)']")?.value.trim();
            const jenis = form.querySelector("select")?.value;
            const telepon = form.querySelector("input[type='tel']")?.value.trim();
            if (!nama || !nik || !status || !jenis || !telepon) {
                return alert("Lengkapi semua field warga.");
            }
            const payload = { nama, nik, rt: "03", rw: "05", status, telepon, jenis_warga: jenis, alamat: "" };
            const created = await this.postApi('add_warga', payload);
            if (created && created.id) {
                AppData.warga.push(created);
            } else {
                AppData.warga.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Data disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "warga") await this.loadContent("warga");
        });
    }
    async buatPengumuman() {
        if (!this.user) return this.navigateTo("auth");
        if (!this.userIsPengurus()) return alert("Hanya pengurus yang dapat membuat pengumuman.");
        this._showModal(Renderer.modalPengumuman());
        document.getElementById("formPengumumanModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const judul = form.querySelector("input[placeholder='Judul']")?.value.trim();
            const isi = form.querySelector("textarea[placeholder='Isi Pengumuman']")?.value.trim();
            const penting = form.querySelector("input[type='checkbox']")?.checked ? 1 : 0;
            if (!judul || !isi) return alert("Judul dan isi pengumuman harus diisi.");
            const payload = { user_id: this.user.id, judul, isi, tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }), penting, kategori: 'umum', status: 'dipublikasi' };
            const created = await this.postApi('add_pengumuman', payload);
            if (created && created.id) {
                AppData.pengumuman.unshift(created);
            } else {
                AppData.pengumuman.unshift({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Pengumuman disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "pengumuman") await this.loadContent("pengumuman");
        });
    }
    async openFormFasilitas() {
        if (!this.user) return this.navigateTo("auth");
        if (!this.userIsPengurus()) return alert("Hanya pengurus yang dapat menambahkan fasilitas.");
        this._showModal(Renderer.modalFasilitas());
        document.getElementById("formFasilitasModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const nama = form.querySelector("input[placeholder='Nama Fasilitas']")?.value.trim();
            const icon = form.querySelector("input[placeholder='Icon Font Awesome (contoh: fas fa-mosque)']")?.value.trim();
            const kondisi = form.querySelector("input[placeholder='Kondisi']")?.value.trim();
            const kapasitas = parseInt(form.querySelector("input[type='number']")?.value, 10) || 0;
            if (!nama || !icon || !kondisi || kapasitas <= 0) return alert("Lengkapi semua field fasilitas.");
            const payload = { nama, kondisi, kapasitas, icon, lokasi: '', deskripsi: '', biaya_pemeliharaan: 0, tanggal_dibangun: null, status: 'aktif' };
            const created = await this.postApi('add_fasilitas', payload);
            if (created && created.id) {
                AppData.fasilitas.push(created);
            } else {
                AppData.fasilitas.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Fasilitas disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "fasilitas") await this.loadContent("fasilitas");
        });
    }
    async openFormUmkm() {
        if (!this.user) return this.navigateTo("auth");
        this._showModal(Renderer.modalUmkm());
        document.getElementById("formUmkmModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const nama_usaha = form.querySelector("input[placeholder='Nama UMKM']")?.value.trim();
            const produk = form.querySelector("input[placeholder='Produk Utama']")?.value.trim();
            if (!nama_usaha || !produk) return alert("Lengkapi semua field UMKM.");
            const payload = { warga_id: null, nama_usaha, produk, kategori: 'Umum', deskripsi: '', nomor_hp: '', alamat: '', jam_operasional: '', foto_produk: '', status: 'aktif' };
            const created = await this.postApi('add_umkm', payload);
            if (created && created.id) {
                AppData.umkm.push(created);
            } else {
                AppData.umkm.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. UMKM disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "umkm") await this.loadContent("umkm");
        });
    }
    async openFormIuran() {
        if (!this.user) return this.navigateTo("auth");
        this._showModal(Renderer.modalIuran());
        document.getElementById("formIuranModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const namaWarga = document.getElementById('iuranNamaWarga')?.value;
            const bulan = document.getElementById('iuranBulan')?.value;
            const tahun = document.getElementById('iuranTahun')?.value;
            const nominal = parseFloat(document.getElementById('iuranNominal')?.value) || 0;
            const metode = form.querySelector("input[name='iuranMetode']:checked")?.value || 'Tunai';
            if (!namaWarga || !bulan || !tahun || nominal <= 0) return alert('Lengkapi semua field pembayaran iuran.');

            // Try to find warga id from AppData
            const warga = AppData.warga.find(w => w.nama === namaWarga) || null;
            const warga_id = warga ? warga.id : null;

            // Try to find matching iuran (bulan+tahun) in AppData
            let iuranEntry = AppData.iuran.find(i => i.bulan === bulan && String(i.tahun) === String(tahun));
            if (!iuranEntry) {
                // create iuran on server
                const createdIuran = await this.postApi('add_iuran', { bulan, tahun: parseInt(tahun,10), totalTarget: 0, deskripsi: '', status: 'buka' });
                if (createdIuran && createdIuran.id) {
                    iuranEntry = { id: createdIuran.id, bulan, tahun: parseInt(tahun,10), totalTarget: 0, terkumpul: 0, persen: 0, status: 'buka' };
                    AppData.iuran.push(iuranEntry);
                } else {
                    // fallback local
                    iuranEntry = { id: Date.now(), bulan, tahun: parseInt(tahun,10), totalTarget: 0, terkumpul: 0, persen: 0, status: 'buka' };
                    AppData.iuran.push(iuranEntry);
                }
            }

            const payload = { iuran_id: iuranEntry.id, warga_id, jumlah: nominal, tanggal_bayar: new Date().toISOString().slice(0,10), bukti_bayar: null, metode_bayar: metode, status: 'lunas', catatan: '' };
            const created = await this.postApi('add_pembayaran', payload);
            if (created && created.id) {
                AppData.pembayaran_iuran = AppData.pembayaran_iuran || [];
                AppData.pembayaran_iuran.push(created);
                alert('Pembayaran iuran berhasil disimpan ke server.');
            } else {
                AppData.pembayaran_iuran = AppData.pembayaran_iuran || [];
                AppData.pembayaran_iuran.push({ id: Date.now(), ...payload });
                alert('Server tidak dapat diakses. Pembayaran disimpan secara lokal.');
            }
            this._closeModal();
            if (this.currentNav === 'iuran') await this.loadContent('iuran');
        });
    }
    async openFormBukuTamu() {
        if (!this.user) return this.navigateTo("auth");
        this._showModal(Renderer.modalBukuTamu());
        document.getElementById("formBukuTamuModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const nama = form.querySelector("input[placeholder='Nama Tamu']")?.value.trim();
            const tanggal = form.querySelector("input[type='date']")?.value;
            const keperluan = form.querySelector("textarea[placeholder='Keperluan']")?.value.trim();
            if (!nama || !tanggal || !keperluan) return alert("Lengkapi semua field buku tamu.");
            const payload = { nama, alamat_asal: '', nomor_hp: '', tanggal, jam_datang: null, keperluan, tujuan: '', keterangan: '', status: 'diterima' };
            const created = await this.postApi('add_bukutamu', payload);
            if (created && created.id) {
                AppData.bukutamu.push(created);
            } else {
                AppData.bukutamu.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Data buku tamu disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "bukutamu") await this.loadContent("bukutamu");
        });
    }
    async openFormYatim() {
        if (!this.user) return this.navigateTo("auth");
        this._showModal(Renderer.modalYatim());
        document.getElementById("formYatimModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const nama = form.querySelector("input[placeholder='Nama Anak Yatim']")?.value.trim();
            const umur = parseInt(form.querySelector("input[type='number']")?.value, 10) || 0;
            const bantuan = form.querySelector("input[placeholder='Bantuan yang Diberikan']")?.value.trim();
            if (!nama || umur <= 0 || !bantuan) return alert("Lengkapi semua field data yatim.");
            const payload = { nama, umur, jenis_kelamin: null, nik: null, alamat: '', nomor_hp: '', bantuan, jumlah_bantuan: 0, frekuensi: 'Bulanan', status: 'aktif', keterangan: '' };
            const created = await this.postApi('add_yatim', payload);
            if (created && created.id) {
                AppData.yatim.push(created);
            } else {
                AppData.yatim.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Data yatim disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "yatim") await this.loadContent("yatim");
        });
    }
    async openFormKontrakan() {
        if (!this.user) return this.navigateTo("auth");
        this._showModal(Renderer.modalKontrakan());
        document.getElementById("formKontrakanModal")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const form = e.target;
            const alamat = form.querySelector("input[placeholder='Alamat Kontrakan']")?.value.trim();
            const pemilik = form.querySelector("input[placeholder='Nama Pemilik']")?.value.trim();
            const harga = form.querySelector("input[placeholder='Harga Sewa']")?.value.trim();
            if (!alamat || !pemilik || !harga) return alert("Lengkapi semua field kontrakan.");
            const payload = { alamat, pemilik, nomor_hp_pemilik: '', harga, status_hunian: 'terisi', penyewa: '', durasi_kontrak: 0, tanggal_mulai: null, tanggal_berakhir: null, deskripsi: '', foto_rumah: '' };
            const created = await this.postApi('add_kontrakan', payload);
            if (created && created.id) {
                AppData.kontrakan.push(created);
            } else {
                AppData.kontrakan.push({ id: Date.now(), ...payload });
                alert("Server tidak dapat diakses. Data kontrakan disimpan secara lokal.");
            }
            this._closeModal();
            if (this.currentNav === "kontrakan") await this.loadContent("kontrakan");
        });
    }
    async openCreateIuran(prefill = {}) {
        if (!this.user) return this.navigateTo("auth");
        if (!this.userIsPengurus()) return alert("Hanya pengurus yang dapat menambahkan iuran.");
        this._showModal(Renderer.modalBuatIuran(prefill));
        const form = document.getElementById('formBuatIuran');
        if (!form) return;
        // remove previous handler if any
        try { if (form._handler) form.removeEventListener('submit', form._handler); } catch (e) {}
        const handler = async (e) => {
            e.preventDefault();
            const bulan = document.getElementById('buatIuranBulan')?.value;
            const tahun = parseInt(document.getElementById('buatIuranTahun')?.value,10) || 0;
            const totalTarget = parseFloat(document.getElementById('buatIuranTotal')?.value) || 0;
            const deskripsi = document.getElementById('buatIuranDeskripsi')?.value.trim() || '';
            if (!bulan || tahun <= 0) return alert('Pilih bulan dan tahun yang valid.');
            const payload = { bulan, tahun, totalTarget, deskripsi, status: 'buka' };
            const created = await this.postApi('add_iuran', payload);
            if (created && created.id) {
                AppData.iuran.push({ id: created.id, bulan, tahun, totalTarget, terkumpul: 0, persen: 0, status: created.status || 'buka', deskripsi });
                alert('Iuran berhasil ditambahkan ke server.');
            } else {
                AppData.iuran.push({ id: Date.now(), bulan, tahun, totalTarget, terkumpul: 0, persen: 0, status: 'buka', deskripsi });
                alert('Server tidak dapat diakses. Iuran disimpan secara lokal.');
            }
            this._closeModal();
            if (this.currentNav === 'iuran') await this.loadContent('iuran');
        };
        form._handler = handler;
        form.addEventListener('submit', handler);
    }

    async editIuran(id) {
        if (!this.user) return this.navigateTo('auth');
        if (!this.userIsPengurus()) return alert('Hanya pengurus yang dapat mengubah iuran.');
        const i = AppData.iuran.find(x => x.id === id);
        if (!i) return alert('Iuran tidak ditemukan');
        this.openCreateIuran({ bulan: i.bulan, tahun: i.tahun, totalTarget: i.totalTarget, deskripsi: i.deskripsi, id: i.id });
        // On submit, the modal uses add_iuran; for edit we override submit handler to call update
        const form = document.getElementById('formBuatIuran');
        if (!form) return;
        form.removeEventListener('submit', form._handler);
        const handler = async (e) => {
            e.preventDefault();
            const bulan = document.getElementById('buatIuranBulan')?.value;
            const tahun = parseInt(document.getElementById('buatIuranTahun')?.value,10) || 0;
            const totalTarget = parseFloat(document.getElementById('buatIuranTotal')?.value) || 0;
            const deskripsi = document.getElementById('buatIuranDeskripsi')?.value.trim() || '';
            const payload = { table: 'iuran', id: id, data: { bulan, tahun, totalTarget, deskripsi } };
            const res = await this.postApi('update', payload);
            if (res && res.success) {
                const idx = AppData.iuran.findIndex(x => x.id === id);
                if (idx !== -1) {
                    AppData.iuran[idx] = Object.assign({}, AppData.iuran[idx], { bulan, tahun, totalTarget, deskripsi });
                }
                alert('Iuran berhasil diupdate.');
            } else {
                alert('Update gagal. Cek koneksi/server.');
            }
            this._closeModal();
            if (this.currentNav === 'iuran') await this.loadContent('iuran');
        };
        form._handler = handler;
        form.addEventListener('submit', handler);
    }

    async hapusIuran(id) {
        if (!this.user) return this.navigateTo('auth');
        if (!this.userIsPengurus()) return alert('Hanya pengurus yang dapat menghapus iuran.');
        if (!confirm('Hapus data iuran ini?')) return;
        const res = await this.postApi('delete', { table: 'iuran', id });
        if (res && res.success) {
            const idx = AppData.iuran.findIndex(x => x.id === id);
            if (idx !== -1) AppData.iuran.splice(idx,1);
            alert('Iuran dihapus.');
        } else {
            // fallback local delete
            const idx = AppData.iuran.findIndex(x => x.id === id);
            if (idx !== -1) AppData.iuran.splice(idx,1);
            alert('Server tidak dapat diakses. Iuran dihapus secara lokal.');
        }
        if (this.currentNav === 'iuran') await this.loadContent('iuran');
    }
    async hapusWarga(id) {
        if (!this.user) return this.navigateTo("auth");
        if (!this.userIsPengurus()) return alert("Hanya pengurus yang dapat menghapus data warga.");
        if (!confirm("Hapus warga ini?")) return;
        const index = AppData.warga.findIndex(w => w.id === id);
        if (index !== -1) {
            AppData.warga.splice(index, 1);
            alert("Data warga dihapus.");
            if (this.currentNav === "warga") await this.loadContent("warga");
        }
    }

    _showModal(htmlContent) {
        const modal = document.getElementById("globalModal");
        const modalContent = document.getElementById("modalContent");
        modalContent.innerHTML = htmlContent;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        modal.onclick = (e) => { if(e.target === modal) this._closeModal(); };
    }
    _closeModal() {
        const modal = document.getElementById("globalModal");
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    }

    loadProfileData() {
        if (!this.user) return;
        document.getElementById("profileNama").value = this.user.nama || "";
        document.getElementById("profileAlamat").value = this.user.alamat || "";
        document.getElementById("profileKtp").value = this.user.ktp || "";
        document.getElementById("profileHp").value = this.user.hp || "";
    }

    saveProfile() {
        if (!this.user) return;
        const nama = document.getElementById("profileNama").value.trim();
        const alamat = document.getElementById("profileAlamat").value.trim();
        const ktp = document.getElementById("profileKtp").value.trim();
        const hp = document.getElementById("profileHp").value.trim();

        if (!nama || !alamat || !ktp || !hp) {
            alert("Semua field harus diisi!");
            return;
        }

        // Update user data
        this.user.nama = nama;
        this.user.alamat = alamat;
        this.user.ktp = ktp;
        this.user.hp = hp;

        // Update in users array
        const userIndex = this.users.findIndex(u => u.id === this.user.id);
        if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...this.user };
            this.saveUsers();
        }

        // Save current user
        localStorage.setItem("wargaAppUser", JSON.stringify(this.user));

        // Update UI greeting
        document.getElementById("userGreeting").textContent = nama;

        alert("Profil berhasil disimpan!");
    }

    changePassword() {
        if (!this.user) return;
        const oldPass = document.getElementById("oldPassword").value;
        const newPass = document.getElementById("newPassword").value;
        const confirmPass = document.getElementById("confirmPassword").value;

        if (oldPass !== this.user.password) {
            alert("Password lama salah!");
            return;
        }

        if (newPass !== confirmPass) {
            alert("Konfirmasi password tidak cocok!");
            return;
        }

        if (newPass.length < 6) {
            alert("Password baru minimal 6 karakter!");
            return;
        }

        // Update password
        this.user.password = newPass;

        // Update in users array
        const userIndex = this.users.findIndex(u => u.id === this.user.id);
        if (userIndex !== -1) {
            this.users[userIndex].password = newPass;
            this.saveUsers();
        }

        // Save current user
        localStorage.setItem("wargaAppUser", JSON.stringify(this.user));

        alert("Password berhasil diubah!");

        // Clear form
        document.getElementById("passwordForm").reset();
    }

    updateSidebarUser() {
        if (!this.user) return;
        const avatar = document.querySelector("#sidebar img");
        const nameEl = document.querySelector("#sidebar .font-semibold");
        const roleEl = document.querySelector("#sidebar .text-gray-400");
        if (avatar) avatar.src = `https://ui-avatars.com/api/?background=10b981&color=fff&name=${encodeURIComponent(this.user.nama)}`;
        if (nameEl) nameEl.textContent = this.user.nama;
        if (roleEl) roleEl.textContent = this.user.role === "pengurus" ? "Ketua RW / Admin" : "Warga";
    }

    loadEventList() {
        const eventList = document.getElementById("eventList");
        if (!eventList) return;
        eventList.innerHTML = AppData.events.map(event => `
            <div class="border rounded-lg p-3 bg-white shadow-sm">
                ${event.gambar ? `<img src="${event.gambar}" alt="${event.judul}" class="w-full h-32 object-cover rounded-lg mb-3">` : ''}
                <div class="flex justify-between items-start">
                    <h4 class="font-semibold text-teal-800">${event.judul}</h4>
                    <span class="text-xs text-teal-400">${event.tanggal}</span>
                </div>
                <p class="text-sm text-gray-600 mt-1">${event.deskripsi}</p>
            </div>
        `).join('');
    }

    checkPengurusAccess() {
        const addEventSection = document.getElementById("addEventSection");
        if (!addEventSection) return;
        if (this.user && this.user.role === "pengurus") {
            addEventSection.style.display = "block";
        } else {
            addEventSection.style.display = "none";
            if (addEventSection.nextElementSibling) {
                addEventSection.nextElementSibling.innerHTML = "<p class='text-center text-gray-500'>Hanya pengurus yang dapat menambahkan event.</p>";
            }
        }
    }

    addEvent() {
        if (!this.user || this.user.role !== "pengurus") {
            alert("Hanya pengurus yang dapat menambahkan event.");
            return;
        }
        const judul = document.getElementById("eventJudul").value.trim();
        const tanggal = document.getElementById("eventTanggal").value;
        const deskripsi = document.getElementById("eventDeskripsi").value.trim();
        const gambarInput = document.getElementById("eventGambar");

        if (!judul || !tanggal || !deskripsi) {
            alert("Judul, tanggal, dan deskripsi harus diisi!");
            return;
        }

        const sendEvent = (fotoBase64) => {
            const payload = { judul, deskripsi, tanggal, jam_mulai: null, jam_selesai: null, lokasi: '', kategori: '', pembuat_id: this.user?.id ?? null, status: 'direncanakan' };
            if (fotoBase64) payload.foto_cover = fotoBase64;
            return this.postApi('add_event', payload);
        };

        if (gambarInput && gambarInput.files && gambarInput.files[0]) {
            const file = gambarInput.files[0];
            const reader = new FileReader();
            reader.onload = async (e) => {
                const base64 = e.target.result;
                const created = await sendEvent(base64);
                if (created && created.id) {
                    AppData.events.push(created);
                    alert('Event berhasil ditambahkan ke server.');
                } else {
                    AppData.events.push({ id: Date.now(), judul, tanggal, deskripsi, gambar: base64 });
                    alert('Server tidak dapat diakses. Event disimpan secara lokal.');
                }
                document.getElementById("eventForm").reset();
                this.loadEventList();
            };
            reader.readAsDataURL(file);
        } else {
            (async () => {
                const created = await sendEvent(null);
                if (created && created.id) {
                    AppData.events.push(created);
                    alert('Event berhasil ditambahkan ke server.');
                } else {
                    AppData.events.push({ id: Date.now(), judul, tanggal, deskripsi, gambar: null });
                    alert('Server tidak dapat diakses. Event disimpan secara lokal.');
                }
                document.getElementById("eventForm").reset();
                this.loadEventList();
            })();
        }
    }
}

// Inisialisasi APP global supaya bisa diakses inline onclick
window.app = new AppController();