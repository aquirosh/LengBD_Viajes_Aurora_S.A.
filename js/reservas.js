// ========================================
// DATOS DE PAQUETES DE EJEMPLO
// ========================================
const paquetes = [
    { id: 1, nombre: 'París, Francia', pais: 'Francia', ciudad: 'París', precio: 2500, duracion: '7 días / 6 noches' },
    { id: 2, nombre: 'Tokyo, Japón', pais: 'Japón', ciudad: 'Tokyo', precio: 3200, duracion: '10 días / 9 noches' },
    { id: 3, nombre: 'Cancún, México', pais: 'México', ciudad: 'Cancún', precio: 1800, duracion: '5 días / 4 noches' },
    { id: 4, nombre: 'Roma, Italia', pais: 'Italia', ciudad: 'Roma', precio: 2200, duracion: '6 días / 5 noches' },
    { id: 5, nombre: 'Nueva York, USA', pais: 'Estados Unidos', ciudad: 'Nueva York', precio: 2800, duracion: '5 días / 4 noches' },
    { id: 6, nombre: 'Barcelona, España', pais: 'España', ciudad: 'Barcelona', precio: 2100, duracion: '6 días / 5 noches' }
];

let pasoActual = 1;
let datosReserva = {
    paquete: null,
    numPersonas: 1,
    fechaSalida: '',
    cliente: {
        nombre: '',
        apellidos: '',
        email: '',
        telefono: '',
        observaciones: ''
    },
    numeroReserva: '',
    precioTotal: 0
};

