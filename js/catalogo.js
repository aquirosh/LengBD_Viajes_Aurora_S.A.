const paquetesTuristicos = [
    {
        id: 1,
        nombre: 'París',
        pais: 'Francia',
        ciudad: 'París',
        precio: 2500,
        duracion: '7 días / 6 noches',
        disponibilidad: 'Disponible',
        plazas: 15,
        incluye: ['Vuelo ida y vuelta', 'Hotel 4 estrellas', 'Desayuno incluido', 'Tour por la ciudad', 'Visita a la Torre Eiffel', 'Seguro de viaje'],
        descripcion: 'Descubre la ciudad del amor con este paquete completo que incluye las mejores atracciones de París.'
    },
    {
        id: 2,
        nombre: 'Tokyo',
        pais: 'Japón',
        ciudad: 'Tokyo',
        precio: 3200,
        duracion: '10 días / 9 noches',
        disponibilidad: 'Disponible',
        plazas: 10,
        incluye: ['Vuelo ida y vuelta', 'Hotel 5 estrellas', 'Desayuno y cena', 'JR Pass incluido', 'Tour cultural', 'Guía en español', 'Seguro de viaje'],
        descripcion: 'Sumérgete en la cultura japonesa con este paquete que combina tradición y modernidad.'
    },
    {
        id: 3,
        nombre: 'Cancún',
        pais: 'México',
        ciudad: 'Cancún',
        precio: 1800,
        duracion: '5 días / 4 noches',
        disponibilidad: 'Limitado',
        plazas: 5,
        incluye: ['Vuelo ida y vuelta', 'Resort todo incluido', 'Actividades acuáticas', 'Excursión a Chichén Itzá', 'Transporte incluido', 'Seguro de viaje'],
        descripcion: 'Disfruta del sol y las playas más hermosas del Caribe mexicano con todo incluido.'
    },
    {
        id: 4,
        nombre: 'Roma',
        pais: 'Italia',
        ciudad: 'Roma',
        precio: 2200,
        duracion: '6 días / 5 noches',
        disponibilidad: 'Disponible',
        plazas: 20,
        incluye: ['Vuelo ida y vuelta', 'Hotel céntrico 4 estrellas', 'Desayuno italiano', 'Tour por el Coliseo', 'Visita al Vaticano', 'Cena típica', 'Seguro de viaje'],
        descripcion: 'Viaja en el tiempo y descubre la historia del Imperio Romano en la ciudad eterna.'
    },
    {
        id: 5,
        nombre: 'Nueva York',
        pais: 'Estados Unidos',
        ciudad: 'Nueva York',
        precio: 2800,
        duracion: '5 días / 4 noches',
        disponibilidad: 'Disponible',
        plazas: 12,
        incluye: ['Vuelo ida y vuelta', 'Hotel en Manhattan', 'City Pass NYC', 'Tour por la ciudad', 'Broadway show', 'Transporte incluido', 'Seguro de viaje'],
        descripcion: 'Experimenta la energía de la Gran Manzana con este paquete lleno de actividades.'
    },
    {
        id: 6,
        nombre: 'Barcelona',
        pais: 'España',
        ciudad: 'Barcelona',
        precio: 2100,
        duracion: '6 días / 5 noches',
        disponibilidad: 'Disponible',
        plazas: 18,
        incluye: ['Vuelo ida y vuelta', 'Hotel boutique', 'Desayuno buffet', 'Tour Gaudí completo', 'Visita al Camp Nou', 'Clase de paella', 'Seguro de viaje'],
        descripcion: 'Descubre la arquitectura única de Gaudí y la vibrante cultura catalana.'
    },
    {
        id: 7,
        nombre: 'Londres',
        pais: 'Reino Unido',
        ciudad: 'Londres',
        precio: 2400,
        duracion: '7 días / 6 noches',
        disponibilidad: 'Disponible',
        plazas: 15,
        incluye: ['Vuelo ida y vuelta', 'Hotel 4 estrellas', 'Desayuno inglés', 'London Pass', 'Tour de palacios', 'Thames River Cruise', 'Seguro de viaje'],
        descripcion: 'Explora la capital británica con sus icónicos monumentos y rica historia.'
    },
    {
        id: 8,
        nombre: 'Dubái',
        pais: 'Emiratos Árabes',
        ciudad: 'Dubái',
        precio: 3500,
        duracion: '8 días / 7 noches',
        disponibilidad: 'Limitado',
        plazas: 8,
        incluye: ['Vuelo primera clase', 'Hotel 5 estrellas lujo', 'Media pensión', 'Desert Safari', 'Burj Khalifa tickets', 'Compras en el Mall', 'Seguro premium'],
        descripcion: 'Vive la experiencia del lujo y la modernidad en la joya del desierto.'
    }
];

