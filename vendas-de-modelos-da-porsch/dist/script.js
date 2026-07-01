// Dataset cronológico real extraído de porsche_database_sanitized.xlsx
const rawData = [
    {"SaleDateSanitized":"2024-03-14","PorscheModelSanitized":"911 Turbo S","ModelYearSanitized":2024,"CitySanitized":"Seattle","PayMethodSanitized":"Wire Transfer","SalesPriceSanitized":235000.0,"VehicleMileageSanitized":1200},
    {"SaleDateSanitized":"2024-04-18","PorscheModelSanitized":"Cayenne Coupe","ModelYearSanitized":2023,"CitySanitized":"Austin","PayMethodSanitized":"Financing","SalesPriceSanitized":112750.0,"VehicleMileageSanitized":6400},
    {"SaleDateSanitized":"2024-05-22","PorscheModelSanitized":"Taycan 4S","ModelYearSanitized":2024,"CitySanitized":"Los Angeles","PayMethodSanitized":"Bank Transfer","SalesPriceSanitized":121000.0,"VehicleMileageSanitized":0},
    {"SaleDateSanitized":"2024-07-11","PorscheModelSanitized":"Panamera","ModelYearSanitized":2023,"CitySanitized":"Chicago","PayMethodSanitized":"Lease","SalesPriceSanitized":105000.0,"VehicleMileageSanitized":11200},
    {"SaleDateSanitized":"2024-08-19","PorscheModelSanitized":"Macan T","ModelYearSanitized":2024,"CitySanitized":"New York","PayMethodSanitized":"Debit Card","SalesPriceSanitized":64500.0,"VehicleMileageSanitized":10},
    {"SaleDateSanitized":"2025-01-06","PorscheModelSanitized":"718 Cayman","ModelYearSanitized":2022,"CitySanitized":"Boston","PayMethodSanitized":"Credit Card","SalesPriceSanitized":79500.0,"VehicleMileageSanitized":9800},
    {"SaleDateSanitized":"2025-02-14","PorscheModelSanitized":"718 Boxster GTS","ModelYearSanitized":2022,"CitySanitized":"San Francisco","PayMethodSanitized":"Financing","SalesPriceSanitized":92000.0,"VehicleMileageSanitized":5300},
    {"SaleDateSanitized":"2025-03-21","PorscheModelSanitized":"Cayenne E-Hybrid","ModelYearSanitized":2024,"CitySanitized":"Houston","PayMethodSanitized":"Bank Transfer","SalesPriceSanitized":118000.0,"VehicleMileageSanitized":800},
    {"SaleDateSanitized":"2025-07-22","PorscheModelSanitized":"Taycan GTS","ModelYearSanitized":2023,"CitySanitized":"Anaheim","PayMethodSanitized":"Credit Card","SalesPriceSanitized":142000.0,"VehicleMileageSanitized":6600},
    {"SaleDateSanitized":"2025-10-12","PorscheModelSanitized":"Panamera 4S","ModelYearSanitized":2021,"CitySanitized":"Atlanta","PayMethodSanitized":"Wire Transfer","SalesPriceSanitized":115000.0,"VehicleMileageSanitized":18500},
    {"SaleDateSanitized":"2025-12-22","PorscheModelSanitized":"Macan S","ModelYearSanitized":2024,"CitySanitized":"Wichita","PayMethodSanitized":"ACH Payment","SalesPriceSanitized":74200.0,"VehicleMileageSanitized":15},
    {"SaleDateSanitized":"2026-02-19","PorscheModelSanitized":"911 Turbo","ModelYearSanitized":2022,"CitySanitized":"Albuquerque","PayMethodSanitized":"Crypto Payment","SalesPriceSanitized":198300.0,"VehicleMileageSanitized":2400},
    {"SaleDateSanitized":"2026-04-08","PorscheModelSanitized":"Cayenne Turbo GT","ModelYearSanitized":2024,"CitySanitized":"New Orleans","PayMethodSanitized":"Bank Transfer","SalesPriceSanitized":210500.0,"VehicleMileageSanitized":320},
    {"SaleDateSanitized":"2026-06-15","PorscheModelSanitized":"911 Carrera Cabriolet","ModelYearSanitized":2023,"CitySanitized":"Anchorage","PayMethodSanitized":"Financing","SalesPriceSanitized":132000.0,"VehicleMileageSanitized":8800},
    {"SaleDateSanitized":"2026-08-18","PorscheModelSanitized":"911 GT3 RS","ModelYearSanitized":2026,"CitySanitized":"Arlington","PayMethodSanitized":"Wire Transfer","SalesPriceSanitized":286500.0,"VehicleMileageSanitized":700},
    {"SaleDateSanitized":"2026-10-16","PorscheModelSanitized":"718 Cayman GT4","ModelYearSanitized":2022,"CitySanitized":"Atlanta","PayMethodSanitized":"Cash","SalesPriceSanitized":141000.0,"VehicleMileageSanitized":4100},
    {"SaleDateSanitized":"2026-12-28","PorscheModelSanitized":"911 Carrera Cabriolet","ModelYearSanitized":2020,"CitySanitized":"Atlanta","PayMethodSanitized":"Lease","SalesPriceSanitized":178800.0,"VehicleMileageSanitized":6800},
    {"SaleDateSanitized":"2027-03-18","PorscheModelSanitized":"Panamera","ModelYearSanitized":2023,"CitySanitized":"Wichita","PayMethodSanitized":"Financing","SalesPriceSanitized":135400.0,"VehicleMileageSanitized":9800},
    {"SaleDateSanitized":"2027-05-27","PorscheModelSanitized":"Cayenne Coupe","ModelYearSanitized":2024,"CitySanitized":"New Orleans","PayMethodSanitized":"Debit Card","SalesPriceSanitized":150900.0,"VehicleMileageSanitized":120},
    {"SaleDateSanitized":"2027-07-22","PorscheModelSanitized":"Macan T","ModelYearSanitized":2024,"CitySanitized":"Wichita","PayMethodSanitized":"Bank Transfer","SalesPriceSanitized":142000.0,"VehicleMileageSanitized":0}
];

