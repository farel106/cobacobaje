// --- DATA ---
const mySchedule = [
    { nama: "Praktikum Fisika Dasar II", sks: 1, dosen: "Siti Julia / Agus Setyo Budi", lokasi: "GHA 204", hari: "Senin", waktu: "10:00 - 10:50" },
    { nama: "Pendidikan Agama Islam", sks: 2, dosen: "Khairil Ikhsan Siregar, Lc. MA", lokasi: "Online", hari: "Senin", waktu: "15:00 - 16:50" },
    { nama: "Pendidikan Kewarganegaraan", sks: 2, dosen: "Nurzengky Ibrahim", lokasi: "Online", hari: "Selasa", waktu: "13:00 - 14:50" },
    { nama: "Fisika Dasar II", sks: 3, dosen: "Marisa Ulfa", lokasi: "Gedung M Ruang : 305", hari: "Rabu", waktu: "11:00 - 13:50" },
    { nama: "Kalkulus II", sks: 3, dosen: "Teguh budi prayitno / Marisa Ulfa", lokasi: "Gedung M Ruang : 406", hari: "Rabu", waktu: "08:00 - 10:50" },
    { nama: "Biologi Umum", sks: 2, dosen: "Tri Handayani Kurniati / Vina Rizkawati", lokasi: "Gedung M Ruang : 107", hari: "Kamis", waktu: "08:00 - 09:50" },
    { nama: "Wawasan Pendidikan", sks: 2, dosen: "Wisnu Djatmiko", lokasi: "Online", hari: "Kamis", waktu: "13:00 - 14:50" },
    { nama: "Fisika Industri", sks: 2, dosen: "Umiatin / Haris Suhendar", lokasi: "Gedung M Ruang : 305", hari: "Jum'at", waktu: "10:00 - 11:50" },
    { nama: "Pengantar Teknologi Informasi", sks: 2, dosen: "Mutia Delina / Haris Suhendar", lokasi: "EX BAAK Ruang : A2. Lab Microteaching Fisika 2", hari: "Jum'at", waktu: "15:00 - 16:50" }
];
function renderSchedule() {
    const tableBody = document.getElementById('tabelBody');
    tableBody.innerHTML = "";
    mySchedule.forEach(data => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><b>${data.nama}</b><br><small style="color:gray">${data.dosen}</small></td>
            <td>${data.sks}</td>
            <td>${data.lokasi}</td>
            <td><b>${data.hari}</b><br><small style="color:gray">${data.waktu}</small></td>
            <td><a href="#" class="btn-link">🔗 Link</a></td>
        `;
        tableBody.appendChild(row);
    });
}
function bukaTab(idTab) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.getElementById(idTab).style.display = 'block';
}

// --- FUNGSI BARU: GRAFIK IPK ---
function tabIPK() {
    bukaTab('tab-ipk');
    const ctx = document.getElementById('grafikIPK').getContext('2d');
    
    // Agar grafik tidak double saat diklik berkali-kali
    if (window.myChartInstance) { window.myChartInstance.destroy(); }

    window.myChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Smt 1', 'Smt 2'], 
            datasets: [{
                label: 'IP Semester',
                data: [4.0, 4.0], // Contoh data
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            scales: {
                y: {
                    min: 0,   
                    max: 4,  
                    ticks: {
                        stepSize: 0.25 // Jarak antar angka (0, 0.5, 1, dst)
                    }
                }
            }
        }
    });
}
// --- 1. FUNGSI PENGINGAT (VERSI BISA DI-CLOSE) ---
function cekPengingat() {
   
    const sekarang = new Date();
    const hariSekarang = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"][sekarang.getDay()];
    
    // Cari jadwal hari ini saja
    const jadwalHariIni = mySchedule.filter(item => item.hari === hariSekarang);

    if (jadwalHariIni.length > 0) {
        // Ambil jadwal pertama yang ditemukan hari ini
        const kls = jadwalHariIni[0]; 

        document.getElementById('status-kuliah').style.display = 'block';
        document.getElementById('pesan-pengingat').innerHTML = `
            <strong>🔔 Pengingat Kuliah Hari Ini:</strong><br>
            Ada kelas <b>${kls.nama}</b> jam <b>${kls.waktu}</b> (<b>${kls.lokasi}</b>).
        `;
    } else {
        document.getElementById('status-kuliah').style.display = 'none';
    }
}

// --- 2. FUNGSI UNTUK TOMBOL CLOSE (X) ---
function tutupPengingat() {
    document.getElementById('status-kuliah').style.display = 'none';
    // Simpan status agar tidak muncul lagi sampai tab ditutup
    sessionStorage.setItem('pengingatDitutup', 'true');
}

// --- 3. PENGATURAN SAAT WEB PERTAMA KALI DIBUKA ---
window.onload = () => {
    renderSchedule(); // Jalankan tabel
    cekPengingat();   // Jalankan pengingat
};