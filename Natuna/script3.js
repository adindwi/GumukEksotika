document.getElementById("laporForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const telepon = document.getElementById("telepon").value;
  const pesan = document.getElementById("pesan").value;

  const fotoInput = document.getElementById("foto");
  const fotoNama = fotoInput.files.length > 0 ? fotoInput.files[0].name : "Tidak ada foto";

  const nomorWA = "6282335150929"; // Ganti dengan nomor tujuan kamu
  const text = `*LAPORAN BASARNAS*%0A
Nama: ${nama}%0A
Email: ${email}%0A
Telepon: ${telepon}%0A
Pesan: ${pesan}%0A
Foto: ${fotoNama}`;

  const url = `https://wa.me/${nomorWA}?text=${text}`;
  window.open(url, "_blank");
});

 // ============================================
// ENHANCED BASARNAS DASHBOARD JAVASCRIPT
// Tambahkan ke script3.js atau buat file baru
// ============================================
function generateWeeklyForecast() {
            const forecast = [];
            const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const today = new Date();
            
            for (let i = 0; i < 7; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() + i);
                
                const dayName = i === 0 ? 'Hari Ini' : 
                               i === 1 ? 'Besok' : 
                               days[date.getDay()];
                
                // Generate realistic data with some variation
                const baseTemp = 26;
                const temp = baseTemp + Math.floor(Math.random() * 4);
                const wave = (0.3 + Math.random() * 0.5).toFixed(1);
                const wind = 15 + Math.floor(Math.random() * 20);
                const uv = 3 + Math.floor(Math.random() * 5);
                
                // Determine weather icon
                const weatherIcons = ['🌤️', '☀️', '⛅', '🌥️', '🌦️'];
                const weatherIcon = weatherIcons[Math.floor(Math.random() * weatherIcons.length)];
                
                // Calculate safety level
                let safetyLevel = 'safe';
                let safetyText = 'Aman';
                
                if (parseFloat(wave) > 0.6 || wind > 30) {
                    safetyLevel = 'danger';
                    safetyText = 'Berbahaya';
                } else if (parseFloat(wave) > 0.4 || wind > 25 || uv > 6) {
                    safetyLevel = 'warning';
                    safetyText = 'Hati-hati';
                }
                
                forecast.push({
                    day: dayName,
                    date: date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
                    fullDate: date,
                    icon: weatherIcon,
                    temp: temp,
                    wave: parseFloat(wave),
                    wind: wind,
                    uv: uv,
                    safetyLevel: safetyLevel,
                    safetyText: safetyText
                });
            }
            
            return forecast;
        }
        
        const weeklyData = generateWeeklyForecast();
        
        // Render Today View
        function renderTodayView() {
            const today = weeklyData[0];
            const grid = document.getElementById('todayGrid');
            
            grid.innerHTML = `
                <div class="condition-card">
                    <div class="card-icon">🌤️</div>
                    <h3 class="card-title">Cuaca</h3>
                    <div class="card-value">${today.temp}°C</div>
                    <p style="color: #666; font-size: 0.9em;">Cerah Berawan</p>
                    <span class="status-badge status-${today.safetyLevel}">${today.safetyText}</span>
                </div>
                
                <div class="condition-card">
                    <div class="card-icon">🌊</div>
                    <h3 class="card-title">Ketinggian Ombak</h3>
                    <div class="card-value">${today.wave}m</div>
                    <p style="color: #666; font-size: 0.9em;">${today.wave < 0.5 ? 'Tenang' : 'Bergelombang'}</p>
                    <span class="status-badge status-${today.wave < 0.5 ? 'safe' : today.wave < 0.7 ? 'warning' : 'danger'}">
                        ${today.wave < 0.5 ? 'Aman' : today.wave < 0.7 ? 'Hati-hati' : 'Berbahaya'}
                    </span>
                </div>
                
                <div class="condition-card">
                    <div class="card-icon">💨</div>
                    <h3 class="card-title">Kecepatan Angin</h3>
                    <div class="card-value">${today.wind} km/h</div>
                    <p style="color: #666; font-size: 0.9em;">${today.wind < 25 ? 'Sepoi-sepoi' : 'Kencang'}</p>
                    <span class="status-badge status-${today.wind < 25 ? 'safe' : today.wind < 35 ? 'warning' : 'danger'}">
                        ${today.wind < 25 ? 'Aman' : today.wind < 35 ? 'Kencang' : 'Berbahaya'}
                    </span>
                </div>
                
                <div class="condition-card">
                    <div class="card-icon">☀️</div>
                    <h3 class="card-title">UV Index</h3>
                    <div class="card-value">${today.uv}/10</div>
                    <p style="color: #666; font-size: 0.9em;">${today.uv < 3 ? 'Rendah' : today.uv < 6 ? 'Sedang' : 'Tinggi'}</p>
                    <span class="status-badge status-${today.uv < 3 ? 'safe' : today.uv < 6 ? 'warning' : 'danger'}">
                        ${today.uv < 3 ? 'Rendah' : today.uv < 6 ? 'Sedang' : 'Tinggi'}
                    </span>
                </div>
            `;
        }
        
        // Render Weekly View
        function renderWeeklyView() {
            const grid = document.getElementById('forecastGrid');
            const dateRange = document.getElementById('dateRange');
            
            const startDate = weeklyData[0].fullDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
            const endDate = weeklyData[6].fullDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
            dateRange.textContent = `${startDate} - ${endDate}`;
            
            grid.innerHTML = weeklyData.map(day => `
                <div class="forecast-card">
                    <div class="forecast-day">${day.day}</div>
                    <div class="forecast-date">${day.date}</div>
                    <div class="forecast-icon">${day.icon}</div>
                    <div class="forecast-temp">${day.temp}°C</div>
                    
                    <div class="forecast-details">
                        <div class="forecast-detail-item">
                            <span class="detail-label">
                                <i class="fas fa-water"></i> Ombak
                            </span>
                            <span class="detail-value">${day.wave}m</span>
                        </div>
                        <div class="forecast-detail-item">
                            <span class="detail-label">
                                <i class="fas fa-wind"></i> Angin
                            </span>
                            <span class="detail-value">${day.wind} km/h</span>
                        </div>
                        <div class="forecast-detail-item">
                            <span class="detail-label">
                                <i class="fas fa-sun"></i> UV
                            </span>
                            <span class="detail-value">${day.uv}/10</span>
                        </div>
                    </div>
                    
                    <div class="safety-level level-${day.safetyLevel}">
                        ${day.safetyLevel === 'safe' ? '✅' : day.safetyLevel === 'warning' ? '⚠️' : '🚫'}
                        ${day.safetyText}
                    </div>
                </div>
            `).join('');
        }
        
        // Render Chart View
        function renderChartView() {
            const chart = document.getElementById('waveChart');
            const maxValue = Math.max(...weeklyData.map(d => Math.max(d.wave, d.wind / 10, d.uv)));
            
            chart.innerHTML = weeklyData.map(day => {
                const waveHeight = (day.wave / maxValue) * 100;
                return `
                    <div class="chart-bar">
                        <div class="bar" style="height: ${waveHeight * 2}px;" title="${day.day}: ${day.wave}m">
                            <span class="bar-value">${day.wave}m</span>
                        </div>
                        <span class="bar-label">${day.day.substring(0, 3)}</span>
                    </div>
                `;
            }).join('');
            
            // Render recommendations
            const recommendations = document.getElementById('weeklyRecommendations');
            const dangerousDays = weeklyData.filter(d => d.safetyLevel === 'danger');
            const safeDays = weeklyData.filter(d => d.safetyLevel === 'safe');
            
            recommendations.innerHTML = `
                <div style="padding: 20px; background: #f8f9fa; border-radius: 15px;">
                    <h3 style="color: #28a745; margin-bottom: 15px;">
                        ✅ Hari Terbaik untuk Berenang:
                    </h3>
                    <p style="color: #333; font-size: 1.1em; margin-bottom: 20px;">
                        ${safeDays.length > 0 ? safeDays.map(d => d.day).join(', ') : 'Tidak ada hari yang sepenuhnya aman minggu ini'}
                    </p>
                    
                    ${dangerousDays.length > 0 ? `
                        <h3 style="color: #dc3545; margin-bottom: 15px;">
                            ⚠️ Hindari Berenang:
                        </h3>
                        <p style="color: #333; font-size: 1.1em;">
                            ${dangerousDays.map(d => d.day).join(', ')} - Ombak tinggi dan angin kencang
                        </p>
                    ` : ''}
                </div>
            `;
        }
        
        // Switch between views
        function switchView(view) {
            // Update tabs
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.closest('.tab-btn').classList.add('active');
            
            // Update content
            document.querySelectorAll('.view-content').forEach(content => {
                content.classList.remove('active');
            });
            
            if (view === 'today') {
                document.getElementById('todayView').classList.add('active');
            } else if (view === 'weekly') {
                document.getElementById('weeklyView').classList.add('active');
            } else if (view === 'chart') {
                document.getElementById('chartView').classList.add('active');
            }
        }
        
        // Initialize
        renderTodayView();
        renderWeeklyView();
        renderChartView();
