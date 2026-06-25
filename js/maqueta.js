// =============================================
// MAQUETA + ARDUINO FÍSICO - RESPONSIVO
// =============================================

let anguloAspas = 0;

// =============================================
// DIBUJAR MAQUETA
// =============================================
function dibujarMaqueta(velocidad, angulo, voltaje, corriente, umbral) {
    const canvas = document.getElementById('maquetaCanvas');
    const ctx = canvas.getContext('2d');

    const rect = canvas.parentElement.getBoundingClientRect();
    const ancho = Math.min(rect.width - 4, 800);
    const alto = ancho * 0.625;
    canvas.width = ancho;
    canvas.height = alto;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ----- CIELO -----
    const gradCielo = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.7);
    gradCielo.addColorStop(0, '#0a1628');
    gradCielo.addColorStop(0.4, '#0d2847');
    gradCielo.addColorStop(0.7, '#1a3a6a');
    gradCielo.addColorStop(0.9, '#2a5a7a');
    gradCielo.addColorStop(1, '#3a7a8a');
    ctx.fillStyle = gradCielo;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const gradSuelo = ctx.createLinearGradient(0, canvas.height * 0.7, 0, canvas.height);
    gradSuelo.addColorStop(0, '#1a4a2a');
    gradSuelo.addColorStop(0.4, '#2a5a3a');
    gradSuelo.addColorStop(0.8, '#1a3a2a');
    gradSuelo.addColorStop(1, '#0d2a1a');
    ctx.fillStyle = gradSuelo;
    ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);

    ctx.fillStyle = 'rgba(255,255,255,0.015)';
    ctx.fillRect(0, canvas.height * 0.7 - 1.5, canvas.width, 3);

    // ----- ARBOLES -----
    function arbol(x, y, e) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(e * 0.6, e * 0.6);
        ctx.fillStyle = '#2a1a0a';
        ctx.fillRect(-2.5, 0, 5, 18);
        ctx.fillStyle = '#0d3a1a';
        ctx.beginPath();
        ctx.arc(0, -6, 14, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#1a4a2a';
        ctx.beginPath();
        ctx.arc(-8, -8, 11, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(8, -8, 11, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
    }

    const arboles = [
        { x: 0.04, y: 0.78, e: 1.0 }, { x: 0.10, y: 0.82, e: 0.7 },
        { x: 0.88, y: 0.76, e: 0.9 }, { x: 0.93, y: 0.83, e: 0.6 },
        { x: 0.78, y: 0.85, e: 0.8 }, { x: 0.96, y: 0.80, e: 0.7 },
    ];
    arboles.forEach(a => arbol(a.x * canvas.width, a.y * canvas.height, a.e));

    // ----- AEROGENERADOR -----
    const baseX = canvas.width * 0.30;
    const baseY = canvas.height * 0.78;
    const torreW = canvas.width * 0.014;
    const torreH = canvas.height * 0.42;

    const gradTorre = ctx.createLinearGradient(baseX - torreW / 2, 0, baseX + torreW / 2, 0);
    gradTorre.addColorStop(0, '#4a6a7a');
    gradTorre.addColorStop(0.3, '#8aaaaa');
    gradTorre.addColorStop(0.5, '#9ababa');
    gradTorre.addColorStop(0.7, '#8aaaaa');
    gradTorre.addColorStop(1, '#4a6a7a');
    ctx.fillStyle = gradTorre;
    ctx.fillRect(baseX - torreW / 2, baseY - torreH, torreW, torreH);

    ctx.fillStyle = '#3a5a5a';
    ctx.beginPath();
    ctx.roundRect(baseX - 22, baseY - 4, 44, 8, 4);
    ctx.fill();

    const genX = baseX;
    const genY = baseY - torreH - 4;
    const genR = canvas.width * 0.030;

    ctx.shadowBlur = 18;
    ctx.shadowColor = 'rgba(251, 191, 36, 0.15)';
    ctx.shadowOffsetY = 2;

    const gradGen = ctx.createRadialGradient(genX - 6, genY - 6, 4, genX, genY, genR);
    gradGen.addColorStop(0, '#fde68a');
    gradGen.addColorStop(0.4, '#fbbf24');
    gradGen.addColorStop(0.8, '#d97706');
    gradGen.addColorStop(1, '#b45309');
    ctx.beginPath();
    ctx.arc(genX, genY, genR, 0, 2 * Math.PI);
    ctx.fillStyle = gradGen;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.shadowBlur = 0;

    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4 + performance.now() * 0.001;
        const r1 = genR * 0.5;
        const r2 = genR * 0.8;
        ctx.beginPath();
        ctx.moveTo(genX + Math.cos(a) * r1, genY + Math.sin(a) * r1);
        ctx.lineTo(genX + Math.cos(a) * r2, genY + Math.sin(a) * r2);
        ctx.strokeStyle = `rgba(255,255,255,${0.07 + 0.07 * Math.sin(performance.now() * 0.002 + i)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    if (voltaje > 0.1) {
        ctx.shadowBlur = 30;
        ctx.shadowColor = `rgba(251, 191, 36, ${0.12 + 0.12 * Math.sin(performance.now() * 0.003)})`;
        ctx.beginPath();
        ctx.arc(genX + genR * 0.7, genY - genR * 0.6, genR * 0.15, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(251, 191, 36, ${0.2 + 0.2 * Math.sin(performance.now() * 0.003)})`;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    // ----- ASPAS -----
    ctx.shadowBlur = 0;
    const aspasLargo = canvas.width * 0.07;
    anguloAspas += velocidad * 0.018;

    for (let i = 0; i < 3; i++) {
        const a = anguloAspas + i * 2 * Math.PI / 3;
        ctx.save();
        ctx.translate(genX, genY);
        ctx.rotate(a);

        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(0,0,0,0.10)';
        const gradAspa = ctx.createLinearGradient(0, -3, aspasLargo, 0);
        gradAspa.addColorStop(0, '#94a3b8');
        gradAspa.addColorStop(0.3, '#cbd5e1');
        gradAspa.addColorStop(0.6, '#e2e8f0');
        gradAspa.addColorStop(0.9, '#f1f5f9');
        gradAspa.addColorStop(1, '#94a3b8');
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.moveTo(0, -2.5);
        ctx.quadraticCurveTo(aspasLargo * 0.5, -6, aspasLargo * 0.7, -2);
        ctx.quadraticCurveTo(aspasLargo * 0.9, 0, aspasLargo, 0);
        ctx.quadraticCurveTo(aspasLargo * 0.9, 0, aspasLargo * 0.7, 2);
        ctx.quadraticCurveTo(aspasLargo * 0.5, 6, 0, 2.5);
        ctx.closePath();
        ctx.fillStyle = gradAspa;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(1.5, -1);
        ctx.quadraticCurveTo(aspasLargo * 0.3, -3, aspasLargo * 0.5, -1);
        ctx.strokeStyle = 'rgba(255,255,255,0.10)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
    }

    // ----- POSTES Y CABLES -----
    function poste(x, y, h) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#3a2a1a';
        ctx.fillRect(x - 1.5, y - h, 3, h);
        ctx.fillRect(x - 10, y - h + 3, 20, 2);
        ctx.fillStyle = '#6a7a7a';
        for (let i = -6; i <= 6; i += 12) {
            ctx.beginPath();
            ctx.arc(x + i, y - h + 2, 2, 0, 2 * Math.PI);
            ctx.fill();
        }
    }

    const postes = [
        { x: 0.40, y: 0.78, h: 38 },
        { x: 0.50, y: 0.78, h: 34 },
        { x: 0.60, y: 0.78, h: 30 },
        { x: 0.70, y: 0.78, h: 26 },
    ];
    postes.forEach(p => poste(p.x * canvas.width, p.y * canvas.height, p.h * canvas.height / 550));

    if (voltaje > 0.1) {
        ctx.shadowBlur = 3;
        ctx.shadowColor = 'rgba(251, 191, 36, 0.06)';
        const intensidad = Math.min(1, voltaje / 5);
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.2 + 0.5 * intensidad})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(baseX + 15, baseY - torreH + 6);
        ctx.quadraticCurveTo((baseX + postes[0].x * canvas.width) / 2, baseY - torreH - 14, postes[0].x * canvas.width - 10, postes[0].y * canvas.height - 38 * canvas.height / 550 + 3);
        ctx.stroke();
        for (let i = 0; i < postes.length - 1; i++) {
            const p1 = postes[i];
            const p2 = postes[i + 1];
            ctx.beginPath();
            ctx.moveTo(p1.x * canvas.width + 10, p1.y * canvas.height - p1.h * canvas.height / 550 + 3);
            ctx.quadraticCurveTo((p1.x + p2.x) / 2 * canvas.width, p1.y * canvas.height - p1.h * canvas.height / 550 - 10, p2.x * canvas.width - 10, p2.y * canvas.height - p2.h * canvas.height / 550 + 3);
            ctx.stroke();
        }
        ctx.shadowBlur = 0;
    }

    // ----- CASAS -----
    const casas = [
        { x: 0.65, y: 0.80, w: 32, h: 24 },
        { x: 0.77, y: 0.78, w: 28, h: 22 },
        { x: 0.68, y: 0.88, w: 30, h: 20 },
        { x: 0.82, y: 0.86, w: 25, h: 18 },
    ];
    let iluminadas = 0;

    casas.forEach((casa, idx) => {
        const cx = casa.x * canvas.width;
        const cy = casa.y * canvas.height;
        const w = casa.w * canvas.width / 800;
        const h = casa.h * canvas.height / 550;
        const umbralCasa = umbral * (idx + 1) / casas.length;
        const encendida = voltaje > umbralCasa;
        if (encendida) iluminadas++;

        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(0,0,0,0.12)';
        ctx.shadowOffsetY = 2;

        const gradCasa = ctx.createLinearGradient(cx, cy, cx, cy + h);
        if (encendida) {
            gradCasa.addColorStop(0, '#fde68a');
            gradCasa.addColorStop(0.3, '#fbbf24');
            gradCasa.addColorStop(0.7, '#d97706');
            gradCasa.addColorStop(1, '#b45309');
        } else {
            gradCasa.addColorStop(0, '#4a4a5a');
            gradCasa.addColorStop(0.5, '#3a3a4a');
            gradCasa.addColorStop(1, '#2a2a3a');
        }
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.fillStyle = gradCasa;
        ctx.fillRect(cx - w / 2, cy - h, w, h);

        ctx.beginPath();
        ctx.moveTo(cx - w / 2 - 3, cy - h);
        ctx.lineTo(cx, cy - h - h * 0.42);
        ctx.lineTo(cx + w / 2 + 3, cy - h);
        ctx.closePath();
        ctx.fillStyle = encendida ? '#f87171' : '#4a3a2a';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.03)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.fillStyle = encendida ? '#78350f' : '#2a2a2a';
        ctx.fillRect(cx - 3, cy - 6, 6, 6);

        if (encendida) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = `rgba(251, 191, 36, ${0.12 + 0.12 * Math.sin(performance.now() * 0.002 + idx)})`;
            ctx.fillStyle = '#fde68a';
            ctx.fillRect(cx - w / 2 + 4, cy - h + 4, 6, 6);
            ctx.fillRect(cx + w / 2 - 10, cy - h + 4, 6, 6);
            ctx.shadowBlur = 0;
        } else {
            ctx.fillStyle = '#2a3a4a';
            ctx.fillRect(cx - w / 2 + 4, cy - h + 4, 6, 6);
            ctx.fillRect(cx + w / 2 - 10, cy - h + 4, 6, 6);
        }

        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.font = '5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(encendida ? '💡' : '🌑', cx, cy + 3);
        if (encendida) {
            ctx.fillStyle = 'rgba(255,255,255,0.10)';
            ctx.font = '4px sans-serif';
            ctx.fillText(`${(voltaje / casas.length * (idx + 1)).toFixed(1)}V`, cx, cy + 12);
        }
    });

    document.getElementById('estadoCasasTexto').textContent = `${iluminadas} / ${casas.length}`;

    // ----- VIENTO -----
    const nFlechas = Math.max(3, Math.floor(velocidad * 2));
    for (let i = 0; i < nFlechas; i++) {
        const offset = performance.now() * 0.02 * (1 + velocidad * 0.08);
        const x = ((i / nFlechas) * canvas.width * 1.2 + offset) % (canvas.width * 1.4) - canvas.width * 0.2;
        const y = 28 + Math.sin(i * 1.7 + performance.now() * 0.001) * 14 + Math.sin(i * 3.1 + performance.now() * 0.002) * 6;
        const alpha = Math.min(0.4, 0.10 + velocidad * 0.025);
        const size = 8 + velocidad * 0.9;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#38bdf8';
        ctx.font = `${size}px sans-serif`;
        ctx.fillText('➜', x, y);
        ctx.globalAlpha = alpha * 0.3;
        ctx.font = `${size * 0.6}px sans-serif`;
        ctx.fillText('➜', x - 16 - velocidad * 1.2, y + 5);
        ctx.globalAlpha = 1;
    }

    // ----- INFO -----
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.font = `bold ${canvas.width * 0.014}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`🌬️ ${velocidad.toFixed(1)} m/s`, 8, 20);

    const barX = 8, barY = 26, barW = Math.min(90, canvas.width * 0.14), barH = 3.5;
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 2);
    ctx.fill();
    ctx.fillStyle = `rgba(56, 189, 248, ${0.2 + 0.4 * (velocidad / 15)})`;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW * Math.min(1, velocidad / 15), barH, 2);
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.font = `bold ${canvas.width * 0.014}px sans-serif`;
    ctx.fillText(`⚡ ${voltaje.toFixed(2)} V`, canvas.width - 8, 20);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.font = `${canvas.width * 0.011}px sans-serif`;
    ctx.fillText('🏘️ CIUDAD ENERGÉTICA', canvas.width / 2, canvas.height - 5);
}

// =============================================
// DIBUJAR ARDUINO FÍSICO
// =============================================
function dibujarArduino(voltaje, corriente, potencia, rpm) {
    const canvas = document.getElementById('arduinoCanvas');
    const ctx = canvas.getContext('2d');

    const rect = canvas.parentElement.getBoundingClientRect();
    const ancho = Math.min(rect.width - 4, 500);
    const alto = ancho;
    canvas.width = ancho;
    canvas.height = alto;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ----- FONDO -----
    const gradFondo = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 50, canvas.width / 2, canvas.height / 2, canvas.width * 0.8);
    gradFondo.addColorStop(0, '#0f2035');
    gradFondo.addColorStop(0.5, '#0a1628');
    gradFondo.addColorStop(1, '#050d1a');
    ctx.fillStyle = gradFondo;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // ----- ARDUINO UNO -----
    const ardX = canvas.width * 0.15;
    const ardY = canvas.height * 0.25;
    const ardW = canvas.width * 0.40;
    const ardH = canvas.height * 0.55;

    ctx.shadowBlur = 30;
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowOffsetY = 6;

    const gradArd = ctx.createLinearGradient(ardX, ardY, ardX, ardY + ardH);
    gradArd.addColorStop(0, '#2d7d6f');
    gradArd.addColorStop(0.3, '#1e6a5e');
    gradArd.addColorStop(0.7, '#1a5a4f');
    gradArd.addColorStop(1, '#0d3d35');
    ctx.fillStyle = gradArd;
    ctx.beginPath();
    ctx.roundRect(ardX, ardY, ardW, ardH, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(ardX + 10, ardY + 4, ardW - 20, 6);

    // ----- CHIP -----
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#1a1a2a';
    ctx.beginPath();
    ctx.roundRect(ardX + ardW * 0.15, ardY + ardH * 0.20, ardW * 0.70, ardH * 0.35, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.font = `${ardW * 0.07}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('ATMEGA328P', ardX + ardW / 2, ardY + ardH * 0.36);

    // ----- USB -----
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(ardX + ardW - 50, ardY + 5, 40, 16);
    ctx.fillStyle = '#3a3a4a';
    ctx.fillRect(ardX + ardW - 45, ardY + 8, 30, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.font = '6px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('USB', ardX + ardW - 30, ardY + 13);

    // ----- LEDS -----
    const leds = [
        { x: ardX + 15, label: 'PWR', color: '#34d399' },
        { x: ardX + 35, label: 'TX', color: '#fbbf24' },
        { x: ardX + 55, label: 'RX', color: '#fbbf24' },
    ];
    leds.forEach((led, idx) => {
        const on = idx === 0 ? true : (voltaje > 0.1 && Math.sin(performance.now() * 0.005 + idx * 2) > 0);
        ctx.shadowBlur = 15;
        ctx.shadowColor = on ? led.color : 'transparent';
        ctx.beginPath();
        ctx.arc(led.x, ardY + 10, 4, 0, 2 * Math.PI);
        ctx.fillStyle = on ? led.color : '#2a2a3a';
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.font = '5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(led.label, led.x, ardY + 22);
    });

    // ----- PINES DIGITALES -----
    const pinStartX = ardX + 8;
    const pinStartY = ardY + ardH * 0.60;
    const pinW = 4;
    const pinH = 14;
    const pinGap = 4;

    for (let i = 0; i < 14; i++) {
        const px = pinStartX + i * (pinW + pinGap);
        const color = i < 8 ? '#fbbf24' : '#38bdf8';
        ctx.shadowBlur = 0;
        ctx.fillStyle = i % 2 === 0 ? '#3a3a4a' : '#2a2a3a';
        ctx.fillRect(px, pinStartY, pinW, pinH);
        ctx.fillStyle = color;
        ctx.fillRect(px + 1, pinStartY + 2, pinW - 2, pinH - 4);
        if (i < 10) {
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.font = '4px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(i, px + pinW / 2, pinStartY + pinH + 8);
        }
    }

    // ----- PINES ANALÓGICOS -----
    const anaStartX = ardX + 8;
    const anaStartY = ardY + ardH * 0.78;
    const anaW = 4;
    const anaH = 12;

    for (let i = 0; i < 6; i++) {
        const px = anaStartX + i * (anaW + 4);
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(px, anaStartY, anaW, anaH);
        ctx.fillStyle = '#a78bfa';
        ctx.fillRect(px + 1, anaStartY + 2, anaW - 2, anaH - 4);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.font = '4px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`A${i}`, px + anaW / 2, anaStartY + anaH + 8);
    }

    // ----- ETIQUETA -----
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.font = `bold ${ardW * 0.06}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText('ARDUINO UNO', ardX + 10, ardY + 16);

    // =============================================
    // PROTOBOARD
    // =============================================
    const pbX = ardX + ardW + 30;
    const pbY = ardY + 10;
    const pbW = canvas.width * 0.35;
    const pbH = ardH - 20;

    ctx.shadowBlur = 20;
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowOffsetY = 4;

    const gradPB = ctx.createLinearGradient(pbX, pbY, pbX, pbY + pbH);
    gradPB.addColorStop(0, '#1a1a2a');
    gradPB.addColorStop(0.5, '#22223a');
    gradPB.addColorStop(1, '#1a1a2a');
    ctx.fillStyle = gradPB;
    ctx.beginPath();
    ctx.roundRect(pbX, pbY, pbW, pbH, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.shadowBlur = 0;
    for (let row = 0; row < 10; row++) {
        const ry = pbY + 18 + row * (pbH - 36) / 9;
        for (let col = 0; col < 10; col++) {
            const rx = pbX + 12 + col * (pbW - 24) / 9;
            ctx.fillStyle = col % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)';
            ctx.fillRect(rx - 2, ry - 2, 4, 4);
        }
    }

    // ----- SENSOR VOLTAJE -----
    const vx = pbX + 20;
    const vy = pbY + 30;
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(52, 211, 153, 0.08)';
    ctx.fillStyle = '#0d3d35';
    ctx.beginPath();
    ctx.roundRect(vx, vy, 30, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#34d399';
    ctx.font = '6px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('V', vx + 15, vy + 12);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.font = '4px sans-serif';
    ctx.fillText('SENSOR', vx + 15, vy + 25);

    // ----- SENSOR CORRIENTE -----
    const ax = pbX + 70;
    const ay = pbY + 30;
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(251, 146, 60, 0.08)';
    ctx.fillStyle = '#0d2847';
    ctx.beginPath();
    ctx.roundRect(ax, ay, 30, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fb923c';
    ctx.font = '6px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('A', ax + 15, ay + 12);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.font = '4px sans-serif';
    ctx.fillText('ACS712', ax + 15, ay + 25);

    // ----- RESISTENCIAS -----
    const rx = pbX + 20;
    const ry = pbY + 70;
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a1a0a';
    for (let i = 0; i < 2; i++) {
        ctx.fillRect(rx + i * 20, ry, 6, 12);
        ctx.fillStyle = '#4a3a2a';
        ctx.fillRect(rx + i * 20 + 1, ry + 2, 4, 8);
        const colors = ['#fbbf24', '#34d399'];
        ctx.fillStyle = colors[i];
        ctx.fillRect(rx + i * 20 + 1, ry + 3, 2, 2);
        ctx.fillRect(rx + i * 20 + 1, ry + 7, 2, 2);
        ctx.fillStyle = '#2a1a0a';
    }

    // ----- CABLES -----
    const cableColors = ['#ef4444', '#3b82f6', '#fbbf24', '#22c55e', '#a78bfa'];
    const cablePaths = [
        { x1: ardX + ardW - 5, y1: ardY + ardH * 0.60 + 10, x2: pbX + 10, y2: pbY + 40 },
        { x1: ardX + ardW - 5, y1: ardY + ardH * 0.60 + 20, x2: pbX + 10, y2: pbY + 50 },
        { x1: ardX + ardW - 5, y1: ardY + ardH * 0.60 + 30, x2: pbX + 60, y2: pbY + 40 },
        { x1: ardX + ardW - 5, y1: ardY + ardH * 0.60 + 40, x2: pbX + 60, y2: pbY + 50 },
        { x1: ardX + ardW - 5, y1: ardY + ardH * 0.60 + 50, x2: pbX + 110, y2: pbY + 40 },
    ];

    cablePaths.forEach((path, idx) => {
        const alpha = voltaje > 0.1 ? 0.6 + 0.4 * Math.sin(performance.now() * 0.002 + idx) : 0.15;
        ctx.shadowBlur = alpha > 0.3 ? 8 : 0;
        ctx.shadowColor = cableColors[idx % cableColors.length];
        ctx.beginPath();
        ctx.moveTo(path.x1, path.y1);
        ctx.quadraticCurveTo((path.x1 + path.x2) / 2, (path.y1 + path.y2) / 2 - 15, path.x2, path.y2);
        ctx.strokeStyle = cableColors[idx % cableColors.length];
        ctx.globalAlpha = Math.min(0.8, alpha);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    });

    // ----- LCD -----
    const lcdX = pbX + 15;
    const lcdY = pbY + pbH - 55;
    const lcdW = pbW - 30;
    const lcdH = 35;

    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(167, 139, 250, 0.05)';
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = '#0a0a1a';
    ctx.beginPath();
    ctx.roundRect(lcdX, lcdY, lcdW, lcdH, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.08)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.shadowBlur = 0;
    const gradLCD = ctx.createLinearGradient(lcdX + 5, lcdY + 5, lcdX + 5, lcdY + lcdH - 5);
    gradLCD.addColorStop(0, '#0a3a2a');
    gradLCD.addColorStop(0.5, '#0d4a3a');
    gradLCD.addColorStop(1, '#0a3a2a');
    ctx.fillStyle = gradLCD;
    ctx.beginPath();
    ctx.roundRect(lcdX + 5, lcdY + 5, lcdW - 10, lcdH - 10, 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#7dd3fc';
    ctx.font = `${lcdW * 0.08}px monospace`;
    ctx.textAlign = 'left';

    const vStr = voltaje.toFixed(2);
    const iStr = corriente.toFixed(3);
    const pStr = potencia.toFixed(2);
    const rStr = rpm.toString();

    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(`V:${vStr}V  I:${iStr}A`, lcdX + 10, lcdY + 16);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`P:${pStr}W  RPM:${rStr}`, lcdX + 10, lcdY + 30);

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.font = '5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LCD 16x2', lcdX + lcdW / 2, lcdY + lcdH + 12);

    // ----- TÍTULOS -----
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.font = '6px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PROTOBOARD', pbX + pbW / 2, pbY - 6);

    // ----- INDICADOR ACTIVIDAD -----
    const active = voltaje > 0.1;
    ctx.shadowBlur = 20;
    ctx.shadowColor = active ? 'rgba(52, 211, 153, 0.15)' : 'transparent';
    ctx.beginPath();
    ctx.arc(canvas.width - 20, 20, 6, 0, 2 * Math.PI);
    ctx.fillStyle = active ? '#34d399' : '#4a4a5a';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.font = '5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(active ? 'ACTIVO' : 'INACTIVO', canvas.width - 20, 34);

    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.font = `${canvas.width * 0.012}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('🔌 ARDUINO UNO · PROTOBOARD · SENSORES', canvas.width / 2, canvas.height - 8);
}

