document.addEventListener('DOMContentLoaded', () => {
    // Shared Colors
    const primaryGreen = '#1B3022';
    const accentTan = '#D4A373';
    const softCream = '#F9F7F2';
    const mutedText = '#6C757D';

    // 1. Production Bar Chart (Stacked AM vs PM)
    new Chart(document.getElementById('productionBarChart'), {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'AM Yield',
                    data: [2100, 2300, 2200, 2500, 2400, 2600, 2500],
                    backgroundColor: primaryGreen,
                    borderRadius: 6
                },
                {
                    label: 'PM Yield',
                    data: [1900, 2100, 2000, 2200, 2100, 2300, 2250],
                    backgroundColor: accentTan,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, grid: { display: false } },
                y: { stacked: true, grid: { borderDash: [5, 5] } }
            },
            plugins: { legend: { position: 'bottom' } }
        }
    });

    // 2. Quality Line Chart (Fat & Protein)
    new Chart(document.getElementById('qualityLineChart'), {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [
                {
                    label: 'Fat Content (%)',
                    data: [3.8, 4.1, 3.9, 4.2],
                    borderColor: accentTan,
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'Protein (%)',
                    data: [3.2, 3.3, 3.1, 3.4],
                    borderColor: primaryGreen,
                    tension: 0.4,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    // 3. Efficiency Radar Chart
    new Chart(document.getElementById('efficiencyRadarChart'), {
        type: 'radar',
        data: {
            labels: ['Yield', 'Mobility', 'Rumination', 'Health Index', 'Weight Gain'],
            datasets: [{
                label: 'Herd Average',
                data: [85, 70, 90, 95, 65],
                backgroundColor: 'rgba(212, 163, 115, 0.2)',
                borderColor: accentTan,
                pointBackgroundColor: accentTan
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { display: false },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });

    // 4. Breed Doughnut Chart
    new Chart(document.getElementById('breedDoughnutChart'), {
        type: 'doughnut',
        data: {
            labels: ['Holstein', 'Jersey', 'Guernsey', 'Other'],
            datasets: [{
                data: [650, 420, 150, 64],
                backgroundColor: [primaryGreen, accentTan, '#4A5D4E', '#E5D3B3'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            cutout: '70%'
        }
    });

    // 5. Feed Bar Chart
    new Chart(document.getElementById('feedBarChart'), {
        type: 'bar',
        data: {
            labels: ['Forage', 'Grain', 'Supplements'],
            datasets: [{
                label: 'Intake (KG)',
                data: [45, 12, 3],
                backgroundColor: [accentTan, primaryGreen, '#2C2C2C'],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: { legend: { display: false } }
        }
    });

    // Initialize Map (Preserved from previous version)
    const map = L.map('map').setView([46.8182, 8.2275], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    const cowIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='background-color:#1B3022; width:12px; height:12px; border-radius:50%; border:2px solid #fff;'></div>",
        iconSize: [12, 12]
    });
    [[46.8182, 8.2275], [46.8190, 8.2285], [46.8175, 8.2260]].forEach(pos => L.marker(pos, { icon: cowIcon }).addTo(map));
});
