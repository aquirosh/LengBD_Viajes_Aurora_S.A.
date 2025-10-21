<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Realizar Reserva - Viajes Aurora S.A.</title>
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="css/reservas.css">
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
                    <li><a href="catalogo.php">Catálogo</a></li>
                    <li><a href="reservas.php" class="active">Reservas</a></li>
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

    <!-- Hero Section -->
    <section class="hero-small">
        <div class="hero-content">
            <h2>Realizar una Reserva</h2>
            <p>Completa el formulario y asegura tu próxima aventura</p>
        </div>
    </section>

    <!-- Proceso de Reserva -->
    <section class="reserva-section">
        <div class="container">
            <!-- Indicador de Pasos -->
            <div class="steps-indicator">
                <div class="step active" data-step="1">
                    <div class="step-number">1</div>
                    <div class="step-label">Seleccionar Paquete</div>
                </div>
                <div class="step" data-step="2">
                    <div class="step-number">2</div>
                    <div class="step-label">Datos Personales</div>
                </div>
                <div class="step" data-step="3">
                    <div class="step-number">3</div>
                    <div class="step-label">Confirmación</div>
                </div>
            </div>

            <div class="reserva-container">
                <!-- PASO 1: Seleccionar Paquete -->
                <div id="paso1" class="paso-content active">
                    <div class="paso-header">
                        <h3>Paso 1: Seleccionar Paquete de Viaje</h3>
                        <p>Elige el paquete que deseas reservar</p>
                    </div>

                    <div id="paqueteSeleccionadoInfo" class="paquete-seleccionado-card" style="display: none;">
                        <!-- Se llenará con JavaScript si viene del catálogo -->
                    </div>

                    <div id="seleccionarPaqueteManual">
                        <div class="form-group">
                            <label for="selectPaquete">Selecciona un paquete</label>
                            <select id="selectPaquete" class="form-control" required>
                                <option value="">-- Selecciona un destino --</option>
                            </select>
                        </div>
                        <div id="infoPaquetePreview" class="info-paquete-preview"></div>
                    </div>

                    <div class="form-group">
                        <label for="numPersonas">Número de personas</label>
                        <input 
                            type="number" 
                            id="numPersonas" 
                            class="form-control"
                            min="1"
                            max="10"
                            value="1"
                            required
                        >
                        <small class="form-help">Máximo 10 personas por reserva</small>
                    </div>

                    <div class="form-group">
                        <label for="fechaSalida">Fecha de salida deseada</label>
                        <input 
                            type="date" 
                            id="fechaSalida" 
                            class="form-control"
                            required
                        >
                    </div>

                    <div class="precio-total-box">
                        <div class="precio-label">Precio Total Estimado:</div>
                        <div id="precioTotal" class="precio-total">$0</div>
                        <small>*Precio final puede variar según disponibilidad</small>
                    </div>

                    <div class="paso-buttons">
                        <button type="button" class="btn btn-primary" onclick="siguientePaso(2)">
                            Continuar →
                        </button>
                    </div>
                </div>

                <!-- PASO 2: Datos Personales -->
                <div id="paso2" class="paso-content">
                    <div class="paso-header">
                        <h3>Paso 2: Datos del Cliente</h3>
                        <p>Ingresa tus datos personales</p>
                    </div>

                    <form id="formDatosCliente">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="nombre">Nombre completo *</label>
                                <input 
                                    type="text" 
                                    id="nombre" 
                                    class="form-control"
                                    placeholder="Ej: Juan Pérez"
                                    required
                                >
                            </div>

                            <div class="form-group">
                                <label for="apellidos">Apellidos *</label>
                                <input 
                                    type="text" 
                                    id="apellidos" 
                                    class="form-control"
                                    placeholder="Ej: García López"
                                    required
                                >
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="email">Correo electrónico *</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    class="form-control"
                                    placeholder="ejemplo@correo.com"
                                    required
                                >
                            </div>

                            <div class="form-group">
                                <label for="telefono">Teléfono *</label>
                                <input 
                                    type="tel" 
                                    id="telefono" 
                                    class="form-control"
                                    placeholder="+506 8888-8888"
                                    required
                                >
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="observaciones">Observaciones o solicitudes especiales</label>
                            <textarea 
                                id="observaciones" 
                                class="form-control"
                                rows="4"
                                placeholder="Alergias, preferencias de habitación, etc."
                            ></textarea>
                        </div>

                        <div class="form-group">
                            <label class="checkbox-label">
                                <input type="checkbox" id="aceptarTerminos" required>
                                <span>Acepto los <a href="#">términos y condiciones</a> de Viajes Aurora S.A.</span>
                            </label>
                        </div>
                    </form>

                    <div class="paso-buttons">
                        <button type="button" class="btn btn-secondary" onclick="anteriorPaso(1)">
                            ← Anterior
                        </button>
                        <button type="button" class="btn btn-primary" onclick="siguientePaso(3)">
                            Continuar →
                        </button>
                    </div>
                </div>

                <!-- PASO 3: Confirmación -->
                <div id="paso3" class="paso-content">
                    <div class="paso-header">
                        <h3>Paso 3: Confirmación de Reserva</h3>
                        <p>Revisa tu información antes de confirmar</p>
                    </div>

                    <div class="confirmacion-card">
                        <h4>Resumen de tu Reserva</h4>
                        <div id="resumenReserva" class="resumen-contenido">
                            <!-- Se llenará dinámicamente -->
                        </div>
                    </div>

                    <div class="confirmacion-card">
                        <h4>Información del Cliente</h4>
                        <div id="resumenCliente" class="resumen-contenido">
                            <!-- Se llenará dinámicamente -->
                        </div>
                    </div>

                    <div class="numero-reserva-box" id="numeroReservaBox" style="display: none;">
                        <div class="icon-success">✓</div>
                        <h3>¡Reserva Generada Exitosamente!</h3>
                        <p>Tu número de reserva es:</p>
                        <div class="numero-reserva" id="numeroReserva"></div>
                        <p class="info-text">Guarda este número para consultar tu reserva</p>
                    </div>

                    <div class="paso-buttons">
                        <button type="button" class="btn btn-secondary" onclick="anteriorPaso(2)" id="btnAnterior3">
                            ← Anterior
                        </button>
                        <button type="button" class="btn btn-primary" onclick="confirmarReserva()" id="btnConfirmar">
                            Confirmar Reserva
                        </button>
                        <a href="index.php" class="btn btn-primary" id="btnVolver" style="display: none;">
                            Volver al Inicio
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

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
    <script src="js/reservas.js"></script>
</body>
</html>