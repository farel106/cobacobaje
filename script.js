// --- DATA JADWAL ---
const mySchedule = [
    { nama: "Praktikum Fisika Dasar II", sks: 1, dosen: "Siti Julia / Agus Setyo Budi", lokasi: "GHA 204", hari: "Senin", waktu: "10:00 - 10:50" },
    { nama: "Pendidikan Agama Islam", sks: 2, dosen: "Khairil Ikhsan Siregar, Lc. MA", lokasi: "Online", hari: "Senin", waktu: "15:00 - 16:50" },
    { nama: "Pendidikan Kewarganegaraan", sks: 2, dosen: "Nurzengky Ibrahim", lokasi: "Online", hari: "Selasa", waktu: "13:00 - 14:50" },
    { nama: "Kalkulus II", sks: 3, dosen: "Teguh budi prayitno / Marisa Ulfa", lokasi: "Gedung M Ruang : 406", hari: "Rabu", waktu: "08:00 - 10:50" },
    { nama: "Fisika Dasar II", sks: 3, dosen: "Marisa Ulfa", lokasi: "Gedung M Ruang : 305", hari: "Rabu", waktu: "11:00 - 13:50" },
    { nama: "Biologi Umum", sks: 2, dosen: "Tri Handayani Kurniati / Vina Rizkawati", lokasi: "Gedung M Ruang : 107", hari: "Kamis", waktu: "08:00 - 09:50" },
    { nama: "Wawasan Pendidikan", sks: 2, dosen: "Wisnu Djatmiko", lokasi: "Online", hari: "Kamis", waktu: "13:00 - 14:50" },
    { nama: "Fisika Industri", sks: 2, dosen: "Umiatin / Haris Suhendar", lokasi: "Gedung M Ruang : 305", hari: "Jum'at", waktu: "10:00 - 11:50" },
    { nama: "Pengantar Teknologi Informasi", sks: 2, dosen: "Mutia Delina / Haris Suhendar", lokasi: "EX BAAK Ruang : A2. Lab Microteaching Fisika 2", hari: "Jum'at", waktu: "15:00 - 16:50" }
];

let daftarTugas = JSON.parse(localStorage.getItem('tugasFisika')) || [];
function renderTugas() {
    const listElement = document.getElementById('listTugas');
    if (!listElement) return;
    listElement.innerHTML = "";

    daftarTugas.forEach((tugas, index) => {
        const li = document.createElement('li');
        li.style.cssText = "background:#f9f9f9; margin:10px 0; padding:10px; border-radius:8px; list-style:none; display:flex; justify-content:space-between; align-items:center; border-left:4px solid #3498db";
        
        li.innerHTML = `
            <div>
                <input type="checkbox" ${tugas.completed ? 'checked' : ''} onchange="toggleSelesai(${index})">
                <span style="${tugas.completed ? 'text-decoration:line-through; color:gray' : 'font-weight:bold'}">${tugas.nama}</span>
                <br><small style="color:#e74c3c">📅 Deadline: ${tugas.deadline}</small>
            </div>
            <button onclick="hapusTugas(${index})" style="background:#ff7675; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer">Hapus</button>
        `;
        listElement.appendChild(li);
    });
}
function tambahTugas() {
    const namaInput = document.getElementById('inputNamaTugas');
    const deadlineInput = document.getElementById('inputDeadline');

    if (!namaInput.value || !deadlineInput.value) {
        alert("Isi yang lengkap cuy!");
        return;
    }
    daftarTugas.push({
        nama: namaInput.value,
        deadline: deadlineInput.value,
        completed: false
    });
    saveData();
    namaInput.value = "";
    deadlineInput.value = "";
}
function toggleSelesai(index) {
    daftarTugas[index].completed = !daftarTugas[index].completed;
    saveData();
}

function hapusTugas(index) {
    daftarTugas.splice(index, 1);
    saveData();
}
function saveData() {
    localStorage.setItem('tugasFisika', JSON.stringify(daftarTugas));
    renderTugas();
}

// --- FUNGSI DASHBOARD---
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
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    document.querySelectorAll('.navbar button').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(idTab).style.display = 'block';

    const clickedBtn = event.currentTarget;
    if(clickedBtn && clickedBtn.tagName === "BUTTON") {
        clickedBtn.classList.add('active');
    }
}
function tabIPK() {
    bukaTab('tab-ipk');
    const ctx = document.getElementById('grafikIPK').getContext('2d');
    if (window.myChartInstance) { window.myChartInstance.destroy(); }
    window.myChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Smt 1', 'Smt 2'], 
            datasets: [{
                label: 'IP Semester',
                data: [4.0, 4.0],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                fill: true,
                tension: 0.4
            }]
        },
        options: { scales: { y: { min: 0, max: 4 } } }
    });
}
function cekPengingat() {
    const sekarang = new Date();
    const waktuSekarang = sekarang.getHours() * 100 + sekarang.getMinutes();
    
    const daftarHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
    const hariIni = daftarHari[sekarang.getDay()];
    const hariBesok = daftarHari[(sekarang.getDay() + 1) % 7];

    const alertBox = document.getElementById('status-kuliah');
    const pesan = document.getElementById('pesan-pengingat');

    // 1. Ambil SEMUA jadwal hari ini yang belum selesai
    const jadwalHariIni = mySchedule.filter(item => {
        if (item.hari !== hariIni) return false;
        const waktuSelesaiStr = item.waktu.split(" - ")[1].replace(":", "");
        return waktuSekarang < parseInt(waktuSelesaiStr);
    });

    if (jadwalHariIni.length > 0) {
        // TAMPILAN HARI INI (Munculin semua matkul yang tersisa)
        alertBox.style.display = 'block';
        
        // Kita buat daftar matkulnya pakai map
        const listMatkul = jadwalHariIni.map(kls => 
            `• <b>${kls.nama}</b> jam <b>${kls.waktu}</b> (${kls.lokasi})`
        ).join('<br>');
        pesan.innerHTML = `
            <strong>🔔 Pengingat Kuliah Hari Ini:</strong><br>
            ${listMatkul}
        `;
    } else {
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
function tutupPengingat() {
    document.getElementById('status-kuliah').style.display = 'none';
}

// --- JALANKAN SAAT START ---
window.onload = () => {
    renderSchedule(); 
    cekPengingat();   
    renderTugas();    
    
    const btnJadwal = document.querySelector(".navbar button:first-child");
    if(btnJadwal) btnJadwal.click();
};