# Estructura del Proyecto - Sistema de Citas Odontológicas

## Archivos Principales

### HTML
- **index.html** - Página principal con formulario de citas
- **admin.html** - Panel administrativo para gestionar citas
- **services.html** - Página de servicios odontológicos

### JavaScript
- **main.js** - Funcionalidad principal del sistema de citas
- **admin.js** - Funciones del panel administrativo
- **animations.js** - Efectos visuales y animaciones

### Recursos
- **resources/** - Carpeta para imágenes y assets
  - **hero-bg.jpg** - Imagen de fondo hero
  - **doctor-*.jpg** - Fotos de doctores
  - **service-*.jpg** - Imágenes de servicios

## Estructura de Carpetas
```
/mnt/okcomputer/output/
├── index.html
├── admin.html
├── services.html
├── main.js
├── admin.js
├── animations.js
├── resources/
│   ├── hero-bg.jpg
│   ├── doctor-1.jpg
│   ├── doctor-2.jpg
│   ├── doctor-3.jpg
│   ├── service-1.jpg
│   ├── service-2.jpg
│   └── service-3.jpg
└── README.md
```

## Funcionalidades por Archivo

### index.html
- Formulario principal de solicitud de citas
- Calendario interactivo de disponibilidad
- Validación en tiempo real
- Efectos visuales con librerías

### admin.html
- Vista de todas las citas programadas
- Gestión de doctores y horarios
- Estadísticas básicas
- Sistema de aprobación/rechazo

### services.html
- Información detallada de servicios
- Precios y duración de tratamientos
- Perfiles de doctores
- Testimonios de pacientes

### main.js
- Lógica del formulario de citas
- Gestión de localStorage
- Validaciones y manejo de errores
- Interacción con el calendario

### admin.js
- Funciones de gestión administrativa
- CRUD de citas
- Filtros y búsqueda
- Generación de reportes

### animations.js
- Efectos de entrada y transición
- Animaciones del formulario
- Interacciones visuales
- Integración con librerías externas