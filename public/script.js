// Variables globales
const form = document.getElementById('zodiacForm');
const diaSelect = document.getElementById('dia');
const mesSelect = document.getElementById('mes');
const resultCard = document.getElementById('result');
const signSymbol = document.getElementById('signSymbol');
const signName = document.getElementById('signName');
const signElement = document.getElementById('signElement');
const signDescription = document.getElementById('signDescription');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    inicializarDias();
    configurarEventListeners();
    mostrarAnimacionInicial();
});

// Función para inicializar los días del mes
function inicializarDias() {
    // Agregar opción por defecto
    diaSelect.innerHTML = '<option value="">Selecciona día</option>';

    // Generar días del 1 al 31
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        diaSelect.appendChild(option);
    }
}

// Configurar event listeners
function configurarEventListeners() {
    form.addEventListener('submit', manejarSubmit);
    mesSelect.addEventListener('change', ajustarDiasPorMes);
}

// Ajustar días según el mes seleccionado (para meses con menos de 31 días)
function ajustarDiasPorMes() {
    const mesSeleccionado = parseInt(mesSelect.value);
    const diaSeleccionado = parseInt(diaSelect.value);

    if (!mesSeleccionado) return;

    let maxDias;

    // Determinar el número máximo de días según el mes
    switch (mesSeleccionado) {
        case 2: // Febrero
            maxDias = 29; // Incluyendo años bisiestos
            break;
        case 4: // Abril
        case 6: // Junio
        case 9: // Septiembre
        case 11: // Noviembre
            maxDias = 30;
            break;
        default:
            maxDias = 31;
    }

    // Regenerar opciones de días
    diaSelect.innerHTML = '<option value="">Selecciona día</option>';
    for (let i = 1; i <= maxDias; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        diaSelect.appendChild(option);
    }

    // Restaurar el día seleccionado si es válido
    if (diaSeleccionado && diaSeleccionado <= maxDias) {
        diaSelect.value = diaSeleccionado;
    }
}

// Manejar el envío del formulario
async function manejarSubmit(e) {
    e.preventDefault();

    const dia = diaSelect.value;
    const mes = mesSelect.value;

    if (!dia || !mes) {
        mostrarError('Por favor selecciona tanto el día como el mes');
        return;
    }

    try {
        // Mostrar loading
        mostrarLoading();

        // Hacer petición a la API
        const response = await fetch(`/api/signo?dia=${dia}&mes=${mes}`);
        const data = await response.json();

        if (response.ok) {
            mostrarResultado(data);
        } else {
            mostrarError(data.error || 'Error al calcular el signo');
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarError('Error de conexión. Inténtalo de nuevo.');
    }
}

// Mostrar estado de carga
function mostrarLoading() {
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.querySelector('.btn-text').textContent;

    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Descubriendo...';
    submitBtn.querySelector('.btn-icon').textContent = '🔮';

    // Restaurar después de un tiempo
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = originalText;
        submitBtn.querySelector('.btn-icon').textContent = '✨';
    }, 2000);
}

// Mostrar resultado del signo
function mostrarResultado(data) {
    signSymbol.textContent = data.simbolo;
    signName.textContent = data.signo;
    signElement.textContent = data.elemento;
    signDescription.textContent = data.descripcion;

    // Ocultar el formulario y mostrar resultado con animación
    resultCard.classList.remove('hidden');

    // Scroll suave al resultado
    setTimeout(() => {
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);

    // Animación de celebración
    celebrarDescubrimiento();
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    // Crear elemento de error si no existe
    let errorElement = document.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        form.appendChild(errorElement);
    }

    errorElement.textContent = mensaje;
    errorElement.style.display = 'block';

    // Ocultar error después de 3 segundos
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 3000);
}

// Animación de celebración
function celebrarDescubrimiento() {
    // Crear confeti animado
    for (let i = 0; i < 50; i++) {
        crearConfeti();
    }

    // Vibración suave del símbolo
    signSymbol.style.animation = 'bounce 0.6s ease-out';
    setTimeout(() => {
        signSymbol.style.animation = '';
    }, 600);
}

// Crear un pedazo de confeti
function crearConfeti() {
    const confeti = document.createElement('div');
    confeti.className = 'confeti';
    confeti.style.left = Math.random() * 100 + 'vw';
    confeti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confeti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;

    document.body.appendChild(confeti);

    // Remover confeti después de la animación
    setTimeout(() => {
        confeti.remove();
    }, 5000);
}

// Mostrar animación inicial
function mostrarAnimacionInicial() {
    // Agregar clases de animación inicial
    document.querySelector('.header').style.animation = 'fadeInUp 1s ease-out';
    document.querySelector('.form-card').style.animation = 'slideInFromLeft 0.8s ease-out 0.2s both';
}

// Agregar estilos para el confeti y mensajes de error
const style = document.createElement('style');
style.textContent = `
    .error-message {
        background: linear-gradient(135deg, #ff6b6b, #ee5a24);
        color: white;
        padding: 15px;
        border-radius: 12px;
        margin-top: 20px;
        text-align: center;
        font-weight: 500;
        display: none;
        animation: shake 0.5s ease-in-out;
    }

    .confeti {
        position: fixed;
        top: -10px;
        width: 10px;
        height: 10px;
        background: #f39c12;
        animation: fall linear infinite;
        z-index: 1000;
    }

    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Función para compartir resultado (opcional)
function compartirResultado() {
    const signo = signName.textContent;
    const mensaje = `¡Mi signo del zodíaco es ${signo}! Descubre el tuyo también 🌟`;

    if (navigator.share) {
        navigator.share({
            title: 'Mi signo del zodíaco',
            text: mensaje,
            url: window.location.href
        });
    } else {
        // Fallback para navegadores que no soportan Web Share API
        navigator.clipboard.writeText(`${mensaje} ${window.location.href}`)
            .then(() => alert('¡Resultado copiado al portapapeles!'))
            .catch(() => alert(mensaje));
    }
}

// Agregar botón de compartir si es posible
if (navigator.share || navigator.clipboard) {
    setTimeout(() => {
        const compartirBtn = document.createElement('button');
        compartirBtn.textContent = 'Compartir Resultado';
        compartirBtn.className = 'compartir-btn';
        compartirBtn.onclick = compartirResultado;

        const styleCompartir = document.createElement('style');
        styleCompartir.textContent = `
            .compartir-btn {
                background: var(--accent-gradient);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 0.9rem;
                font-weight: 600;
                cursor: pointer;
                margin-top: 20px;
                transition: var(--transition);
            }
            .compartir-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(79, 172, 254, 0.4);
            }
        `;
        document.head.appendChild(styleCompartir);

        document.querySelector('.result-decoration').appendChild(compartirBtn);
    }, 1000);
}