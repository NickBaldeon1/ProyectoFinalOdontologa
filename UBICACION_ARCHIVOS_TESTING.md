# 📍 Ubicación y Estructura de Archivos de Testing

## 🗂️ Estructura Visual Completa

```
📦 ODONTOLOGA (Tu Proyecto)
│
├── 📁 tests/                           ← CARPETA PRINCIPAL DE PRUEBAS
│   │
│   ├── 📄 README.md                   ← Documentación técnica detallada
│   │   └── Contiene: Guías avanzadas, comandos, troubleshooting
│   │
│   ├── 📄 setup.js                    ← Configuración inicial
│   │   └── Contiene: Mocks, configuración global, preparación del entorno
│   │
│   ├── 📁 utils/                      ← Carpeta de herramientas
│   │   │
│   │   └── 📄 test-helpers.js         ← Funciones auxiliares
│   │       └── Contiene: Crear datos de prueba, simular interacciones
│   │
│   ├── 📄 DentalAppointmentSystem.test.js  ← Pruebas del sistema principal
│   │   └── Contiene: 25+ pruebas para el sistema de citas
│   │
│   ├── 📄 AdminSystem.test.js         ← Pruebas del panel administrativo
│   │   └── Contiene: 20+ pruebas para gestión administrativa
│   │
│   ├── 📄 AnimationController.test.js ← Pruebas de animaciones
│   │   └── Contiene: 18+ pruebas para efectos visuales
│   │
│   └── 📄 integration.test.js         ← Pruebas de integración
│       └── Contiene: 12+ pruebas que conectan todo el sistema
│
├── 📄 package.json                    ← Configuración del proyecto
├── 📄 jest.config.js                  ← Configuración de Jest
├── 📄 .eslintrc.js                    ← Configuración de ESLint
├── 📄 install-tests.sh                ← Script de instalación automática
├── 📄 TESTING.md                      ← Documentación principal
├── 📄 GUIA_TESTING_PARA_PRINCIPIANTES.md ← Esta guía
├── 📄 UBICACION_ARCHIVOS_TESTING.md   ← Este archivo
│
├── 📄 index.html                      ← Página principal del sistema
├── 📄 main.js                         ← Lógica del sistema principal
├── 📄 admin.html                      ← Panel de administración
├── 📄 admin.js                        ← Lógica del panel administrativo
├── 📄 animations.js                   ← Controlador de animaciones
│
└── 📁 resources/                      ← Imágenes y recursos
    ├── 📄 doctor-1.jpg
    ├── 📄 hero-bg.jpg
    ├── 📄 service-1.jpg
    ├── 📄 service-2.jpg
    └── 📄 service-3.jpg
```

---

## 📋 Descripción Detallada por Archivo

### 🏠 **Archivos de Configuración (Raíz del Proyecto)**

#### 📄 `package.json`

- **Ubicación**: `./package.json` (raíz del proyecto)
- **Propósito**: Define las dependencias y scripts del proyecto
- **Contenido**: Lista de herramientas de testing, comandos npm, configuración de Jest

#### 📄 `jest.config.js`

- **Ubicación**: `./jest.config.js` (raíz del proyecto)
- **Propósito**: Configuración específica de Jest para el proyecto
- **Contenido**: Entorno de pruebas, patrones de archivos, umbrales de cobertura

#### 📄 `.eslintrc.js`

- **Ubicación**: `./.eslintrc.js` (raíz del proyecto)
- **Propósito**: Reglas de estilo y calidad del código
- **Contenido**: Estándares de código, reglas de formato, configuración de ESLint

#### 📄 `install-tests.sh`

- **Ubicación**: `./install-tests.sh` (raíz del proyecto)
- **Propósito**: Script automático para instalar las herramientas de testing
- **Contenido**: Comandos para instalar dependencias, verificar configuración

---

### 📚 **Archivos de Documentación (Raíz del Proyecto)**

#### 📄 `TESTING.md`

- **Ubicación**: `./TESTING.md` (raíz del proyecto)
- **Propósito**: Documentación principal del sistema de pruebas
- **Contenido**: Resumen ejecutivo, estadísticas, ejemplos, configuración

#### 📄 `GUIA_TESTING_PARA_PRINCIPIANTES.md`

