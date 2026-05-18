// ==========================================
// THERMO-X ULTRA V2
// Realtime Monitoring Suhu Indonesia
// Fokus Utama: Sigli, Pidie, Aceh
// ==========================================

// ===============================
// DATA WILAYAH INDONESIA
// ===============================
const wilayahIndonesia = [
  { nama: "Sigli - Pidie, Aceh", suhu: 29.8, lat: 5.3848, lng: 95.9609 },
  { nama: "Banda Aceh", suhu: 30.2, lat: 5.5483, lng: 95.3238 },
  { nama: "Lhokseumawe", suhu: 30.5, lat: 5.1801, lng: 97.1507 },
  { nama: "Medan", suhu: 32.4, lat: 3.5952, lng: 98.6722 },
  { nama: "Padang", suhu: 30.1, lat: -0.9471, lng: 100.4172 },
  { nama: "Batam", suhu: 31.0, lat: 1.0456, lng: 104.0305 },
  { nama: "Jakarta", suhu: 34.2, lat: -6.2088, lng: 106.8456 },
  { nama: "Bandung", suhu: 25.9, lat: -6.9175, lng: 107.6191 },
  { nama: "Yogyakarta", suhu: 31.5, lat: -7.7956, lng: 110.3695 },
  { nama: "Surabaya", suhu: 35.1, lat: -7.2575, lng: 112.7521 },
  { nama: "Denpasar", suhu: 30.6, lat: -8.6705, lng: 115.2126 },
  { nama: "Balikpapan", suhu: 31.2, lat: -1.2379, lng: 116.8529 },
  { nama: "Makassar", suhu: 33.3, lat: -5.1477, lng: 119.4327 },
  { nama: "Jayapura", suhu: 29.4, lat: -2.5916, lng: 140.6690 }
];

// ===============================
// ELEMENT DOM
// ===============================
const sensorGrid = document.querySelector(".sensor-grid");
const mainTemp = document.getElementById("mainTemp");
const humidity = document.getElementById("humidity");
const maxTemp = document.getElementById("maxTemp");
const clock = document.getElementById("clock");
const statusText = document.getElementById("statusText");
const rankingList = document.getElementById("rankingList");
const totalSensor = document.getElementById("totalSensor");

// ===============================
// STATUS SUHU
// ===============================
function getStatus(suhu) {
  if (suhu < 31) {
    return {
      text: "NORMAL",
      className: "normal",
      textClass: "normal-text"
    };
  } else if (suhu < 35) {
    return {
      text: "WARNING",
      className: "warning",
      textClass: "warning-text"
    };
  } else {
    return {
      text: "CRITICAL",
      className: "critical",
      textClass: "critical-text"
    };
  }
}

// ===============================
// SIMULASI DATA REALTIME
// ===============================
function simulateData() {
  wilayahIndonesia.forEach((wilayah) => {
    const perubahan = (Math.random() * 1.2) - 0.6;
    wilayah.suhu = +(wilayah.suhu + perubahan).toFixed(1);
  });
}

// ===============================
// UPDATE JAM WIB
// ===============================
function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

// ===============================
// UPDATE HERO
// ===============================
function updateHero() {
  const sigli = wilayahIndonesia[0];
  const status = getStatus(sigli.suhu);

  mainTemp.textContent = `${sigli.suhu.toFixed(1)}°C`;
  humidity.textContent = `${Math.floor(65 + Math.random() * 20)}%`;

  const suhuMaks = Math.max(
    ...wilayahIndonesia.map((w) => w.suhu)
  );

  maxTemp.textContent = `${suhuMaks.toFixed(1)}°C`;

  statusText.textContent = status.text;
  statusText.className = `status-text ${status.textClass}`;

  totalSensor.textContent = wilayahIndonesia.length;
}