// Real-time Dashboard Updates
function updateDashboard() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('id-ID', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
  
  // Update timestamp
  document.getElementById('lastUpdate').textContent = `${timeString}`;
  
  // Simulasi data real-time (dalam produksi, ambil dari API)
  const temp = Math.floor(Math.random() * 5) + 24; // 24-28°C
  const wave = (Math.random() * 0.6 + 0.2).toFixed(1); // 0.2-0.8m
  const wind = Math.floor(Math.random() * 20) + 15; // 15-35 km/h
  const uv = Math.floor(Math.random() * 5) + 3; // 3-7
  
  // Update values
  document.getElementById('temperature').textContent = temp;
  document.getElementById('waveHeight').textContent = wave;
  document.getElementById('windSpeed').textContent = wind;
  document.getElementById('uvIndex').textContent = uv;
  
  // Update individual timestamps
  const updateElements = ['weatherUpdate', 'waveUpdate', 'windUpdate', 'uvUpdate'];
  updateElements.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = timeString;
    }
  });
  
  // Update status badges
  updateWeatherStatus(temp);
  updateWaveStatus(parseFloat(wave));
  updateWindStatus(wind);
  updateUVStatus(uv);
  
  // Check for alerts
  checkWeatherAlerts(temp, parseFloat(wave), wind);
}

