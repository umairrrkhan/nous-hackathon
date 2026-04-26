document.addEventListener('DOMContentLoaded', () => {
    // Kinetic Theme Palette
    const neonLime = '#CCFF00';
    const neonCyan = '#00F0FF';
    const bgDark = '#0D1117';
    const textDim = '#8B949E';

    // Global Chart Defaults
    Chart.defaults.color = textDim;
    Chart.defaults.font.family = "'JetBrains Mono', monospace";
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.05)';

    // 1. Production Trajectory (Bar Chart)
    new Chart(document.getElementById('productionBarChart'), {
        type: 'bar',
        data: {
            labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
            datasets: [
                {
                    label: 'AM_VELOCITY',
                    data: [2100, 2300, 2200, 2500, 2400, 2600, 2500],
                    backgroundColor: neonLime,
                    borderRadius: 4
                },
                {
                    label: 'PM_VELOCITY',
                    data: [1900, 2100, 2000, 2200, 2100, 2300, 2250],
                    backgroundColor: neonCyan,
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, grid: { display: false } },
                y: { stacked: true, grid: { borderDash: [2, 2] } }
            },
            plugins: {
                legend: { position: 'top', align: 'end', labels: { boxWidth: 10, usePointStyle: true } }
            }
        }
    });

    // 2. Bio Quality Index (Line Chart)
    new Chart(document.getElementById('qualityLineChart'), {
        type: 'line',
        data: {
            labels: ['T-4', 'T-3', 'T-2', 'T-1'],
            datasets: [
                {
                    label: 'FAT_INDEX',
                    data: [3.8, 4.1, 3.9, 4.2],
                    borderColor: neonLime,
                    backgroundColor: 'rgba(204, 255, 0, 0.05)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: neonLime
                },
                {
                    label: 'PRO_INDEX',
                    data: [3.2, 3.3, 3.1, 3.4],
                    borderColor: neonCyan,
                    backgroundColor: 'rgba(0, 240, 255, 0.05)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: neonCyan
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', align: 'end', labels: { boxWidth: 10 } }
            }
        }
    });

    // 3. Herd Efficiency (Radar)
    new Chart(document.getElementById('efficiencyRadarChart'), {
        type: 'radar',
        data: {
            labels: ['YLD', 'MOB', 'RUM', 'BIO', 'WGT'],
            datasets: [{
                label: 'CORE_AVERAGE',
                data: [85, 70, 90, 95, 65],
                backgroundColor: 'rgba(204, 255, 0, 0.1)',
                borderColor: neonLime,
                borderWidth: 2,
                pointBackgroundColor: neonLime
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                    pointLabels: { color: textDim, font: { size: 10 } },
                    ticks: { display: false },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // 4. Fleet Distribution (Doughnut)
    new Chart(document.getElementById('breedDoughnutChart'), {
        type: 'doughnut',
        data: {
            labels: ['HLS', 'JSY', 'GNS', 'OTH'],
            datasets: [{
                data: [650, 420, 150, 64],
                backgroundColor: [neonLime, neonCyan, '#1E2228', '#30363D'],
                borderWidth: 0,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            plugins: {
                legend: { position: 'right', labels: { boxWidth: 10, padding: 20 } }
            }
        }
    });

    // 5. Milk Derivatives Flow (Horizontal Bar)
    new Chart(document.getElementById('milkDerivativesChart'), {
        type: 'bar',
        data: {
            labels: ['RAW_MILK', 'CHEESE_BASE', 'BUTTER_FAT', 'WHEY_PRO'],
            datasets: [{
                label: 'KG_PER_HOUR',
                data: [450, 320, 180, 240],
                backgroundColor: [neonLime, neonCyan, neonLime, neonCyan],
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { borderDash: [2, 2] } },
                y: { grid: { display: false } }
            }
        }
    });

    // 6. Live Coordinate Feed Simulation
    const coordFeed = document.getElementById('coord-feed');
    const prefixes = ['FLEET_A', 'FLEET_B', 'CALF_N', 'UNIT_X'];
    
    function generateCoord() {
        const id = prefixes[Math.floor(Math.random() * prefixes.length)] + '_' + Math.floor(Math.random() * 999);
        const lat = (Math.random() * 10 + 40).toFixed(4);
        const lng = (Math.random() * 10 - 80).toFixed(4);
        const entry = document.createElement('div');
        entry.className = 'coord-entry';
        entry.innerHTML = `[${new Date().toLocaleTimeString()}] <span style="color:white">${id}</span> :: LOC(${lat}, ${lng})`;
        
        coordFeed.prepend(entry);
        if (coordFeed.children.length > 15) {
            coordFeed.removeChild(coordFeed.lastChild);
        }
    }

    setInterval(generateCoord, 2000);
    for(let i=0; i<8; i++) generateCoord();

    // 7. Background Kinetic Path Re-trigger (Optional smoothing)
    console.log('BOVINE_KINETIC_OS :: INITIALIZED');
});