// ========================================
// FUNCIONES AUXILIARES
// ========================================
function mostrarNotificacion(mensaje, tipo = 'info') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.textContent = mensaje;

    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${tipo === 'success' ? '#28a745' : tipo === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

function mostrarLoader() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        ">
            <div style="
                border: 5px solid #f3f3f3;
                border-top: 5px solid #FF6B35;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                animation: spin 1s linear infinite;
            "></div>
        </div>
    `;
    document.body.appendChild(loader);
}

function ocultarLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    cargarPaquetesEnSelect();
    verificarPaquetePreseleccionado();
    configurarEventos();
    establecerFechaMinima();
    calcularPrecioTotal();
});

// ========================================
// CARGAR PAQUETES EN SELECT
// ========================================
function cargarPaquetesEnSelect() {
    const select = document.getElementById('selectPaquete');
    if (!select) return;

    paquetes.forEach(paquete => {
        const option = document.createElement('option');
        option.value = paquete.id;
        option.textContent = `${paquete.nombre} - Desde $${paquete.precio.toLocaleString()}`;
        select.appendChild(option);
    });
}

// ========================================
// VERIFICAR PAQUETE PRESELECCIONADO
// ========================================
function verificarPaquetePreseleccionado() {
    const paqueteGuardado = sessionStorage.getItem('paqueteSeleccionado');
    
    if (paqueteGuardado) {
        const paquete = JSON.parse(paqueteGuardado);
        mostrarPaqueteSeleccionado(paquete);
        datosReserva.paquete = paquete;
        calcularPrecioTotal();
    }
}

function mostrarPaqueteSeleccionado(paquete) {
    const container = document.getElementById('paqueteSeleccionadoInfo');
    const selectManual = document.getElementById('seleccionarPaqueteManual');
    
    if (!container) return;

    container.innerHTML = `
        <h4>${paquete.nombre}</h4>
        <div class="paquete-seleccionado-info">
            <div><strong>Destino:</strong> ${paquete.ciudad}, ${paquete.pais}</div>
            <div><strong>Duración:</strong> ${paquete.duracion}</div>
            <div><strong>Precio:</strong> $${paquete.precio.toLocaleString()} por persona</div>
        </div>
        <button type="button" class="btn btn-secondary" onclick="cambiarPaquete()" style="margin-top: 1rem;">
            Cambiar Paquete
        </button>
    `;

    container.style.display = 'block';
    selectManual.style.display = 'none';
}

function cambiarPaquete() {
    const container = document.getElementById('paqueteSeleccionadoInfo');
    const selectManual = document.getElementById('seleccionarPaqueteManual');
    
    container.style.display = 'none';
    selectManual.style.display = 'block';
    
    sessionStorage.removeItem('paqueteSeleccionado');
    datosReserva.paquete = null;
    calcularPrecioTotal();
}

// ========================================
// CONFIGURAR EVENTOS
// ========================================
function configurarEventos() {
    const selectPaquete = document.getElementById('selectPaquete');
    if (selectPaquete) {
        selectPaquete.addEventListener('change', function() {
            const paqueteId = parseInt(this.value);
            if (paqueteId) {
                const paquete = paquetes.find(p => p.id === paqueteId);
                if (paquete) {
                    datosReserva.paquete = paquete;
                    mostrarPreviewPaquete(paquete);
                    calcularPrecioTotal();
                }
            }
        });
    }

    const numPersonas = document.getElementById('numPersonas');
    if (numPersonas) {
        numPersonas.addEventListener('change', function() {
            datosReserva.numPersonas = parseInt(this.value) || 1;
            calcularPrecioTotal();
        });
    }

    const fechaSalida = document.getElementById('fechaSalida');
    if (fechaSalida) {
        fechaSalida.addEventListener('change', function() {
            datosReserva.fechaSalida = this.value;
        });
    }
}

function mostrarPreviewPaquete(paquete) {
    const preview = document.getElementById('infoPaquetePreview');
    if (!preview) return;

    preview.innerHTML = `
        <h4>${paquete.nombre}</h4>
        <div class="paquete-seleccionado-info">
            <div><strong>Duración:</strong> ${paquete.duracion}</div>
            <div><strong>Precio:</strong> $${paquete.precio.toLocaleString()} por persona</div>
        </div>
    `;
    preview.classList.add('active');
}

// ========================================
// FECHA Y PRECIO
// ========================================
function establecerFechaMinima() {
    const fechaSalida = document.getElementById('fechaSalida');
    if (!fechaSalida) return;

    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    const fechaMin = `${año}-${mes}-${dia}`;
    
    fechaSalida.min = fechaMin;
}

function calcularPrecioTotal() {
    const precioTotalElement = document.getElementById('precioTotal');
    if (!precioTotalElement) return;

    if (datosReserva.paquete) {
        const total = datosReserva.paquete.precio * datosReserva.numPersonas;
        datosReserva.precioTotal = total;
        precioTotalElement.textContent = `$${total.toLocaleString()}`;
    } else {
        precioTotalElement.textContent = '$0';
    }
}

// ========================================
// NAVEGACIÓN ENTRE PASOS
// ========================================
function siguientePaso(numeroPaso) {
    if (!validarPasoActual()) {
        return;
    }

    document.getElementById(`paso${pasoActual}`).classList.remove('active');
    document.querySelector(`.step[data-step="${pasoActual}"]`).classList.remove('active');
    document.querySelector(`.step[data-step="${pasoActual}"]`).classList.add('completed');

    pasoActual = numeroPaso;
    document.getElementById(`paso${numeroPaso}`).classList.add('active');
    document.querySelector(`.step[data-step="${numeroPaso}"]`).classList.add('active');

    if (numeroPaso === 3) {
        guardarDatosCliente();
        mostrarResumen();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function anteriorPaso(numeroPaso) {
    document.getElementById(`paso${pasoActual}`).classList.remove('active');
    document.querySelector(`.step[data-step="${pasoActual}"]`).classList.remove('active');

    pasoActual = numeroPaso;
    document.getElementById(`paso${numeroPaso}`).classList.add('active');
    document.querySelector(`.step[data-step="${numeroPaso}"]`).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================
// VALIDACIONES
// ========================================
function validarPasoActual() {
    if (pasoActual === 1) {
        if (!datosReserva.paquete) {
            mostrarNotificacion('Por favor selecciona un paquete de viaje', 'error');
            return false;
        }

        const numPersonas = parseInt(document.getElementById('numPersonas').value);
        if (!numPersonas || numPersonas < 1 || numPersonas > 10) {
            mostrarNotificacion('El número de personas debe estar entre 1 y 10', 'error');
            return false;
        }

        const fechaSalida = document.getElementById('fechaSalida').value;
        if (!fechaSalida) {
            mostrarNotificacion('Por favor selecciona una fecha de salida', 'error');
            return false;
        }

        return true;
    }

    if (pasoActual === 2) {
        const nombre = document.getElementById('nombre').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const terminos = document.getElementById('aceptarTerminos').checked;

        if (!nombre || nombre.length < 2) {
            mostrarNotificacion('El nombre debe tener al menos 2 caracteres', 'error');
            return false;
        }

        if (!apellidos || apellidos.length < 2) {
            mostrarNotificacion('Los apellidos deben tener al menos 2 caracteres', 'error');
            return false;
        }

        if (!validarEmail(email)) {
            mostrarNotificacion('El correo electrónico no es válido', 'error');
            return false;
        }

        if (!telefono || telefono.length < 8) {
            mostrarNotificacion('El teléfono debe tener al menos 8 dígitos', 'error');
            return false;
        }

        if (!terminos) {
            mostrarNotificacion('Debes aceptar los términos y condiciones', 'error');
            return false;
        }

        return true;
    }

    return true;
}

// ========================================
// RESUMEN Y CONFIRMACIÓN
// ========================================
function guardarDatosCliente() {
    datosReserva.cliente = {
        nombre: document.getElementById('nombre').value.trim(),
        apellidos: document.getElementById('apellidos').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        observaciones: document.getElementById('observaciones').value.trim()
    };
}

function mostrarResumen() {
    const resumenReserva = document.getElementById('resumenReserva');
    const resumenCliente = document.getElementById('resumenCliente');

    resumenReserva.innerHTML = `
        <div class="resumen-item">
            <span class="resumen-label">Paquete:</span>
            <span class="resumen-valor">${datosReserva.paquete.nombre}</span>
        </div>
        <div class="resumen-item">
            <span class="resumen-label">Duración:</span>
            <span class="resumen-valor">${datosReserva.paquete.duracion}</span>
        </div>
        <div class="resumen-item">
            <span class="resumen-label">Número de personas:</span>
            <span class="resumen-valor">${datosReserva.numPersonas}</span>
        </div>
        <div class="resumen-item">
            <span class="resumen-label">Fecha de salida:</span>
            <span class="resumen-valor">${formatearFecha(datosReserva.fechaSalida)}</span>
        </div>
        <div class="resumen-total">
            <div class="resumen-item">
                <span class="resumen-label">TOTAL:</span>
                <span class="resumen-valor">$${datosReserva.precioTotal.toLocaleString()}</span>
            </div>
        </div>
    `;

    resumenCliente.innerHTML = `
        <div class="resumen-item">
            <span class="resumen-label">Nombre completo:</span>
            <span class="resumen-valor">${datosReserva.cliente.nombre} ${datosReserva.cliente.apellidos}</span>
        </div>
        <div class="resumen-item">
            <span class="resumen-label">Email:</span>
            <span class="resumen-valor">${datosReserva.cliente.email}</span>
        </div>
        <div class="resumen-item">
            <span class="resumen-label">Teléfono:</span>
            <span class="resumen-valor">${datosReserva.cliente.telefono}</span>
        </div>
        ${datosReserva.cliente.observaciones ? `
        <div class="resumen-item">
            <span class="resumen-label">Observaciones:</span>
            <span class="resumen-valor">${datosReserva.cliente.observaciones}</span>
        </div>
        ` : ''}
    `;
}

function confirmarReserva() {
    mostrarLoader();

    setTimeout(() => {
        datosReserva.numeroReserva = generarNumeroReserva();
        sessionStorage.setItem('ultimaReserva', JSON.stringify(datosReserva));
        
        ocultarLoader();
        mostrarConfirmacionReserva();
        mostrarNotificacion('¡Reserva confirmada exitosamente!', 'success');
    }, 2000);
}

function generarNumeroReserva() {
    const prefijo = 'VA';
    const fecha = new Date();
    const año = fecha.getFullYear().toString().slice(-2);
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    
    return `${prefijo}${año}${mes}${random}`;
}

function mostrarConfirmacionReserva() {
    const numeroReservaBox = document.getElementById('numeroReservaBox');
    const numeroReserva = document.getElementById('numeroReserva');
    const btnAnterior = document.getElementById('btnAnterior3');
    const btnConfirmar = document.getElementById('btnConfirmar');
    const btnVolver = document.getElementById('btnVolver');

    numeroReserva.textContent = datosReserva.numeroReserva;
    numeroReservaBox.style.display = 'block';

    btnAnterior.style.display = 'none';
    btnConfirmar.style.display = 'none';
    btnVolver.style.display = 'inline-block';
}

function formatearFecha(fecha) {
    const date = new Date(fecha + 'T00:00:00');
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', opciones);
}

console.log('✅ Sistema de reservas inicializado');