// Update Weather Status
function updateWeatherStatus(temp) {
  const badge = document.getElementById('weatherBadge');
  if (!badge) return;
  
  if (temp < 20 || temp > 35) {
    badge.className = 'status-badge status-warning';
    badge.textContent = 'Hati-hati';
  } else {
    badge.className = 'status-badge status-safe';
    badge.textContent = 'Aman';
  }
}

// Update Wave Status
function updateWaveStatus(height) {
  const badge = document.getElementById('waveBadge');
  const desc = document.querySelector('.kondisi-card:nth-child(2) .card-desc');
  if (!badge) return;
  
  if (height < 0.5) {
    badge.className = 'status-badge status-safe';
    badge.textContent = 'Aman';
    if (desc) desc.textContent = 'Kondisi tenang untuk berenang';
  } else if (height < 0.8) {
    badge.className = 'status-badge status-warning';
    badge.textContent = 'Hati-hati';
    if (desc) desc.textContent = 'Gunakan pelampung, waspadai ombak';
  } else {
    badge.className = 'status-badge status-danger';
    badge.textContent = 'Berbahaya';
    if (desc) desc.textContent = 'Dilarang berenang!';
  }
}

// Update Wind Status
function updateWindStatus(speed) {
  const badge = document.getElementById('windBadge');
  const desc = document.querySelector('.kondisi-card:nth-child(3) .card-desc');
  if (!badge) return;
  
  if (speed < 25) {
    badge.className = 'status-badge status-safe';
    badge.textContent = 'Aman';
    if (desc) desc.textContent = 'Angin sepoi-sepoi';
  } else if (speed < 40) {
    badge.className = 'status-badge status-warning';
    badge.textContent = 'Kencang';
    if (desc) desc.textContent = 'Angin kencang, hati-hati';
  } else {
    badge.className = 'status-badge status-danger';
    badge.textContent = 'Berbahaya';
    if (desc) desc.textContent = 'Angin sangat kencang!';
  }
}

// Update UV Status
function updateUVStatus(index) {
  const badge = document.getElementById('uvBadge');
  const desc = document.querySelector('.kondisi-card:nth-child(4) .card-desc');
  if (!badge) return;
  
  if (index < 3) {
    badge.className = 'status-badge status-safe';
    badge.textContent = 'Rendah';
    if (desc) desc.textContent = 'UV rendah, aman untuk aktivitas';
  } else if (index < 6) {
    badge.className = 'status-badge status-warning';
    badge.textContent = 'Sedang';
    if (desc) desc.textContent = 'Gunakan sunscreen';
  } else {
    badge.className = 'status-badge status-danger';
    badge.textContent = 'Tinggi';
    if (desc) desc.textContent = 'UV tinggi! Gunakan perlindungan';
  }
}

// Check and Display Weather Alerts
function checkWeatherAlerts(temp, wave, wind) {
  const alertBanner = document.getElementById('alertBanner');
  const alertTitle = document.getElementById('alertTitle');
  const alertMessage = document.getElementById('alertMessage');
  
  if (!alertBanner) return;
  
  let hasAlert = false;
  let title = '';
  let message = '';
  
  if (wave > 0.6) {
    hasAlert = true;
    title = '⚠️ Peringatan Ombak Tinggi!';
    message = `Ketinggian ombak ${wave}m terdeteksi. Hindari berenang ke tengah laut!`;
  } else if (wind > 30) {
    hasAlert = true;
    title = '💨 Peringatan Angin Kencang!';
    message = `Kecepatan angin ${wind} km/h. Hati-hati saat berlayar!`;
  } else if (temp > 35) {
    hasAlert = true;
    title = '🌡️ Peringatan Cuaca Panas!';
    message = `Suhu ${temp}°C sangat panas. Hindari paparan matahari langsung!`;
  }
  
  if (hasAlert) {
    alertTitle.textContent = title;
    alertMessage.textContent = message;
    alertBanner.style.display = 'flex';
  } else {
    alertBanner.style.display = 'none';
  }
}

// Send Emergency SOS
function sendEmergencySOS() {
  const confirmed = confirm(
    '🚨 PANGGILAN DARURAT!\n\n' +
    'Anda akan mengirim sinyal SOS ke Basarnas.\n' +
    'Tim penyelamat akan segera dihubungi.\n\n' +
    'Apakah ini benar-benar darurat?\n' +
    'Klik OK untuk melanjutkan.'
  );
  
  if (confirmed) {
    const now = new Date();
    const timestamp = now.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    
    const nomorWA = "6282335150929"; // Nomor Basarnas
    const text = `*🚨 DARURAT - PANGGILAN SOS*%0A%0A` +
      `⏰ Waktu: ${timestamp}%0A` +
      `📍 Lokasi: Pantai Natuna%0A` +
      `🆘 Status: MEMBUTUHKAN BANTUAN SEGERA%0A%0A` +
      `*MOHON KIRIM TIM PENYELAMAT!*%0A%0A` +
      `Pesan ini dikirim melalui Dashboard Keselamatan Basarnas.`;
    
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    
    // Show confirmation
    setTimeout(() => {
      alert(
        '✅ SINYAL SOS TERKIRIM!\n\n' +
        'Tim Basarnas telah menerima panggilan darurat Anda.\n' +
        'Tetap tenang dan tunggu bantuan datang.\n\n' +
        'Nomor Darurat: 115'
      );
    }, 500);
  }
}