let paquetesFiltrados = [...paquetesTuristicos];


function cargarPaquetes(paquetes = paquetesFiltrados) {
    const grid = document.getElementById('paquetesGrid');
    const sinResultados = document.getElementById('sinResultados');
    const resultadosCount = document.getElementById('resultadosCount');

    if (!grid) return;

    grid.innerHTML = '';

    if (paquetes.length === 0) {
        sinResultados.style.display = 'block';
        resultadosCount.textContent = 'No se encontraron paquetes';
        return;
    }

    sinResultados.style.display = 'none';
    resultadosCount.textContent = `Mostrando ${paquetes.length} paquete${paquetes.length !== 1 ? 's' : ''}`;

    paquetes.forEach(paquete => {
        const card = crearTarjetaPaquete(paquete);
        grid.appendChild(card);
    });
}


function crearTarjetaPaquete(paquete) {
    const card = document.createElement('div');
    card.className = 'paquete-card';
    card.onclick = () => mostrarDetallePaquete(paquete);

    const badgeClass = paquete.disponibilidad === 'Disponible' ? 'badge-disponible' : 
                       paquete.disponibilidad === 'Limitado' ? 'badge-limitado' : 'badge-agotado';

    card.innerHTML = `
        <div class="paquete-image">
            <div class="paquete-badge ${badgeClass}">
                ${paquete.disponibilidad}
            </div>
        </div>
        <div class="paquete-info">
            <div class="paquete-header">
                <h3>${paquete.nombre}</h3>
                <div class="paquete-ubicacion">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                <path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg> 
                ${paquete.ciudad}, ${paquete.pais}
                </div>
            </div>
            <div class="paquete-detalles">
                <div class="detalle-item">
                    <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M480-80q-75 0-140.5-28.5t-114-77q-48.5-48.5-77-114T120-440q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-800q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-440q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-80Zm0-360Zm112 168 56-56-128-128v-184h-80v216l152 152ZM224-866l56 56-170 170-56-56 170-170Zm512 0 170 170-56 56-170-170 56-56ZM480-160q117 0 198.5-81.5T760-440q0-117-81.5-198.5T480-720q-117 0-198.5 81.5T200-440q0 117 81.5 198.5T480-160Z"/></svg></span>
                    <span>${paquete.duracion}</span>
                </div>
                <div class="detalle-item">
                    <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M0-240v-63q0-43 44-70t116-27q13 0 25 .5t23 2.5q-14 21-21 44t-7 48v65H0Zm240 0v-65q0-32 17.5-58.5T307-410q32-20 76.5-30t96.5-10q53 0 97.5 10t76.5 30q32 20 49 46.5t17 58.5v65H240Zm540 0v-65q0-26-6.5-49T754-397q11-2 22.5-2.5t23.5-.5q72 0 116 26.5t44 70.5v63H780Zm-455-80h311q-10-20-55.5-35T480-370q-55 0-100.5 15T325-320ZM160-440q-33 0-56.5-23.5T80-520q0-34 23.5-57t56.5-23q34 0 57 23t23 57q0 33-23 56.5T160-440Zm640 0q-33 0-56.5-23.5T720-520q0-34 23.5-57t56.5-23q34 0 57 23t23 57q0 33-23 56.5T800-440Zm-320-40q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-600q0 50-34.5 85T480-480Zm0-80q17 0 28.5-11.5T520-600q0-17-11.5-28.5T480-640q-17 0-28.5 11.5T440-600q0 17 11.5 28.5T480-560Zm1 240Zm-1-280Z"/></svg></span>
                    <span>${paquete.plazas} plazas disponibles</span>
                </div>
                <div class="detalle-item">
                    <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="m397-115-99-184-184-99 71-70 145 25 102-102-317-135 84-86 385 68 124-124q23-23 57-23t57 23q23 23 23 56.5T822-709L697-584l68 384-85 85-136-317-102 102 26 144-71 71Z"/></svg></span>
                    <span>Vuelo incluido</span>
                </div>
            </div>
            <div class="paquete-footer">
                <div class="paquete-precio">
                    <span class="precio-desde">Desde</span>
                    <span class="precio-cantidad">$${paquete.precio.toLocaleString()}</span>
                </div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); irAReserva(${paquete.id})">
                    Reservar
                </button>
            </div>
        </div>
    `;

    return card;
}


