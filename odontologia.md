# 🦷 Dashboard Odontológico - Dr. Keyla Kely

## Descripción General

Este proyecto es un dashboard de gestión para una clínica dental, diseñado específicamente para la Dra. Keyla Kely. La aplicación web permite a la doctora administrar de forma centralizada y eficiente los aspectos más importantes de su consultorio, desde la gestión de pacientes y citas hasta el seguimiento de las finanzas.

El dashboard presenta una interfaz de usuario moderna, intuitiva y atractiva, con un diseño limpio y profesional que busca facilitar la experiencia de usuario.

## 🛠️ Herramientas y Tecnologías Utilizadas

La aplicación está construida utilizando tecnologías web estándar, sin depender de frameworks complejos, lo que la hace ligera y fácil de mantener.

*   **HTML5**: Se utiliza para la estructura semántica y el contenido de las páginas web, como el dashboard principal y la página de inicio de sesión.
*   **CSS3**: Para los estilos, el diseño y la apariencia visual de la aplicación. Se hace un uso extensivo de Flexbox y Grid para crear diseños responsivos y modernos. La paleta de colores está centrada en tonos verdes para transmitir una sensación de profesionalismo y confianza en el ámbito de la salud.
*   **JavaScript (ES6+)**: Para toda la lógica del lado del cliente y la interactividad del dashboard. Esto incluye:
    *   Manipulación del DOM para actualizar dinámicamente el contenido.
    *   Gestión de eventos para la navegación, formularios y otros elementos interactivos.
    *   Simulación de una sesión de usuario con `sessionStorage`.
    *   Integración de la librería **FullCalendar** para mostrar un calendario de citas interactivo.
    *   Uso de **Chart.js** para la visualización de datos financieros.
*   **Font Awesome**: Para la iconografía utilizada en toda la aplicación, proporcionando una apariencia visual consistente y profesional.
*   **Google Fonts**: Se utiliza la fuente "Inter" para garantizar una tipografía clara y legible.

## 📁 Estructura del Proyecto Organizada

El proyecto se ha organizado en carpetas para separar las diferentes tecnologías y facilitar su mantenimiento:

```
APP4/
├── css/
│   ├── login.css       # Estilos para la página de login
│   └── styles.css      # Estilos para el dashboard principal
├── js/
│   ├── calendar.js     # Lógica para el calendario de citas
│   ├── login.js        # Lógica para el formulario de login
│   └── script.js       # Lógica principal del dashboard
├── index.html          # Página principal del dashboard
├── login.html          # Página de inicio de sesión
├── odontologia.md      # Este archivo
└── README.md           # Documentación original del proyecto
```

## 🚀 Cómo Ejecutar el Proyecto

Dado que es un proyecto basado en HTML, CSS y JavaScript del lado del cliente, no se requiere un servidor complejo para ejecutarlo.

1.  Clona o descarga los archivos del proyecto en tu máquina local.
2.  Abre el archivo `login.html` en tu navegador web preferido (como Chrome, Firefox, o Edge).
3.  Utiliza las siguientes credenciales para iniciar sesión (simuladas en `js/login.js`):
    *   **Usuario**: `dra.keyla`
    *   **Contraseña**: `baldeon`
4.  Una vez que hayas iniciado sesión, serás redirigido al dashboard principal (`index.html`).

## ✅ Pruebas (Testing)

Para garantizar la calidad y el correcto funcionamiento de la aplicación, se recomienda implementar pruebas unitarias y de integración. A continuación, se describe la estrategia de pruebas y cómo se pueden añadir.

Se creará una carpeta `tests` para alojar los archivos de prueba. Se puede utilizar un framework de pruebas de JavaScript como **Jest** o **Mocha**, pero para mantener la simplicidad, se pueden escribir pruebas simples de aserción.

Se ha generado un archivo de prueba inicial `tests/login.test.js` como ejemplo.
