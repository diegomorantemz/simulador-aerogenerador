// =============================================
// LÓGICA PRINCIPAL DEL SIMULADOR
// =============================================

const DENSIDAD_AIRE = 1.225;
const RADIO_ASPAS = 0.3;
const AREA_BARRIDO = Math.PI * RADIO_ASPAS * RADIO_ASPAS;

// ----- ELEMENTOS DOM -----
const velocidadSlider = document.getElementById('velocidadSlider');
const velocidadValor = document.getElementById('velocidadValor');
const anguloSelector = document.getElementById('anguloSelector');
const anguloValor = document.getElementById('anguloValor');
const espirasSlider = document.getElementById('espirasSlider');
const espirasValor = document.getElementById('espirasValor');
const imanSlider = document.getElementById('imanSlider');
const imanValor = document.getElementById('imanValor');
const resistenciaSlider = document.getElementById('resistenciaSlider');
const resistenciaValor = document.getElementById('resistenciaValor');
const umbralSlider = document.getElementById('umbralSlider');
const umbralValor = document.getElementById('umbralValor');

const voltajeDisplay = document.getElementById('voltajeDisplay');
const corrienteDisplay = document.getElementById('corrienteDisplay');
const potenciaDisplay = document.getElementById('potenciaDisplay');
const rpmDisplay = document.getElementById('rpmDisplay');

const flujoValor = document.getElementById('flujoValor');
const femValor = document.getElementById('femValor');

const eficienciaFill = document.getElementById('eficienciaFill');
const eficienciaPorcentaje = document.getElementById('eficienciaPorcentaje');
const energiaCinética = document.getElementById('energiaCinética');
const energiaElectrica = document.getElementById('energiaElectrica');

// ----- ESTADO -----
let estado = {
    velocidad: 3.0,
    angulo: 15,
    espiras: 200,
    iman: 0.8,
    resistencia: 10,
    umbral: 0.5,
};

let grafico = null;

// ----- INICIALIZAR -----
document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('voltajeChart').getContext('2d');
    grafico = crearGrafico(ctx);
    actualizarGrafico();
    actualizarSimulacion();
    iniciarAnimacionMaqueta();
});

// ----- EVENTOS -----
velocidadSlider.addEventListener('input', function() {
    estado.velocidad = parseFloat(this.value);
    velocidadValor.textContent = estado.velocidad.toFixed(1) + ' m/s';
    actualizarSimulacion();
});

espirasSlider.addEventListener('input', function() {
    estado.espiras = parseInt(this.value);
    espirasValor.textContent = estado.espiras;
    actualizarSimulacion();
});

imanSlider.addEventListener('input', function() {
    estado.iman = parseFloat(this.value);
    imanValor.textContent = estado.iman.toFixed(1) + ' T';
    actualizarSimulacion();
});

resistenciaSlider.addEventListener('input', function() {
    estado.resistencia = parseInt(this.value);
    resistenciaValor.textContent = estado.resistencia + ' Ω';
    actualizarSimulacion();
});

umbralSlider.addEventListener('input', function() {
    estado.umbral = parseFloat(this.value);
    umbralValor.textContent = estado.umbral.toFixed(1) + ' V';
    actualizarSimulacion();
});

document.querySelectorAll('.angle-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.angle-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        estado.angulo = parseInt(this.dataset.angle);
        anguloValor.textContent = estado.angulo + '°';
        actualizarSimulacion();
    });
});

// ----- SIMULACIÓN -----
function actualizarSimulacion() {
    const { velocidad, angulo, espiras, iman, resistencia } = estado;

    // RPM
    const rpm = velocidad * 60 / (2 * Math.PI * RADIO_ASPAS);
    rpmDisplay.textContent = Math.round(rpm);

    // Flujo magnético
    const anguloRad = angulo * Math.PI / 180;
    const flujo = iman * AREA_BARRIDO * Math.cos(anguloRad);
    flujoValor.textContent = flujo.toFixed(4);

    // FEM (Ley de Faraday)
    const deltaFlujo = flujo * 0.01;
    const fem = espiras * deltaFlujo * velocidad * 2;
    femValor.textContent = fem.toFixed(2);

    // Corriente (Ley de Ohm)
    const corriente = fem / resistencia;
    corrienteDisplay.textContent = corriente.toFixed(3);

    // Potencia
    const potencia = fem * corriente;
    potenciaDisplay.textContent = potencia.toFixed(3);

    // Voltaje
    voltajeDisplay.textContent = fem.toFixed(2);

    // Eficiencia
    const potenciaCinética = 0.5 * DENSIDAD_AIRE * AREA_BARRIDO * Math.pow(velocidad, 3);
    energiaCinética.textContent = potenciaCinética.toFixed(2);
    const eficiencia = potenciaCinética > 0 ? (potencia / potenciaCinética) * 100 : 0;
    const eficienciaClamp = Math.min(eficiencia, 100);
    eficienciaFill.style.width = eficienciaClamp + '%';
    eficienciaPorcentaje.textContent = eficienciaClamp.toFixed(1);
    energiaElectrica.textContent = potencia.toFixed(2);

    // Actualizar gráfica
    actualizarGrafico();
}

// ----- GRÁFICA -----
function actualizarGrafico() {
    if (!grafico) return;

    const puntos = [];
    for (let i = 0; i <= PUNTOS_CURVA; i++) {
        const v = (i / PUNTOS_CURVA) * 15;
        const anguloRad = estado.angulo * Math.PI / 180;
        const flujo = estado.iman * AREA_BARRIDO * Math.cos(anguloRad);
        const deltaFlujo = flujo * 0.01;
        const fem = estado.espiras * deltaFlujo * v * 2;
        puntos.push({ x: v, y: Math.max(0, fem) });
    }

    grafico.data.datasets[0].data = puntos;
    grafico.update();
}