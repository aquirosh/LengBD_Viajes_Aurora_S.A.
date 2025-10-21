<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Catálogo de Viajes - Viajes Aurora S.A.</title>
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="css/catalogo.css">
</head>
<body>
    <!-- Header/Navegación -->
    <header class="header">
        <nav class="navbar">
            <div class="container">
                <div class="logo">
                    <h1>Viajes Aurora</h1>
                    <span class="tagline">Tu aventura comienza aquí</span>
                </div>
                <ul class="nav-menu">
                    <li><a href="index.php">Inicio</a></li>
                    <li><a href="catalogo.php" class="active">Catálogo</a></li>
                    <li><a href="reservas.php">Reservas</a></li>
                    <li><a href="index.php#contacto">Contacto</a></li>
                </ul>
                <div class="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    </header>

    <!-- Hero Section Catálogo -->
    <section class="hero-small">
        <div class="hero-content">
            <h2>Catálogo de Paquetes Turísticos</h2>
            <p>Encuentra tu próximo destino ideal</p>
        </div>
    </section>

    <!-- Filtros de Búsqueda -->
    <section class="filtros-section">
        <div class="container">
            <div class="filtros-card">
                <h3>Buscar y Filtrar Paquetes</h3>
                <form id="formFiltros" class="filtros-form">
                    <div class="filtros-grid">
                        <!-- Búsqueda por Destino -->
                        <div class="form-group">
                            <label for="buscarDestino">Buscar por destino</label>
                            <input 
                                type="text" 
                                id="buscarDestino" 
                                placeholder="Ej: París, Tokyo, Cancún..."
                                class="form-control"
                            >
                        </div>

                        <!-- Filtro por Precio Mínimo -->
                        <div class="form-group">
                            <label for="precioMin">Precio mínimo</label>
                            <input 
                                type="number" 
                                id="precioMin" 
                                placeholder="$ 0"
                                class="form-control"
                                min="0"
                            >
                        </div>

                        <!-- Filtro por Precio Máximo -->
                        <div class="form-group">
                            <label for="precioMax">Precio máximo</label>
                            <input 
                                type="number" 
                                id="precioMax" 
                                placeholder="$ 10000"
                                class="form-control"
                                min="0"
                            >
                        </div>

                        <!-- Botones -->
                        <div class="form-group form-buttons">
                            <button type="submit" class="btn btn-primary">
                                Buscar
                            </button>
                            <button type="button" id="btnLimpiar" class="btn btn-secondary">
                                Limpiar
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </section>

    <!-- Resultados del Catálogo -->
    <section class="catalogo-section">
        <div class="container">
            <div class="catalogo-header">
                <h3 id="resultadosCount">Mostrando todos los paquetes</h3>
                <div class="ordenar">
                    <label for="ordenarPor">Ordenar por:</label>
                    <select id="ordenarPor" class="form-control">
                        <option value="nombre">Nombre (A-Z)</option>
                        <option value="precio-asc">Precio (Menor a Mayor)</option>
                        <option value="precio-desc">Precio (Mayor a Menor)</option>
                        <option value="disponibilidad">Disponibilidad</option>
                    </select>
                </div>
            </div>

            <!-- Grid de Paquetes -->
            <div id="paquetesGrid" class="paquetes-grid">
                <!-- Los paquetes se cargarán dinámicamente con JavaScript -->
            </div>

            <!-- Mensaje cuando no hay resultados -->
            <div id="sinResultados" class="sin-resultados" style="display: none;">
                <div class="sin-resultados-content">
                    <h3>No se encontraron paquetes</h3>
                    <p>Intenta ajustar tus filtros de búsqueda</p>
                    <button onclick="limpiarFiltros()" class="btn btn-primary">
                        Ver todos los paquetes
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Modal de Detalles del Paquete -->
    <div id="modalDetalle" class="modal">
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div id="detalleContenido">
                <!-- El contenido se cargará dinámicamente -->
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>Viajes Aurora S.A.</h4>
                    <p>Tu agencia de viajes de confianza en Costa Rica desde 2025</p>
                </div>
                <div class="footer-col">
                    <h4>Enlaces Rápidos</h4>
                    <ul>
                        <li><a href="catalogo.php">Catálogo</a></li>
                        <li><a href="reservas.php">Reservas</a></li>
                        <li><a href="index.php#contacto">Contacto</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contacto</h4>
                    <ul>
                        <li>Email: info@viajesaurora.com</li>
                        <li>Teléfono: +506 2222-3333</li>
                        <li>Ubicación: San José, Costa Rica</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 Viajes Aurora S.A. - Todos los derechos reservados</p>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
    <script src="js/catalogo.js"></script>
</body>
</html>