// ===============================
// RENDER CARD WILAYAH
// ===============================
function renderWilayah() {
  sensorGrid.innerHTML = "";

  wilayahIndonesia.forEach((wilayah) => {
    const status = getStatus(wilayah.suhu);

    const card = document.createElement("div");
    card.className = "sensor-card";

    card.innerHTML = `
      <h3>${wilayah.nama}</h3>
      <div class="sensor-temp">${wilayah.suhu.toFixed(1)}°C</div>
      <span class="badge ${status.className}">
        ${status.text}
      </span>
    `;

    sensorGrid.appendChild(card);
  });
}

// ===============================
// TOP 5 WILAYAH TERPANAS
// ===============================
function renderRanking() {
  const top5 = [...wilayahIndonesia]
    .sort((a, b) => b.suhu - a.suhu)
    .slice(0, 5);

  rankingList.innerHTML = "";

  top5.forEach((wilayah, index) => {
    const item = document.createElement("div");
    item.className = "rank-item";

    item.innerHTML = `
      <span>${index + 1}. ${wilayah.nama}</span>
      <strong>${wilayah.suhu.toFixed(1)}°C</strong>
    `;

    rankingList.appendChild(item);
  });
}

// ===============================
// CHART
// ===============================
const ctx = document.getElementById("tempChart").getContext("2d");

const tempChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [
      "-9m", "-8m", "-7m", "-6m", "-5m",
      "-4m", "-3m", "-2m", "-1m", "Now"
    ],
    datasets: [{
      label: "Suhu Sigli (°C)",
      data: [29.1, 29.2, 29.4, 29.5, 29.6, 29.7, 29.8, 29.7, 29.8, 29.8],
      borderColor: "#00ffd5",
      backgroundColor: "rgba(0,255,213,0.15)",
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: "#00ffd5"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: {
          color: "rgba(255,255,255,0.05)"
        }
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: {
          color: "rgba(255,255,255,0.05)"
        }
      }
    }
  }
});

function updateChart() {
  const dataset = tempChart.data.datasets[0].data;
  dataset.push(wilayahIndonesia[0].suhu);
  dataset.shift();
  tempChart.update();
}

// ===============================
// MAP LEAFLET
// ===============================
const map = L.map("map").setView([-2.5, 118], 5);

L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    attribution: "&copy; OpenStreetMap contributors"
  }
).addTo(map);

let markers = [];

function getMarkerColor(suhu) {
  if (suhu < 31) return "#00ff88";
  if (suhu < 35) return "#facc15";
  return "#fb7185";
}

function updateMap() {
  markers.forEach((marker) => map.removeLayer(marker));
  markers = [];

  wilayahIndonesia.forEach((wilayah) => {
    const color = getMarkerColor(wilayah.suhu);
    const status = getStatus(wilayah.suhu);

    const marker = L.circleMarker(
      [wilayah.lat, wilayah.lng],
      {
        radius: 8,
        color: color,
        fillColor: color,
        fillOpacity: 0.85,
        weight: 2
      }
    ).addTo(map);

    marker.bindPopup(`
      <b>${wilayah.nama}</b><br>
      🌡️ Suhu: ${wilayah.suhu.toFixed(1)}°C<br>
      📊 Status: ${status.text}
    `);

    markers.push(marker);
  });
}

// ===============================
// ALERT SUHU KRITIS
// ===============================
function showAlert() {
  const kritis = wilayahIndonesia.filter(
    (w) => w.suhu >= 35
  );

  if (kritis.length > 0) {
    console.log(
      "⚠️ ALERT SUHU KRITIS:",
      kritis.map((w) => w.nama).join(", ")
    );
  }
}

// ===============================
// UPDATE DASHBOARD
// ===============================
function updateDashboard() {
  simulateData();
  updateClock();
  updateHero();
  renderWilayah();
  renderRanking();
  updateChart();
  updateMap();
  showAlert();
}

// ===============================
// INITIAL LOAD
// ===============================
updateDashboard();

// Update setiap 3 detik
setInterval(updateDashboard, 3000);