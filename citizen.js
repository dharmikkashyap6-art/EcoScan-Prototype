const API_BASE = '/api';

let userPoints = parseInt(localStorage.getItem('ecoPoints') || '0');
document.getElementById('userPoints').textContent = userPoints;

const aqiCategories = {
    good: { range: [0, 50], label: 'Good', class: 'aqi-good', health: 'Air quality is satisfactory. Air pollution poses little or no risk. Enjoy your outdoor activities!' },
    moderate: { range: [51, 100], label: 'Moderate', class: 'aqi-moderate', health: 'Air quality is acceptable. However, unusually sensitive people should consider limiting prolonged outdoor exertion.' },
    unhealthySensitive: { range: [101, 150], label: 'Unhealthy for Sensitive Groups', class: 'aqi-unhealthy-sensitive', health: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected. Consider reducing prolonged outdoor activities if you are sensitive.' },
    unhealthy: { range: [151, 200], label: 'Unhealthy', class: 'aqi-unhealthy', health: 'Everyone may begin to experience health effects. Members of sensitive groups may experience more serious health effects. Avoid prolonged outdoor exertion.' },
    veryUnhealthy: { range: [201, 300], label: 'Very Unhealthy', class: 'aqi-very-unhealthy', health: 'Health alert: The risk of health effects is increased for everyone. Avoid outdoor activities. Keep windows closed and use air purifiers if available.' },
    hazardous: { range: [301, 500], label: 'Hazardous', class: 'aqi-hazardous', health: 'Health warning of emergency conditions. Everyone is likely to be affected. Stay indoors and keep activity levels low. Wear N95 masks if you must go outside.' }
};

function getAQICategory(aqi) {
    for (const [key, value] of Object.entries(aqiCategories)) {
        if (aqi >= value.range[0] && aqi <= value.range[1]) {
            return value;
        }
    }
    return aqiCategories.hazardous;
}

async function fetchCurrentAQI() {
    try {
        const aqi = Math.floor(Math.random() * (300 - 150 + 1)) + 150;

        const category = getAQICategory(aqi);

        document.getElementById('aqiValue').textContent = aqi;

        const categoryElement = document.getElementById('aqiCategory');
        categoryElement.textContent = category.label;
        categoryElement.className = 'aqi-category ' + category.class;

        document.getElementById('healthMessage').textContent = category.health;

        const now = new Date();
        const options = { timeZone: 'Asia/Kolkata' };
        document.getElementById('lastUpdated').textContent =
            'Last updated: ' + now.toLocaleString('en-IN', options);

        if (aqi > 200) {
            showNotification('Air quality is very poor! Please take necessary precautions.', 'error');
        }
    } catch (error) {
        console.error('Error fetching AQI:', error);
        document.getElementById('aqiValue').textContent = 'Error';
    }
}

async function fetchAQITrend() {
    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
        data.push(Math.floor(Math.random() * (250 - 120 + 1)) + 120);
    }

    const ctx = document.getElementById('aqiTrendChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'AQI',
                data: data,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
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

function createSourceChart() {
    const ctx = document.getElementById('sourceChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Stubble Burning', 'Traffic', 'Industry', 'Construction', 'Other'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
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

function initMap() {
    const map = L.map('map').setView([28.6139, 77.2090], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const hotspots = [
        { name: 'Connaught Place', lat: 28.6304, lng: 77.2177, aqi: 245 },
        { name: 'Anand Vihar', lat: 28.6469, lng: 77.3162, aqi: 320 },
        { name: 'Dwarka', lat: 28.5921, lng: 77.0460, aqi: 198 },
        { name: 'Rohini', lat: 28.7496, lng: 77.0669, aqi: 215 },
        { name: 'Noida Sector 62', lat: 28.6273, lng: 77.3671, aqi: 287 }
    ];

    hotspots.forEach(spot => {
        const category = getAQICategory(spot.aqi);
        const color = category.class.includes('good') ? 'green' :
                     category.class.includes('moderate') ? 'yellow' :
                     category.class.includes('unhealthy') ? 'red' : 'darkred';

        const marker = L.circleMarker([spot.lat, spot.lng], {
            radius: 10,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.7
        }).addTo(map);

        marker.bindPopup('<b>' + spot.name + '</b><br>AQI: ' + spot.aqi + '<br>' + category.label);
    });
}

function loadSafeRoutes() {
    const routes = [
        { from: 'Connaught Place', to: 'India Gate', aqi: 145, distance: '3.2 km' },
        { from: 'Dwarka', to: 'Aerocity', aqi: 168, distance: '8.5 km' },
        { from: 'Noida Sector 18', to: 'Greater Noida', aqi: 192, distance: '15.3 km' }
    ];

    const routeList = document.getElementById('routeList');
    routeList.innerHTML = routes.map(route => {
        const category = getAQICategory(route.aqi);
        return '<div class="route-card"><div class="route-info"><h3>' + route.from + ' → ' + route.to + '</h3><p>' + route.distance + '</p></div><div class="route-aqi ' + category.class + '">' + route.aqi + '</div></div>';
    }).join('');
}

document.getElementById('reportForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        reporterName: document.getElementById('reporterName').value,
        location: document.getElementById('location').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
        photoLink: document.getElementById('photoLink').value,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };

    try {
        const reports = JSON.parse(localStorage.getItem('pollutionReports') || '[]');
        reports.push(formData);
        localStorage.setItem('pollutionReports', JSON.stringify(reports));

        userPoints += 10;
        localStorage.setItem('ecoPoints', userPoints.toString());
        document.getElementById('userPoints').textContent = userPoints;

        showNotification('Report submitted successfully! You earned 10 Eco Action Points.', 'success');

        document.getElementById('reportForm').reset();
    } catch (error) {
        console.error('Error submitting report:', error);
        showNotification('Error submitting report. Please try again.', 'error');
    }
});

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = 'notification ' + type + ' show';

    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

fetchCurrentAQI();
fetchAQITrend();
createSourceChart();
initMap();
loadSafeRoutes();

setInterval(fetchCurrentAQI, 300000);