- **Ubicación**: `./GUIA_TESTING_PARA_PRINCIPIANTES.md` (raíz del proyecto)
- **Propósito**: Guía paso a paso para principiantes
- **Contenido**: Explicaciones detalladas, ejemplos simples, consejos

#### 📄 `UBICACION_ARCHIVOS_TESTING.md`

- **Ubicación**: `./UBICACION_ARCHIVOS_TESTING.md` (raíz del proyecto)
- **Propósito**: Este archivo - guía de ubicación y estructura
- **Contenido**: Mapa visual, descripción de ubicaciones, organización

---

### 🧪 **Archivos de Testing (Carpeta tests/)**

#### 📄 `tests/README.md`

- **Ubicación**: `./tests/README.md`
- **Propósito**: Documentación técnica detallada de las pruebas
- **Contenido**: Guías avanzadas, mejores prácticas, troubleshooting técnico

#### 📄 `tests/setup.js`

- **Ubicación**: `./tests/setup.js`
- **Propósito**: Configuración inicial que se ejecuta antes de cada prueba
- **Contenido**:
  - Mocks de localStorage y sessionStorage
  - Mocks de requestAnimationFrame
  - Mocks de anime.js y echarts
  - Helpers globales para pruebas

#### 📄 `tests/utils/test-helpers.js`

- **Ubicación**: `./tests/utils/test-helpers.js`
- **Propósito**: Funciones auxiliares que simplifican escribir pruebas
- **Contenido**:
  - `createTestAppointment()` - Crear citas de prueba
  - `createTestPatient()` - Crear pacientes de prueba
  - `createTestDoctor()` - Crear doctores de prueba
  - `setupMockDOM()` - Configurar DOM simulado
  - `simulateDateSelection()` - Simular selección de fechas
  - `fillForm()` - Rellenar formularios
  - `verifyAppointmentExists()` - Verificar existencia de citas

#### 📄 `tests/DentalAppointmentSystem.test.js`

- **Ubicación**: `./tests/DentalAppointmentSystem.test.js`
- **Propósito**: Pruebas del sistema principal de citas
- **Contenido**:
  - **Inicialización**: Verificar que el sistema se inicie correctamente
  - **Formulario Rápido**: Probar formulario de cita rápida
  - **Validaciones**: Email, teléfono, nombres
  - **Calendario**: Selección de fechas y horarios
  - **Confirmación**: Proceso completo de agendamiento
  - **Persistencia**: Guardado y recuperación de datos

#### 📄 `tests/AdminSystem.test.js`

- **Ubicación**: `./tests/AdminSystem.test.js`
- **Propósito**: Pruebas del panel administrativo
- **Contenido**:
  - **Dashboard**: Estadísticas y métricas
  - **Gráficos**: Visualizaciones con ECharts
  - **Gestión de Citas**: Listado, filtrado, acciones
  - **Gestión de Pacientes**: Listado y información
  - **Gestión de Doctores**: Horarios y disponibilidad
  - **Reportes**: Generación y análisis

#### 📄 `tests/AnimationController.test.js`

- **Ubicación**: `./tests/AnimationController.test.js`
- **Propósito**: Pruebas del controlador de animaciones
- **Contenido**:
  - **Sistema de Partículas**: Creación y movimiento
  - **Animaciones de Scroll**: Efectos al hacer scroll
  - **Efectos de Formulario**: Animaciones en campos
  - **Efectos de Hover**: Animaciones al pasar mouse
  - **Utilidades**: fadeIn, fadeOut, slideIn, etc.
  - **Gestión de Recursos**: Limpieza y optimización

#### 📄 `tests/integration.test.js`

- **Ubicación**: `./tests/integration.test.js`
- **Propósito**: Pruebas que conectan todos los módulos
- **Contenido**:
  - **Flujo Completo**: Desde agendamiento hasta confirmación
  - **Integración entre Sistemas**: Principal + Administrativo
  - **Persistencia**: Datos entre sesiones
  - **Validación Cruzada**: Consistencia de datos
  - **Compatibilidad**: Diferentes navegadores y formatos
  - **Recuperación**: Manejo de errores y fallos

---

## 🔍 Cómo Navegar por los Archivos

### 📂 **Para Encontrar un Archivo Específico:**

1. **¿Quieres ver la configuración?**

   - Ve a la raíz del proyecto: `package.json`, `jest.config.js`

2. **¿Quieres entender cómo funcionan las pruebas?**

   - Lee: `GUIA_TESTING_PARA_PRINCIPIANTES.md`
   - Consulta: `tests/README.md` (más técnico)

