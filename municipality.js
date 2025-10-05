let allReports = [];
let filteredReports = [];
fetch("config.json")
.then(res => res.json())
.then(data => {
    console.log(data);
});

function loadReports() {
    allReports = JSON.parse(localStorage.getItem('pollutionReports') || '[]');

    if (allReports.length === 0) {
        allReports = [
            {
                reporterName: 'Rajesh Kumar',
                location: 'Connaught Place, Delhi',
                category: 'burning',
                description: 'Large amount of waste burning near the metro station causing severe smoke.',
                photoLink: 'https://example.com/photo1.jpg',
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                status: 'pending'
            },
            {
                reporterName: 'Priya Sharma',
                location: 'Dwarka Sector 10',
                category: 'construction',
                description: 'Construction site without proper dust control measures.',
                photoLink: '',
                timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
                status: 'pending'
            },
            {
                reporterName: 'Amit Singh',
                location: 'Anand Vihar',
                category: 'traffic',
                description: 'Heavy traffic congestion with vehicles idling for hours, creating pollution.',
                photoLink: 'https://example.com/photo2.jpg',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
                status: 'resolved'
            },
            {
                reporterName: 'Neha Gupta',
                location: 'Rohini Sector 15',
                category: 'industrial',
                description: 'Factory emitting thick black smoke continuously.',
                photoLink: '',
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'pending'
            },
            {
                reporterName: 'Suresh Verma',
                location: 'Noida Sector 62',
                category: 'burning',
                description: 'Garbage burning in open area near residential complex.',
                photoLink: 'https://example.com/photo3.jpg',
                timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
                status: 'pending'
            }
        ];
        localStorage.setItem('pollutionReports', JSON.stringify(allReports));
    }

    filteredReports = [...allReports];
    updateStatistics();
    renderReports();
}

function updateStatistics() {
    const totalReports = allReports.length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayReports = allReports.filter(report => {
        const reportDate = new Date(report.timestamp);
        reportDate.setHours(0, 0, 0, 0);
        return reportDate.getTime() === today.getTime();
    }).length;

    const pendingReports = allReports.filter(r => r.status === 'pending').length;

    const currentAQI = Math.floor(Math.random() * (300 - 150 + 1)) + 150;

    document.getElementById('totalReports').textContent = totalReports;
    document.getElementById('todayReports').textContent = todayReports;
    document.getElementById('pendingReports').textContent = pendingReports;
    document.getElementById('currentAQI').textContent = currentAQI;
}

function renderReports() {
    const tbody = document.getElementById('reportsTableBody');

    if (filteredReports.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="no-data">No reports found</td></tr>';
        return;
    }

    tbody.innerHTML = filteredReports.map((report, index) => {
        const date = new Date(report.timestamp);
        const formattedDate = date.toLocaleDateString('en-IN');
        const formattedTime = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

        const categoryLabel = {
            'burning': 'Waste Burning',
            'construction': 'Construction Dust',
            'traffic': 'Traffic Congestion',
            'industrial': 'Industrial Emissions',
            'other': 'Other'
        }[report.category] || report.category;

        const statusClass = report.status === 'pending' ? 'status-pending' : 'status-resolved';
        const statusText = report.status === 'pending' ? 'Pending' : 'Resolved';

        const photoCell = report.photoLink
            ? '<a href="' + report.photoLink + '" target="_blank" class="photo-link">View</a>'
            : '-';

        return '<tr><td>' + (index + 1) + '</td><td>' + formattedDate + '<br>' + formattedTime + '</td><td>' + report.reporterName + '</td><td>' + report.location + '</td><td>' + categoryLabel + '</td><td>' + report.description + '</td><td>' + photoCell + '</td><td><span class="status-badge ' + statusClass + '">' + statusText + '</span></td></tr>';
    }).join('');
}

function createCategoryPieChart() {
    const categoryCounts = {
        'burning': 0,
        'construction': 0,
        'traffic': 0,
        'industrial': 0,
        'other': 0
    };

    allReports.forEach(report => {
        if (categoryCounts.hasOwnProperty(report.category)) {
            categoryCounts[report.category]++;
        }
    });

    const ctx = document.getElementById('categoryPieChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Waste Burning', 'Construction Dust', 'Traffic Congestion', 'Industrial Emissions', 'Other'],
            datasets: [{
                data: [
                    categoryCounts.burning,
                    categoryCounts.construction,
                    categoryCounts.traffic,
                    categoryCounts.industrial,
                    categoryCounts.other
                ],
                backgroundColor: [
                    '#ef4444',
                    '#f59e0b',
                    '#8b5cf6',
                    '#06b6d4',
                    '#64748b'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                },
                title: {
                    display: false
                }
            }
        }
    });
}

function createPollutionTrendChart() {
    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
        data.push(Math.floor(Math.random() * (280 - 140 + 1)) + 140);
    }

    const ctx = document.getElementById('pollutionTrendChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'AQI',
                data: data,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'AQI Value'
                    }
                }
            }
        }
    });
}

document.getElementById('filterCategory').addEventListener('change', (e) => {
    const category = e.target.value;

    if (category === 'all') {
        filteredReports = [...allReports];
    } else {
        filteredReports = allReports.filter(report => report.category === category);
    }

    renderReports();
});

document.getElementById('filterDate').addEventListener('change', (e) => {
    const selectedDate = e.target.value;

    if (!selectedDate) {
        filteredReports = [...allReports];
    } else {
        const filterDate = new Date(selectedDate);
        filterDate.setHours(0, 0, 0, 0);

        filteredReports = allReports.filter(report => {
            const reportDate = new Date(report.timestamp);
            reportDate.setHours(0, 0, 0, 0);
            return reportDate.getTime() === filterDate.getTime();
        });
    }

    renderReports();
});

loadReports();
createCategoryPieChart();
createPollutionTrendChart();
