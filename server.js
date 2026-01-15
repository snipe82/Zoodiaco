const express = require('express');
const path = require('path');
const app = express();
const PORT = 5555;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta API para calcular el signo del zodíaco
app.get('/api/signo', (req, res) => {
    const { dia, mes } = req.query;

    if (!dia || !mes) {
        return res.status(400).json({ error: 'Se requieren día y mes' });
    }

    const diaNum = parseInt(dia);
    const mesNum = parseInt(mes);

    const signo = calcularSigno(diaNum, mesNum);

    res.json({
        signo: signo.nombre,
        simbolo: signo.simbolo,
        elemento: signo.elemento,
        descripcion: signo.descripcion
    });
});

function calcularSigno(dia, mes) {
    const signos = [
        { nombre: 'Capricornio', simbolo: '♑', elemento: 'Tierra', inicio: [22, 12], fin: [19, 1], descripcion: 'Práctico, ambicioso y disciplinado' },
        { nombre: 'Acuario', simbolo: '♒', elemento: 'Aire', inicio: [20, 1], fin: [18, 2], descripcion: 'Innovador, independiente y humanitario' },
        { nombre: 'Piscis', simbolo: '♓', elemento: 'Agua', inicio: [19, 2], fin: [20, 3], descripcion: 'Intuitivo, compasivo y artístico' },
        { nombre: 'Aries', simbolo: '♈', elemento: 'Fuego', inicio: [21, 3], fin: [20, 4], descripcion: 'Enérgico, valiente y competitivo' },
        { nombre: 'Tauro', simbolo: '♉', elemento: 'Tierra', inicio: [21, 4], fin: [21, 5], descripcion: 'Confiable, paciente y decidido' },
        { nombre: 'Géminis', simbolo: '♊', elemento: 'Aire', inicio: [21, 5], fin: [21, 6], descripcion: 'Adaptable, comunicativo y versátil' },
        { nombre: 'Cáncer', simbolo: '♋', elemento: 'Agua', inicio: [22, 6], fin: [22, 7], descripcion: 'Emocional, intuitivo y protector' },
        { nombre: 'Leo', simbolo: '♌', elemento: 'Fuego', inicio: [23, 7], fin: [22, 8], descripcion: 'Creativo, apasionado y generoso' },
        { nombre: 'Virgo', simbolo: '♍', elemento: 'Tierra', inicio: [23, 8], fin: [22, 9], descripcion: 'Analítico, práctico y trabajador' },
        { nombre: 'Libra', simbolo: '♎', elemento: 'Aire', inicio: [23, 9], fin: [22, 10], descripcion: 'Diplomático, justo y social' },
        { nombre: 'Escorpio', simbolo: '♏', elemento: 'Agua', inicio: [23, 10], fin: [21, 11], descripcion: 'Apasionado, determinado y misterioso' },
        { nombre: 'Sagitario', simbolo: '♐', elemento: 'Fuego', inicio: [22, 11], fin: [21, 12], descripcion: 'Optimista, aventurero y filosófico' }
    ];

    for (let signo of signos) {
        const [diaInicio, mesInicio] = signo.inicio;
        const [diaFin, mesFin] = signo.fin;

        if ((mes === mesInicio && dia >= diaInicio) || (mes === mesFin && dia <= diaFin)) {
            return signo;
        }

        // Caso especial para Capricornio (diciembre-enero)
        if (signo.nombre === 'Capricornio' && ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19))) {
            return signo;
        }
    }

    return { nombre: 'Desconocido', simbolo: '❓', elemento: 'Desconocido', descripcion: 'Fecha inválida' };
}

app.listen(PORT, () => {
    console.log(`🚀 Servidor Zodiaco corriendo en http://localhost:${PORT}`);
});