// =============================================
// CONFIGURACIÓN DE LA GRÁFICA
// =============================================

const PUNTOS_CURVA = 30;

function crearGrafico(ctx) {
    return new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Voltaje generado (V)',
                data: [],
                backgroundColor: '#38bdf8',
                borderColor: '#38bdf8',
                borderWidth: 2,
                pointRadius: 2,
                pointBackgroundColor: '#38bdf8',
                showLine: true,
                tension: 0.3,
                fill: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 300 },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Viento: ${context.parsed.x.toFixed(1)} m/s → ${context.parsed.y.toFixed(2)} V`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 16,
                    grid: { color: 'rgba(255,255,255,0.04)' },
                    ticks: {
                        color: '#94aecb',
                        stepSize: 2,
                        font: { size: 9 }
                    },
                    title: {
                        display: true,
                        text: 'Velocidad del viento (m/s)',
                        color: '#94aecb',
                        font: { size: 9 }
                    }
                },
                y: {
                    min: 0,
                    grid: { color: 'rgba(255,255,255,0.04)' },
                    ticks: {
                        color: '#94aecb',
                        font: { size: 9 }
                    },
                    title: {
                        display: true,
                        text: 'Voltaje (V)',
                        color: '#94aecb',
                        font: { size: 9 }
                    }
                }
            }
        }
    });
}