// =============================================
// ANIMACIÓN
// =============================================
function iniciarAnimacionMaqueta() {
    function animar() {
        const velocidad = parseFloat(document.getElementById('velocidadSlider').value);
        const angulo = parseInt(document.querySelector('.angle-btn.active')?.dataset.angle || 15);
        const voltaje = parseFloat(document.getElementById('voltajeDisplay').textContent) || 0;
        const corriente = parseFloat(document.getElementById('corrienteDisplay').textContent) || 0;
        const potencia = parseFloat(document.getElementById('potenciaDisplay').textContent) || 0;
        const rpm = parseInt(document.getElementById('rpmDisplay').textContent) || 0;
        const umbral = parseFloat(document.getElementById('umbralSlider').value) || 0.5;

        dibujarMaqueta(velocidad, angulo, voltaje, corriente, umbral);
        dibujarArduino(voltaje, corriente, potencia, rpm);

        document.getElementById('estadoVientoTexto').textContent = velocidad.toFixed(1) + ' m/s';
        document.getElementById('estadoGeneracionTexto').textContent = `⚡ ${voltaje.toFixed(2)} V`;
        document.getElementById('estadoArduinoTexto').textContent = voltaje > 0.1 ? '📡 Activo' : '⏳ Esperando';
        document.getElementById('estadoLCDTexto').textContent = voltaje > 0.1 ? 'Mostrando datos' : 'Sin señal';

        requestAnimationFrame(animar);
    }
    animar();
}

// =============================================
// POLYFILL roundRect
// =============================================
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
        if (r > w / 2) r = w / 2;
        if (r > h / 2) r = h / 2;
        this.moveTo(x + r, y);
        this.lineTo(x + w - r, y);
        this.quadraticCurveTo(x + w, y, x + w, y + r);
        this.lineTo(x + w, y + h - r);
        this.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        this.lineTo(x + r, y + h);
        this.quadraticCurveTo(x, y + h, x, y + h - r);
        this.lineTo(x, y + r);
        this.quadraticCurveTo(x, y, x + r, y);
        return this;
    };
}