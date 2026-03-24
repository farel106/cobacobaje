// --- DATA JADWAL ---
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

// --- FUNGSI PENGINGAT (VERSI MULTI-MATKUL) ---
function cekPengingat() {
    const sekarang = new Date();
    const jam = sekarang.getHours().toString().padStart(2, '0');
    const menit = sekarang.getMinutes().toString().padStart(2, '0');
    const waktuSekarang = parseInt(jam + menit);
    
    const daftarHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
    const hariIni = daftarHari[sekarang.getDay()];
    const hariBesok = daftarHari[(sekarang.getDay() + 1) % 7];

    const alertBox = document.getElementById('status-kuliah');
    const pesan = document.getElementById('pesan-pengingat');

    // Cari semua matkul hari ini yang belum selesai
    const jadwalHariIni = mySchedule.filter(item => {
        if (item.hari !== hariIni) return false;
        const waktuSelesaiStr = item.waktu.split(" - ")[1].replace(":", "");
        return waktuSekarang < parseInt(waktuSelesaiStr);
    });

    if (jadwalHariIni.length > 0) {
        alertBox.style.display = 'block';
        const listMatkul = jadwalHariIni.map(kls => 
            `• <b>${kls.nama}</b> jam <b>${kls.waktu}</b> (${kls.lokasi})`
        ).join('<br>');

        pesan.innerHTML = `
            <strong>🔔 Pengingat Kuliah Hari Ini:</strong><br>
            ${listMatkul}
        `;
    } else {
        // Jika hari ini sudah habis, cek besok
        const jadwalBesok = mySchedule.filter(item => item.hari === hariBesok);
        if (jadwalBesok.length > 0) {
            alertBox.style.display = 'block';
            const listBesok = jadwalBesok.map(kls => 
                `• <b>${kls.nama}</b> jam <b>${kls.waktu}</b> (${kls.lokasi})`
            ).join('<br>');

            pesan.innerHTML = `
                <strong>🚀 Persiapan Kuliah Besok (${hariBesok}):</strong><br>
                ${listBesok}
            `;
        } else {
            alertBox.style.display = 'none';
        }
    }
}

// --- FUNGSI LAINNYA (TETAP SAMA) ---
function renderSchedule() {
    const tableBody = document.getElementById('tabelBody');
    if(!tableBody) return;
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
    document.querySelectorAll('.navbar button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(idTab).style.display = 'block';
    if(event && event.currentTarget && event.currentTarget.tagName === "BUTTON") {
        event.currentTarget.classList.add('active');
    }
}

function tutupPengingat() { document.getElementById('status-kuliah').style.display = 'none'; }

// Inisialisasi
window.onload = () => {
    renderSchedule();
    cekPengingat();
    // Klik otomatis tab jadwal agar muncul pertama kali
    const btnJadwal = document.querySelector(".navbar button");
    if(btnJadwal) btnJadwal.click();
};