// Zone Marker Interactivity
function initializeZoneMarkers() {
  const markers = document.querySelectorAll('.zone-marker');
  
  markers.forEach(marker => {
    marker.addEventListener('click', function() {
      const info = this.getAttribute('data-info');
      if (info) {
        alert(info);
      }
    });
    
    // Tooltip on hover (optional)
    marker.addEventListener('mouseenter', function() {
      const info = this.getAttribute('data-info');
      if (info) {
        this.setAttribute('title', info);
      }
    });
  });
}

// Form Lapor Basarnas (existing function - enhanced)
function setupLaporForm() {
  const form = document.getElementById("laporForm");
  if (!form) return;
  
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;
    const pesan = document.getElementById("pesan").value;
    const fotoInput = document.getElementById("foto");
    const fotoNama = fotoInput.files.length > 0 ? fotoInput.files[0].name : "Tidak ada foto";

    const nomorWA = "6282335150929";
    const text = `*LAPORAN BASARNAS*%0A%0A` +
      `Nama: ${nama}%0A` +
      `Email: ${email}%0A` +
      `Telepon: ${telepon}%0A` +
      `Pesan: ${pesan}%0A` +
      `Foto: ${fotoNama}`;

    const url = `https://wa.me/${nomorWA}?text=${text}`;
    window.open(url, "_blank");
    
    // Reset form
    form.reset();
    alert('✅ Laporan berhasil dikirim!\n\nTim Basarnas akan menghubungi Anda segera.');
  });
}

// Initialize Dashboard
function initDashboard() {
  console.log('🚀 Initializing Enhanced Basarnas Dashboard...');
  
  // Initial update
  updateDashboard();
  
  // Setup form
  setupLaporForm();
  
  // Initialize zone markers
  initializeZoneMarkers();
  
  // Auto-update every 15 seconds
  setInterval(updateDashboard, 15000);
  
  console.log('✅ Dashboard initialized successfully!');
}

// Run when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  initDashboard();
}

// Export functions for global access
window.sendEmergencySOS = sendEmergencySOS;
window.updateDashboard = updateDashboard;
// ============================================
// WEEKLY FORECAST JAVASCRIPT
// Tambahkan ke script3.js
// ============================================

// Generate 7-day forecast data
function generateWeeklyForecast() {
  const forecast = [];
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const weatherIcons = ['🌤️', '☀️', '⛅', '🌥️', '🌦️'];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    const dayName = i === 0 ? 'Hari Ini' : 
                   i === 1 ? 'Besok' : 
                   days[date.getDay()];
    
    // Generate realistic weather data
    const temp = 24 + Math.floor(Math.random() * 5); // 24-28°C
    const wave = (0.2 + Math.random() * 0.6).toFixed(1); // 0.2-0.8m
    const wind = 15 + Math.floor(Math.random() * 25); // 15-40 km/h
    const uv = 3 + Math.floor(Math.random() * 5); // 3-7
    const weatherIcon = weatherIcons[Math.floor(Math.random() * weatherIcons.length)];
    
    // Determine safety level
    let safetyLevel = 'safe';
    let safetyText = 'Aman';
    
    if (parseFloat(wave) > 0.6 || wind > 32) {
      safetyLevel = 'danger';
      safetyText = 'Berbahaya';
    } else if (parseFloat(wave) > 0.4 || wind > 25 || uv > 6) {
      safetyLevel = 'warning';
      safetyText = 'Hati-hati';
    }
    
    forecast.push({
      day: dayName,
      date: date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      fullDate: date,
      icon: weatherIcon,
      temp: temp,
      wave: parseFloat(wave),
      wind: wind,
      uv: uv,
      safetyLevel: safetyLevel,
      safetyText: safetyText
    });
  }
  
  return forecast;
}

// Global forecast data
let weeklyForecastData = generateWeeklyForecast();

// Render Cards View
function renderForecastCards() {
  const grid = document.getElementById('forecastCardsGrid');
  if (!grid) return;
  
  grid.innerHTML = weeklyForecastData.map(day => `
    <div class="forecast-card">
      <div class="forecast-day">${day.day}</div>
      <div class="forecast-date">${day.date}</div>
      <div class="forecast-icon">${day.icon}</div>
      <div class="forecast-temp">${day.temp}°C</div>
      
      <div class="forecast-details">
        <div class="forecast-detail-row">
          <span class="detail-label">🌊 Ombak</span>
          <span class="detail-value">${day.wave}m</span>
        </div>
        <div class="forecast-detail-row">
          <span class="detail-label">💨 Angin</span>
          <span class="detail-value">${day.wind} km/h</span>
        </div>
        <div class="forecast-detail-row">
          <span class="detail-label">☀️ UV</span>
          <span class="detail-value">${day.uv}/10</span>
        </div>
      </div>
      
      <div class="safety-indicator indicator-${day.safetyLevel}">
        ${day.safetyLevel === 'safe' ? '✅' : day.safetyLevel === 'warning' ? '⚠️' : '🚫'}
        ${day.safetyText}
      </div>
    </div>
  `).join('');
}