let modelChart, paymentChart, evolutionChart;

window.addEventListener('DOMContentLoaded', () => {
    buildFilterOptions();
    initializeCharts();
    applyFilters();
});

function buildFilterOptions() {
    const models = [...new Set(rawData.map(i => i.PorscheModelSanitized))].sort();
    const years = [...new Set(rawData.map(i => i.ModelYearSanitized))].sort((a,b) => b-a);
    const cities = [...new Set(rawData.map(i => i.CitySanitized))].sort();
    const methods = [...new Set(rawData.map(i => i.PayMethodSanitized))].sort();

    const mSelect = document.getElementById('filter-model');
    models.forEach(m => mSelect.add(new Option(m, m)));

    const ySelect = document.getElementById('filter-year');
    years.forEach(y => ySelect.add(new Option(y, y)));

    const cSelect = document.getElementById('filter-city');
    cities.forEach(c => cSelect.add(new Option(c, c)));

    const paySelect = document.getElementById('filter-method');
    methods.forEach(p => paySelect.add(new Option(p, p)));
}

function initializeCharts() {
    // 1. Gráfico de Evolución Histórica (Línea elegante)
    const ctxEval = document.getElementById('salesEvolutionChart').getContext('2d');
    evolutionChart = new Chart(ctxEval, {
        type: 'line',
        data: { labels: [], datasets: [{ label: 'Faturamento Mensal ($)', data: [], borderColor: '#000000', backgroundColor: 'rgba(0,0,0,0.03)', borderWidth: 2, fill: true, tension: 0.2, pointBackgroundColor: '#d4af37' }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f5f5f7' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 2. Gráfico de Modelos
    const ctxModel = document.getElementById('porscheModelChart').getContext('2d');
    modelChart = new Chart(ctxModel, {
        type: 'bar',
        data: { labels: [], datasets: [{ data: [], backgroundColor: '#1c1c1e', barThickness: 18 }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f5f5f7' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 3. Gráfico de Pagos
    const ctxPay = document.getElementById('paymentMethodChart').getContext('2d');
    paymentChart = new Chart(ctxPay, {
        type: 'doughnut',
        data: { labels: [], datasets: [{ data: [], backgroundColor: ['#000000', '#2c2c2e', '#48484a', '#636366', '#8e8e93', '#d4af37'] }] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 10 } } } }
        }
    });
}

function applyFilters() {
    const mVal = document.getElementById('filter-model').value;
    const yVal = document.getElementById('filter-year').value;
    const cVal = document.getElementById('filter-city').value;
    const pVal = document.getElementById('filter-method').value;

    const filtered = rawData.filter(item => {
        return (mVal === 'All' || item.PorscheModelSanitized === mVal) &&
               (yVal === 'All' || item.ModelYearSanitized.toString() === yVal) &&
               (cVal === 'All' || item.CitySanitized === cVal) &&
               (pVal === 'All' || item.PayMethodSanitized === pVal);
    });

    renderKPIs(filtered);
    renderCharts(filtered);
    renderTables(filtered);
}

function renderKPIs(data) {
    if (data.length === 0) {
        document.getElementById('kpi-revenue').innerText = "$ 0,00";
        document.getElementById('kpi-volume').innerText = "0";
        document.getElementById('kpi-top-year').innerText = "-";
        document.getElementById('kpi-avg-price').innerText = "$ 0,00";
        return;
    }

    const revenue = data.reduce((acc, i) => acc + i.SalesPriceSanitized, 0);
    const volume = data.length;
    const avg = revenue / volume;

    const yCounts = {};
    data.forEach(i => yCounts[i.ModelYearSanitized] = (yCounts[i.ModelYearSanitized] || 0) + 1);
    const topYear = Object.keys(yCounts).reduce((a, b) => yCounts[a] > yCounts[b] ? a : b);

    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
    document.getElementById('kpi-revenue').innerText = formatter.format(revenue);
    document.getElementById('kpi-volume').innerText = volume;
    document.getElementById('kpi-top-year').innerText = `MY ${topYear}`;
    document.getElementById('kpi-avg-price').innerText = formatter.format(avg);
}

function renderCharts(data) {
    // Agrupación para Evolución Histórica (Meses ordenados)
    const timeCounts = {};
    // Asegurar ordenamiento cronológico por fecha completa o año-mes
    const sortedData = [...data].sort((a,b) => new Date(a.SaleDateSanitized) - new Date(b.SaleDateSanitized));
    
    sortedData.forEach(i => {
        const dateKey = i.SaleDateSanitized.substring(0, 7); // YYYY-MM
        timeCounts[dateKey] = (timeCounts[dateKey] || 0) + i.SalesPriceSanitized;
    });
    evolutionChart.data.labels = Object.keys(timeCounts);
    evolutionChart.data.datasets[0].data = Object.values(timeCounts);
    evolutionChart.update();

    // Modelos
    const mCounts = {};
    data.forEach(i => mCounts[i.PorscheModelSanitized] = (mCounts[i.PorscheModelSanitized] || 0) + 1);
    modelChart.data.labels = Object.keys(mCounts);
    modelChart.data.datasets[0].data = Object.values(mCounts);
    modelChart.update();

    // Pagos
    const pCounts = {};
    data.forEach(i => pCounts[i.PayMethodSanitized] = (pCounts[i.PayMethodSanitized] || 0) + 1);
    paymentChart.data.labels = Object.keys(pCounts);
    paymentChart.data.datasets[0].data = Object.values(pCounts);
    paymentChart.update();
}

function renderTables(data) {
    const cityGroups = {};
    data.forEach(item => {
        if (!cityGroups[item.CitySanitized]) cityGroups[item.CitySanitized] = [];
        cityGroups[item.CitySanitized].push(item.PorscheModelSanitized);
    });

    const modelTableBody = document.querySelector('#city-models-table tbody');
    const insightTableBody = document.querySelector('#city-insights-table tbody');
    modelTableBody.innerHTML = '';
    insightTableBody.innerHTML = '';

    Object.keys(cityGroups).forEach(city => {
        const list = cityGroups[city];
        const countMap = {};
        let topModel = list[0], max = 1;
        
        list.forEach(m => {
            countMap[m] = (countMap[m] || 0) + 1;
            if(countMap[m] > max) { topModel = m; max = countMap[m]; }
        });

        const r1 = document.createElement('tr');
        r1.innerHTML = `<td><b>${city}</b></td><td>${topModel}</td><td><span class="badge-premium">${max} u</span></td>`;
        modelTableBody.appendChild(r1);

        const subData = data.filter(i => i.CitySanitized === city);
        const cityRev = subData.reduce((acc, i) => acc + i.SalesPriceSanitized, 0);
        const avgKm = subData.reduce((acc, i) => acc + i.VehicleMileageSanitized, 0) / subData.length;

        const r2 = document.createElement('tr');
        r2.innerHTML = `
            <td><b>${city}</b></td>
            <td>${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(cityRev)}</td>
            <td>${Math.round(avgKm)} mi</td>
        `;
        insightTableBody.appendChild(r2);
    });
}

function resetFilters() {
    document.getElementById('filter-model').value = 'All';
    document.getElementById('filter-year').value = 'All';
    document.getElementById('filter-city').value = 'All';
    document.getElementById('filter-method').value = 'All';
    applyFilters();
}