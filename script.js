// Simulasi Data Global (Lebih Dinamis)
let sensorData = [
    { location: 'Sungai A', status: 'Normal', height: 1.2 },
    { location: 'Sungai B', status: 'Siaga', height: 2.5 },
    { location: 'Sungai C', status: 'Bahaya', height: 4.0 }
];

let notifications = [
    { message: 'Hujan sedang turun di daerah A.', time: '10:00 AM', type: 'warning' },
    { message: 'Status air berubah ke Siaga di Sungai B.', time: '11:30 AM', type: 'danger' }
];

let reports = [
    { id: 1, description: 'Banjir di jalan utama.', status: 'Baru', photo: 'sample.jpg' }
];

// Inisialisasi AOS untuk Animasi Scroll
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });
});

// Fungsi untuk Dashboard (Dengan Animasi)
function updateDashboard() {
    const cards = document.querySelectorAll('.status-card');
    if (cards.length > 0) {
        cards[0].innerHTML = `<div class="card-body"><h5>Status Air: <span class="badge bg-${sensorData[0].status === 'Normal' ? 'success' : sensorData[0].status === 'Siaga' ? 'warning' : 'danger'}">${sensorData[0].status}</span></h5><p>Ketinggian: ${sensorData[0].height.toFixed(1)}m</p></div>`;
        cards[0].classList.add('pulse'); // Tambah animasi pulse
        setTimeout(() => cards[0].classList.remove('pulse'), 2000);
    }
    // Update lainnya dengan fade effect
    cards.forEach(card => {
        card.style.opacity = '0';
        setTimeout(() => card.style.opacity = '1', 100);
    });
}

// Fungsi Notifikasi (Dengan Alert Bootstrap)
function loadNotifications() {
    const container = document.getElementById('notifications');
    if (container) {
        container.innerHTML = notifications.map(n => `<div class="alert alert-${n.type} alert-dismissible fade show" role="alert">${n.message} <small class="text-muted">${n.time}</small><button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`).join('');
    }
}

function simulateNotification() {
    const newNotif = { message: 'Lokasi aman: Pindah ke area tinggi.', time: new Date().toLocaleTimeString(), type: 'info' };
    notifications.push(newNotif);
    loadNotifications();
    // Animasi tambahan
    const alerts = document.querySelectorAll('.alert');
    alerts[alerts.length - 1].style.animation = 'slideInRight 0.5s ease-out';
}

// Fungsi Peta (Dengan Tooltip Modern)
function initMap() {
    if (document.getElementById('map')) {
        const map = L.map('map').setView([-6.2, 106.816666], 10);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        sensorData.forEach(sensor => {
            let color = sensor.status === 'Normal' ? 'green' : sensor.status === 'Siaga' ? 'orange' : 'red';
            const marker = L.circleMarker([-6.2 + Math.random() * 0.1, 106.816666 + Math.random() * 0.1], {
                color: color,
                radius: 12,
                fillOpacity: 0.8
            }).addTo(map);
            marker.bindTooltip(`<b>${sensor.location}</b><br>Status: ${sensor.status}<br>Ketinggian: ${sensor.height}m`, { permanent: false, direction: 'top' });
        });
    }
}

// Fungsi Kamera (Dengan Modal untuk Snapshot)
function captureSnapshot() {
    const video = document.getElementById('cameraStream');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const img = document.createElement('img');
    img.src = canvas.toDataURL();
    img.className = 'img-fluid rounded';
    // Tampilkan di modal
    const modalBody = document.querySelector('#snapshotModal .modal-body');
    modalBody.innerHTML = '';
    modalBody.appendChild(img);
    new bootstrap.Modal(document.getElementById('snapshotModal')).show();
}

// Fungsi Laporan (Dengan Modal Detail)
function loadReports() {
    const container = document.getElementById('reports');
    if (container) {
        container.innerHTML = reports.map(r => `<div class="card mb-3" data-aos="fade-up"><div class="card-body"><p>${r.description}</p><small>Status: <span class="badge bg-secondary">${r.status}</span></small><button class="btn btn-sm btn-outline-primary ms-2" onclick="showReportDetail(${r.id})">Detail</button></div></div>`).join('');
    }
}

function showReportDetail(id) {
    const report = reports.find(r => r.id === id);
    document.querySelector('#reportModal .modal-body').innerHTML = `<p><strong>Deskripsi:</strong> ${report.description}</p><p><strong>Status:</strong> ${report.status}</p><img src="${report.photo}" class="img-fluid rounded" alt="Foto Laporan">`;
    new bootstrap.Modal(document.getElementById('reportModal')).show();
}

// Event Listener untuk Form
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('reportForm')) {
        document.getElementById('reportForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const description = document.getElementById('description').value;
            reports.push({ id: reports.length + 1, description, status: 'Baru', photo: 'uploaded.jpg' });
            loadReports();
            // Alert sukses
            const alert = document.createElement('div');
            alert.className = 'alert alert-success alert-dismissible fade show';
            alert.innerHTML = 'Laporan berhasil dikirim! <button type="button" class="btn-close" data-bs-dismiss="alert"></button>';
            document.body.appendChild(alert);
            setTimeout(() => alert.remove(), 3000);
        });
    }

    // Load data saat halaman load
    updateDashboard();
    loadNotifications();
    initMap();
    loadReports();

    // Simulasi update real-time setiap 5 detik (lebih cepat untuk demo)
    setInterval(() => {
        sensorData.forEach(sensor => {
            sensor.height += (Math.random() - 0.5) * 0.2;
            if (sensor.height < 1) sensor.height = 1;
            sensor.status = sensor.height < 2 ? 'Normal' : sensor.height < 3 ? 'Siaga' : 'Bahaya';
        });
        updateDashboard();
    }, 5000);
});

// Fungsi Admin Statistik (Dengan Chart.js Animasi)
function initChart() {
    if (document.getElementById('floodChart')) {
        const ctx = document.getElementById('floodChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Hari 1', 'Hari 2', 'Hari 3', 'Hari 4', 'Hari 5'],
                datasets: [{
                    label: 'Ketinggian Air (m)',
                    data: [1.0, 1.5, 2.0, 2.5, 3.0],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                },
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            font: {
                                family: 'Poppins'
                            }
                        }
                    }
                }
            }
        });
    }
}

// Panggil initChart di admin-statistik.html jika ada
if (window.location.pathname.includes('admin-statistik.html')) {
    initChart();
}