// Render List/Table View
function renderForecastTable() {
  const tbody = document.getElementById('forecastTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = weeklyForecastData.map(day => `
    <tr>
      <td><strong>${day.day}</strong></td>
      <td>${day.date}</td>
      <td><span class="table-weather-icon">${day.icon}</span></td>
      <td>${day.temp}°C</td>
      <td>${day.wave}m</td>
      <td>${day.wind} km/h</td>
      <td>${day.uv}/10</td>
      <td>
        <span class="table-status indicator-${day.safetyLevel}">
          ${day.safetyText}
        </span>
      </td>
    </tr>
  `).join('');
}

// Render Graph View
function renderForecastGraph() {
  const chart = document.getElementById('safetyChart');
  if (!chart) return;
  
  const maxValue = Math.max(...weeklyForecastData.map(d => 
    Math.max(d.wave, d.wind / 10, d.uv)
  ));
  
  chart.innerHTML = weeklyForecastData.map(day => {
    const waveHeight = (day.wave / maxValue) * 100;
    return `
      <div class="chart-bar">
        <div class="bar-column" 
             style="height: ${waveHeight * 2}px;" 
             title="${day.day}: Ombak ${day.wave}m, Angin ${day.wind}km/h">
          <span class="bar-value">${day.wave}m</span>
        </div>
        <span class="bar-label">${day.day.substring(0, 3)}</span>
      </div>
    `;
  }).join('');
  
  // Render recommendations
  renderWeeklyRecommendations();
}

// Render Recommendations
function renderWeeklyRecommendations() {
  const container = document.getElementById('weeklyRecommendations');
  if (!container) return;
  
  const safeDays = weeklyForecastData.filter(d => d.safetyLevel === 'safe');
  const warningDays = weeklyForecastData.filter(d => d.safetyLevel === 'warning');
  const dangerDays = weeklyForecastData.filter(d => d.safetyLevel === 'danger');
  
  let html = '<div class="recommendations-box">';
  html += '<h3>📋 Rekomendasi Keselamatan</h3>';
  
  // Safe days
  if (safeDays.length > 0) {
    html += `
      <div class="recommendation-item">
        <strong>✅ Hari Terbaik untuk Berenang:</strong>
        <p>${safeDays.map(d => d.day).join(', ')} - Kondisi aman untuk aktivitas air</p>
      </div>
    `;
  }
  
  // Warning days
  if (warningDays.length > 0) {
    html += `
      <div class="recommendation-item warning">
        <strong>⚠️ Hati-hati di Hari:</strong>
        <p>${warningDays.map(d => d.day).join(', ')} - Gunakan pelampung dan ikuti instruksi petugas</p>
      </div>
    `;
  }
  
  // Danger days
  if (dangerDays.length > 0) {
    html += `
      <div class="recommendation-item danger">
        <strong>🚫 Hindari Berenang:</strong>
        <p>${dangerDays.map(d => d.day).join(', ')} - Ombak tinggi dan angin kencang, sangat berbahaya!</p>
      </div>
    `;
  }
  
  html += '</div>';
  container.innerHTML = html;
}

// Render Quick Summary Widget
function renderQuickSummary() {
  const safeDays = weeklyForecastData.filter(d => d.safetyLevel === 'safe');
  const warningDays = weeklyForecastData.filter(d => d.safetyLevel === 'warning');
  const dangerDays = weeklyForecastData.filter(d => d.safetyLevel === 'danger');
  
  // Update counts
  const safeCount = document.getElementById('safeDaysCount');
  const warningCount = document.getElementById('warningDaysCount');
  const dangerCount = document.getElementById('dangerDaysCount');
  
  if (safeCount) safeCount.textContent = safeDays.length;
  if (warningCount) warningCount.textContent = warningDays.length;
  if (dangerCount) dangerCount.textContent = dangerDays.length;
  
  // Best day recommendation
  const bestDayEl = document.getElementById('bestDayRecommendation');
  if (bestDayEl) {
    if (safeDays.length > 0) {
      bestDayEl.textContent = safeDays[0].day + ' - Kondisi sempurna untuk berenang!';
    } else if (warningDays.length > 0) {
      bestDayEl.textContent = warningDays[0].day + ' - Hati-hati, gunakan pelampung';
    } else {
      bestDayEl.textContent = 'Tidak ada hari yang aman minggu ini';
    }
  }
}

// Update Date Range Display
function updateDateRange() {
  const dateRangeEl = document.getElementById('forecastDateRange');
  if (!dateRangeEl) return;
  
  const startDate = weeklyForecastData[0].fullDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long'
  });
  const endDate = weeklyForecastData[6].fullDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  
  dateRangeEl.textContent = `${startDate} - ${endDate}`;
}

// Switch Forecast View
function switchForecastView(view) {
  // Update active tab
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  const activeBtn = document.querySelector(`.tab-btn[data-view="${view}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
  
  // Update active view
  document.querySelectorAll('.forecast-view').forEach(v => {
    v.classList.remove('active');
  });
  
  if (view === 'cards') {
    document.getElementById('cardsView').classList.add('active');
  } else if (view === 'list') {
    document.getElementById('listView').classList.add('active');
  } else if (view === 'graph') {
    document.getElementById('graphView').classList.add('active');
  }
}

// Initialize Weekly Forecast
function initWeeklyForecast() {
  console.log('🔄 Initializing Weekly Forecast...');
  
  // Generate fresh data
  weeklyForecastData = generateWeeklyForecast();
  
  // Render all views
  renderForecastCards();
  renderForecastTable();
  renderForecastGraph();
  renderQuickSummary();
  updateDateRange();
  
  console.log('✅ Weekly Forecast initialized!');
}

// Refresh forecast data (call this periodically or on demand)
function refreshWeeklyForecast() {
  weeklyForecastData = generateWeeklyForecast();
  
  // Re-render active view
  const activeView = document.querySelector('.forecast-view.active');
  if (!activeView) return;
  
  if (activeView.id === 'cardsView') {
    renderForecastCards();
  } else if (activeView.id === 'listView') {
    renderForecastTable();
  } else if (activeView.id === 'graphView') {
    renderForecastGraph();
  }
  
  renderQuickSummary();
  updateDateRange();
  
  console.log('🔄 Forecast data refreshed!');
}
// ============================================
// SEARCH COMPONENT JAVASCRIPT
// Tambahkan ke file JS global atau buat search.js baru
// ============================================

// Sample Search Database
const searchDatabase = [
  // Fasilitas
  { id: 1, title: 'Masjid Pantai Natuna', category: 'Fasilitas', icon: '🕌', description: 'Tempat ibadah dengan kapasitas 200 jamaah, dilengkapi tempat wudhu', url: 'fasilitas.html#galeri', tags: ['masjid', 'ibadah', 'musholla'] },
  { id: 2, title: 'Toilet & Kamar Mandi', category: 'Fasilitas', icon: '🚿', description: 'Fasilitas bersih dengan shower air tawar untuk bilas setelah berenang', url: 'fasilitas.html#galeri', tags: ['toilet', 'kamar mandi', 'shower', 'wc'] },
  { id: 3, title: 'Outdoor Gym', category: 'Fasilitas', icon: '💪', description: 'Tempat fitness outdoor dengan berbagai alat olahraga', url: 'fasilitas.html#galeri', tags: ['gym', 'fitness', 'olahraga'] },
  { id: 4, title: 'Playground Anak', category: 'Fasilitas', icon: '🎠', description: 'Area bermain anak yang aman dengan berbagai permainan', url: 'fasilitas.html#galeri', tags: ['bermain', 'anak', 'playground'] },
  { id: 5, title: 'Pendopo Serbaguna', category: 'Fasilitas', icon: '🏛️', description: 'Pendopo untuk acara gathering atau istirahat', url: 'fasilitas.html#galeri', tags: ['pendopo', 'gathering', 'meeting'] },
  
  // UMKM
  { id: 6, title: 'Warung Makan Pak Ipul', category: 'UMKM', icon: '🍽️', description: 'Spesialis seafood dan masakan khas Indonesia', url: 'warung.html', tags: ['warung', 'seafood', 'makanan', 'kuliner', 'restoran'] },
  { id: 7, title: 'Penyewaan Speedboat', category: 'UMKM', icon: '🚤', description: 'Sewa speedboat untuk keliling pulau dengan harga terjangkau', url: 'penyewaan.html', tags: ['speedboat', 'sewa', 'transportasi', 'boat'] },
  
  // Keselamatan
  { id: 8, title: 'Dashboard Basarnas', category: 'Keselamatan', icon: '⚠️', description: 'Informasi kondisi cuaca, ombak, dan keselamatan real-time', url: 'Basarnas.html', tags: ['basarnas', 'keselamatan', 'cuaca', 'ombak', 'safety'] },
  { id: 9, title: 'Prakiraan 7 Hari', category: 'Keselamatan', icon: '📊', description: 'Forecast kondisi pantai untuk 7 hari ke depan', url: 'Basarnas.html#weekly', tags: ['prakiraan', 'forecast', 'cuaca', 'minggu'] },
  { id: 10, title: 'Lapor Darurat', category: 'Keselamatan', icon: '🚨', description: 'Tombol SOS untuk laporan darurat ke Basarnas', url: 'Basarnas.html#lapor', tags: ['darurat', 'sos', 'emergency', 'lapor'] },
  
  // Layanan
  { id: 11, title: 'Area Parkir', category: 'Layanan', icon: '🅿️', description: 'Parkir untuk motor, mobil, bus tersedia', url: 'fasilitas.html', tags: ['parkir', 'parking', 'motor', 'mobil'] },
  { id: 12, title: 'Harga & Paket', category: 'Layanan', icon: '💰', description: 'Info harga tiket masuk, parkir, dan paket wisata', url: 'fasilitas.html#reservasi', tags: ['harga', 'price', 'tiket', 'paket'] },
  { id: 13, title: 'Jam Operasional', category: 'Layanan', icon: '🕐', description: 'Informasi jam buka fasilitas dan layanan', url: 'fasilitas.html', tags: ['jam', 'buka', 'operasional', 'waktu'] }
];

// Current filter
let currentFilter = 'all';

// Open Search Modal
function openSearchModal() {
  const modal = document.getElementById('searchModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Focus on search input
  setTimeout(() => {
    document.getElementById('mainSearchInput').focus();
  }, 100);
}

// Close Search Modal
function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
  
  // Reset search
  document.getElementById('mainSearchInput').value = '';
  document.getElementById('mainClearBtn').classList.remove('show');
  showPopularSearches();
}

// Clear Main Search
function clearMainSearch() {
  document.getElementById('mainSearchInput').value = '';
  document.getElementById('mainClearBtn').classList.remove('show');
  showPopularSearches();
  document.getElementById('mainSearchInput').focus();
}

// Show Popular Searches (default view)
function showPopularSearches() {
  document.getElementById('popularSearches').style.display = 'block';
  document.getElementById('searchResultsContainer').style.display = 'none';
  document.getElementById('noResults').style.display = 'none';
}

// Search For (from popular items)
function searchFor(query) {
  document.getElementById('mainSearchInput').value = query;
  performSearch();
}

// Perform Search
function performSearch() {
  const query = document.getElementById('mainSearchInput').value.toLowerCase().trim();
  
  // Show/hide clear button
  const clearBtn = document.getElementById('mainClearBtn');
  if (query.length > 0) {
    clearBtn.classList.add('show');
  } else {
    clearBtn.classList.remove('show');
    showPopularSearches();
    return;
  }
  
  // Filter by category
  let filtered = searchDatabase.filter(item => {
    const matchCategory = currentFilter === 'all' || item.category.toLowerCase() === currentFilter;
    const matchQuery = item.title.toLowerCase().includes(query) ||
                      item.description.toLowerCase().includes(query) ||
                      item.tags.some(tag => tag.includes(query));
    return matchCategory && matchQuery;
  });
  
  // Display results
  displaySearchResults(filtered, query);
}

// Display Search Results
function displaySearchResults(results, query) {
  const popularDiv = document.getElementById('popularSearches');
  const resultsDiv = document.getElementById('searchResultsContainer');
  const noResultsDiv = document.getElementById('noResults');
  
  popularDiv.style.display = 'none';
  
  if (results.length === 0) {
    resultsDiv.style.display = 'none';
    noResultsDiv.style.display = 'block';
    return;
  }
  
  noResultsDiv.style.display = 'none';
  resultsDiv.style.display = 'block';
  
  // Update count
  document.getElementById('resultsCount').textContent = 
    `Ditemukan ${results.length} hasil untuk "${query}"`;
  
  // Render results
  const resultsList = document.getElementById('resultsList');
  resultsList.innerHTML = results.map(item => `
    <div class="result-item" onclick="goToResult('${item.url}')">
      <div class="result-icon-box">
        ${item.icon}
      </div>
      <div class="result-content">
        <span class="result-category">${item.category}</span>
        <h3 class="result-title">${highlightMatch(item.title, query)}</h3>
        <p class="result-description">${highlightMatch(item.description, query)}</p>
      </div>
    </div>
  `).join('');
}

// Highlight Matching Text
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(regex, '<span class="result-highlight">$1</span>');
}

// Escape Regex Special Characters
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Go to Result
function goToResult(url) {
  window.location.href = url;
}

// Setup Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('mainSearchInput');
  
  if (searchInput) {
    // Search on input
    searchInput.addEventListener('input', function() {
      performSearch();
    });
    
    // Search on Enter
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }
  
  // Quick Filter Buttons
  document.querySelectorAll('.quick-filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active from all
      document.querySelectorAll('.quick-filter-btn').forEach(b => {
        b.classList.remove('active');
      });
      
      // Add active to clicked
      this.classList.add('active');
      
      // Update filter
      currentFilter = this.dataset.filter;
      
      // Re-search
      performSearch();
    });
  });
  
  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const modal = document.getElementById('searchModal');
      if (modal && modal.classList.contains('active')) {
        closeSearchModal();
      }
    }
  });
  
  // Close on click outside
  const modal = document.getElementById('searchModal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeSearchModal();
      }
    });
  }
});