3. **¿Quieres ver ejemplos de pruebas?**

   - Abre: `tests/DentalAppointmentSystem.test.js`
   - Explora: `tests/AdminSystem.test.js`

4. **¿Quieres herramientas para escribir pruebas?**

   - Revisa: `tests/utils/test-helpers.js`

5. **¿Quieres configurar el entorno?**
   - Examina: `tests/setup.js`

### 🎯 **Para Propósitos Específicos:**

#### 🆕 **Si eres nuevo en testing:**

1. `GUIA_TESTING_PARA_PRINCIPIANTES.md` ← Empieza aquí
2. `tests/utils/test-helpers.js` ← Entiende las herramientas
3. `tests/DentalAppointmentSystem.test.js` ← Ve ejemplos simples

#### 🔧 **Si quieres configurar:**

1. `install-tests.sh` ← Instalación automática
2. `package.json` ← Dependencias
3. `jest.config.js` ← Configuración de Jest
4. `tests/setup.js` ← Configuración de pruebas

#### 📊 **Si quieres ver resultados:**

1. Ejecuta: `npm test`
2. Ve cobertura: `npm run test:coverage`
3. Abre: `coverage/lcov-report/index.html`

#### 🐛 **Si tienes problemas:**

1. `tests/README.md` ← Sección Troubleshooting
2. `TESTING.md` ← Problemas comunes
3. Ejecuta: `npm test -- --verbose`

---

## 📱 Acceso Rápido por Comando

### 💻 **Comandos de Navegación:**

```bash
# Ir a la carpeta de pruebas
cd tests

# Ver todos los archivos de pruebas
ls *.test.js

# Ver archivos de configuración
ls ../*.json
ls ../jest.config.js

# Ver documentación
cat ../GUIA_TESTING_PARA_PRINCIPIANTES.md
cat README.md
```

### 🔍 **Comandos de Búsqueda:**

```bash
# Buscar "describe" en archivos de pruebas
grep -r "describe" tests/*.test.js

# Buscar "test(" en archivos de pruebas
grep -r "test(" tests/*.test.js

# Contar pruebas en cada archivo
grep -c "test(" tests/*.test.js
```

---

## 📋 Checklist de Archivos

### ✅ **Archivos Obligatorios (deben existir):**

- [ ] `package.json`
- [ ] `jest.config.js`
- [ ] `tests/setup.js`
- [ ] `tests/utils/test-helpers.js`
- [ ] `tests/DentalAppointmentSystem.test.js`
- [ ] `tests/AdminSystem.test.js`
- [ ] `tests/AnimationController.test.js`
- [ ] `tests/integration.test.js`

### 📚 **Archivos de Documentación (recomendados):**

- [ ] `tests/README.md`
- [ ] `TESTING.md`
- [ ] `GUIA_TESTING_PARA_PRINCIPIANTES.md`
- [ ] `UBICACION_ARCHIVOS_TESTING.md` (este archivo)

### ⚙️ **Archivos de Configuración (opcionales pero útiles):**

- [ ] `.eslintrc.js`
- [ ] `install-tests.sh`

---

## 🎯 Resumen de Ubicaciones

| Propósito                 | Archivo Principal                    | Ubicación         |
| ------------------------- | ------------------------------------ | ----------------- |
| **Configuración**         | `package.json`                       | Raíz del proyecto |
| **Pruebas Principales**   | `DentalAppointmentSystem.test.js`    | `tests/`          |
| **Pruebas Admin**         | `AdminSystem.test.js`                | `tests/`          |
| **Pruebas Animaciones**   | `AnimationController.test.js`        | `tests/`          |
| **Pruebas Integración**   | `integration.test.js`                | `tests/`          |
| **Herramientas**          | `test-helpers.js`                    | `tests/utils/`    |
| **Configuración Inicial** | `setup.js`                           | `tests/`          |
| **Documentación Técnica** | `README.md`                          | `tests/`          |
| **Guía Principiantes**    | `GUIA_TESTING_PARA_PRINCIPIANTES.md` | Raíz del proyecto |

---

**¡Ahora ya sabes exactamente dónde está cada archivo y para qué sirve!** 🎉

_Recuerda: Si tienes dudas sobre la ubicación de algún archivo, siempre puedes usar este documento como referencia._