function filtrarPaquetes() {
    const busqueda = document.getElementById('buscarDestino').value.toLowerCase();
    const precioMin = parseFloat(document.getElementById('precioMin').value) || 0;
    const precioMax = parseFloat(document.getElementById('precioMax').value) || Infinity;

    paquetesFiltrados = paquetesTuristicos.filter(paquete => {
        const matchBusqueda = !busqueda || 
            paquete.nombre.toLowerCase().includes(busqueda) ||
            paquete.ciudad.toLowerCase().includes(busqueda) ||
            paquete.pais.toLowerCase().includes(busqueda);

        const matchPrecio = paquete.precio >= precioMin && paquete.precio <= precioMax;

        return matchBusqueda && matchPrecio;
    });

    cargarPaquetes(paquetesFiltrados);
}

function limpiarFiltros() {
    document.getElementById('buscarDestino').value = '';
    document.getElementById('precioMin').value = '';
    document.getElementById('precioMax').value = '';
    document.getElementById('ordenarPor').value = 'nombre';

    paquetesFiltrados = [...paquetesTuristicos];
    cargarPaquetes(paquetesFiltrados);
}

// ========================================
// ORDENAR PAQUETES
// ========================================
function ordenarPaquetes() {
    const criterio = document.getElementById('ordenarPor').value;

    switch(criterio) {
        case 'nombre':
            paquetesFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'precio-asc':
            paquetesFiltrados.sort((a, b) => a.precio - b.precio);
            break;
        case 'precio-desc':
            paquetesFiltrados.sort((a, b) => b.precio - a.precio);
            break;
        case 'disponibilidad':
            paquetesFiltrados.sort((a, b) => {
                const orden = { 'Disponible': 1, 'Limitado': 2, 'Agotado': 3 };
                return orden[a.disponibilidad] - orden[b.disponibilidad];
            });
            break;
    }

    cargarPaquetes(paquetesFiltrados);
}


function irAReserva(paqueteId) {
    // Guardar el paquete seleccionado en sessionStorage
    const paquete = paquetesTuristicos.find(p => p.id === paqueteId);
    if (paquete) {
        sessionStorage.setItem('paqueteSeleccionado', JSON.stringify(paquete));
        window.location.href = 'reservas.php';
    }
}


document.addEventListener('DOMContentLoaded', function() {
    // Cargar paquetes inicialmente
    cargarPaquetes();

    // Formulario de filtros
    const formFiltros = document.getElementById('formFiltros');
    if (formFiltros) {
        formFiltros.addEventListener('submit', function(e) {
            e.preventDefault();
            filtrarPaquetes();
        });
    }

    // Botón limpiar
    const btnLimpiar = document.getElementById('btnLimpiar');
    if (btnLimpiar) {
        btnLimpiar.addEventListener('click', limpiarFiltros);
    }

    // Select ordenar
    const ordenarPor = document.getElementById('ordenarPor');
    if (ordenarPor) {
        ordenarPor.addEventListener('change', ordenarPaquetes);
    }

    // Filtrar en tiempo real al escribir
    const buscarDestino = document.getElementById('buscarDestino');
    if (buscarDestino) {
        buscarDestino.addEventListener('input', function() {
            // Debounce para no filtrar en cada tecla
            clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                filtrarPaquetes();
            }, 500);
        });
    }

    console.log('Catálogo cargado:', paquetesTuristicos.length, 'paquetes');
});