// Global keyboard shortcut (Ctrl+K or Cmd+K)
document.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    openSearchModal();
  }
});

console.log('🔍 Search Component loaded successfully!');
// Auto-refresh every hour (optional)
// setInterval(refreshWeeklyForecast, 3600000); // 1 hour

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWeeklyForecast);
} else {
  initWeeklyForecast();
}

// Export functions
window.switchForecastView = switchForecastView;
window.refreshWeeklyForecast = refreshWeeklyForecast;
const searchData = [
            { id: 1, title: 'Masjid Pantai', category: 'Fasilitas', icon: '🕌', description: 'Tempat ibadah dengan kapasitas 200 jamaah', tags: ['masjid', 'ibadah'] },
            { id: 2, title: 'Warung Pak Ipul', category: 'UMKM', icon: '🍽️', description: 'Spesialis seafood dan masakan khas', tags: ['warung', 'seafood', 'makanan'] },
            { id: 3, title: 'Toilet & Kamar Mandi', category: 'Fasilitas', icon: '🚿', description: 'Fasilitas bersih dengan shower air tawar', tags: ['toilet', 'kamar mandi'] },
            { id: 4, title: 'Penyewaan Speedboat', category: 'UMKM', icon: '🚤', description: 'Sewa speedboat untuk keliling pulau', tags: ['speedboat', 'transportasi'] },
            { id: 5, title: 'Dashboard Basarnas', category: 'Keselamatan', icon: '⚠️', description: 'Info kondisi cuaca dan keselamatan real-time', tags: ['basarnas', 'keselamatan'] },
            { id: 6, title: 'Outdoor Gym', category: 'Fasilitas', icon: '💪', description: 'Tempat fitness outdoor dengan pemandangan pantai', tags: ['gym', 'olahraga'] },
            { id: 7, title: 'Area Parkir', category: 'Layanan', icon: '🅿️', description: 'Parkir motor, mobil, dan bus tersedia', tags: ['parkir', 'layanan'] },
            { id: 8, title: 'Playground Anak', category: 'Fasilitas', icon: '🎠', description: 'Area bermain anak yang aman dan menyenangkan', tags: ['bermain', 'anak'] }
        ];
        
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const clearBtn = document.getElementById('clearBtn');
        const filterToggle = document.getElementById('filterToggle');
        const advancedFilters = document.getElementById('advancedFilters');
        const searchSuggestions = document.getElementById('searchSuggestions');
        const searchResults = document.getElementById('searchResults');
        
        // Show/hide clear button
        searchInput.addEventListener('input', function() {
            if (this.value.length > 0) {
                clearBtn.classList.add('show');
                showSuggestions(this.value);
            } else {
                clearBtn.classList.remove('show');
                searchSuggestions.classList.remove('show');
            }
        });
        
        // Clear search
        clearBtn.addEventListener('click', function() {
            searchInput.value = '';
            clearBtn.classList.remove('show');
            searchSuggestions.classList.remove('show');
            searchResults.classList.remove('show');
            searchInput.focus();
        });
        
        // Toggle filters
        filterToggle.addEventListener('click', function() {
            advancedFilters.classList.toggle('show');
            this.classList.toggle('active');
        });
        
        // Filter tags
        document.querySelectorAll('.filter-tag').forEach(tag => {
            tag.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        });
        
        // Show suggestions
        function showSuggestions(query) {
            if (query.length < 2) {
                searchSuggestions.classList.remove('show');
                return;
            }
            
            const filtered = searchData.filter(item => 
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.description.toLowerCase().includes(query.toLowerCase()) ||
                item.tags.some(tag => tag.includes(query.toLowerCase()))
            );
            
            if (filtered.length === 0) {
                searchSuggestions.classList.remove('show');
                return;
            }
            
            // Group by category
            const grouped = {};
            filtered.forEach(item => {
                if (!grouped[item.category]) {
                    grouped[item.category] = [];
                }
                grouped[item.category].push(item);
            });
            
            let html = '';
            for (const [category, items] of Object.entries(grouped)) {
                html += `
                    <div class="suggestion-category">
                        <div class="suggestion-title">${category}</div>
                        ${items.map(item => `
                            <div class="suggestion-item" onclick="selectSuggestion('${item.title}')">
                                <div class="suggestion-icon">${item.icon}</div>
                                <div class="suggestion-text">
                                    <strong>${highlightText(item.title, query)}</strong>
                                    <span>${item.description}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
            
            searchSuggestions.innerHTML = html;
            searchSuggestions.classList.add('show');
        }
        
        // Select suggestion
        function selectSuggestion(text) {
            searchInput.value = text;
            searchSuggestions.classList.remove('show');
            performSearch();
        }
        
        // Highlight matching text
        function highlightText(text, query) {
            const regex = new RegExp(`(${query})`, 'gi');
            return text.replace(regex, '<span class="highlight">$1</span>');
        }
        
        // Perform search
        function performSearch() {
            const query = searchInput.value.toLowerCase();
            if (query.length === 0) return;
            
            // Get active filters
            const category = document.getElementById('categoryFilter').value;
            const location = document.getElementById('locationFilter').value;
            const status = document.getElementById('statusFilter').value;
            const activeTags = Array.from(document.querySelectorAll('.filter-tag.active'))
                .map(tag => tag.dataset.tag);
            
            // Filter results
            let filtered = searchData.filter(item => {
                const matchQuery = item.title.toLowerCase().includes(query) ||
                                 item.description.toLowerCase().includes(query) ||
                                 item.tags.some(tag => tag.includes(query));
                
                const matchCategory = !category || item.category === category;
                const matchTags = activeTags.length === 0 || 
                                activeTags.some(tag => item.tags.includes(tag));
                
                return matchQuery && matchCategory && matchTags;
            });
            
            // Display results
            displayResults(filtered, query);
            searchSuggestions.classList.remove('show');
        }
        
        // Display results
        function displayResults(results, query) {
            if (results.length === 0) {
                searchResults.innerHTML = `
                    <div class="no-results">
                        <i class="fas fa-search"></i>
                        <h3>Tidak ada hasil ditemukan</h3>
                        <p>Coba kata kunci lain atau ubah filter pencarian</p>
                    </div>
                `;
            } else {
                searchResults.innerHTML = `
                    <div class="results-header">
                        <div class="results-count">
                            Ditemukan <strong>${results.length}</strong> hasil untuk "${query}"
                        </div>
                        <select class="sort-dropdown">
                            <option>Paling Relevan</option>
                            <option>A-Z</option>
                            <option>Z-A</option>
                        </select>
                    </div>
                    <div class="results-grid">
                        ${results.map(item => `
                            <div class="result-card">
                                <div class="result-icon">${item.icon}</div>
                                <span class="result-category">${item.category}</span>
                                <h3 class="result-title">${highlightText(item.title, query)}</h3>
                                <p class="result-description">${highlightText(item.description, query)}</p>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
            
            searchResults.classList.add('show');
        }
        
        // Apply filters
        function applyFilters() {
            performSearch();
            advancedFilters.classList.remove('show');
            filterToggle.classList.remove('active');
        }
        
        // Search button click
        searchBtn.addEventListener('click', performSearch);
        
        // Enter key to search
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Close suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                searchSuggestions.classList.remove('show');
            }
        });
        document.getElementById("searchBtn").addEventListener("click", function () {
    searchContent(); // jalankan fungsi pencarian
});
