# Pruebas Unitarias - Sistema de Citas Odontológicas

Este directorio contiene todas las pruebas unitarias y de integración para el sistema de citas odontológicas. Las pruebas están diseñadas para asegurar la calidad, funcionalidad y estabilidad del sistema.

## 📋 Índice

- [Estructura de Pruebas](#estructura-de-pruebas)
- [Configuración](#configuración)
- [Ejecución de Pruebas](#ejecución-de-pruebas)
- [Cobertura de Pruebas](#cobertura-de-pruebas)
- [Documentación de Módulos](#documentación-de-módulos)
- [Mejores Prácticas](#mejores-prácticas)
- [Troubleshooting](#troubleshooting)

## 🏗️ Estructura de Pruebas

```
tests/
├── README.md                           # Este archivo
├── setup.js                           # Configuración global de Jest
├── utils/
│   └── test-helpers.js                # Utilidades para pruebas
├── DentalAppointmentSystem.test.js    # Pruebas del sistema principal
├── AdminSystem.test.js                # Pruebas del panel administrativo
├── AnimationController.test.js        # Pruebas del controlador de animaciones
└── integration.test.js                # Pruebas de integración
```

## ⚙️ Configuración

### Dependencias

El sistema de pruebas utiliza las siguientes dependencias:

```json
{
  "devDependencies": {
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0",
    "eslint": "^8.55.0"
  }
}
```

### Configuración de Jest

El archivo `package.json` incluye la configuración completa de Jest:

```json
{
  "jest": {
    "testEnvironment": "jsdom",
    "setupFilesAfterEnv": ["<rootDir>/tests/setup.js"],
    "testMatch": ["**/tests/**/*.test.js"],
    "collectCoverageFrom": ["*.js", "!node_modules/**", "!tests/**"],
    "coverageThreshold": {
      "global": {
        "branches": 70,
        "functions": 70,
        "lines": 70,
        "statements": 70
      }
    }
  }
}
```

## 🚀 Ejecución de Pruebas

### Comandos Disponibles

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con cobertura
npm run test:coverage

# Ejecutar pruebas para CI/CD
npm run test:ci

# Linting del código
npm run lint
npm run lint:fix
```

### Ejecución Específica

```bash
# Ejecutar una suite específica
npm test -- DentalAppointmentSystem.test.js

# Ejecutar pruebas con patrón
npm test -- --testNamePattern="validación"

# Ejecutar pruebas con verbose
npm test -- --verbose
```

## 📊 Cobertura de Pruebas

### Umbrales de Cobertura

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

### Reportes de Cobertura

Los reportes se generan en:

- **Terminal**: Resumen en texto
- **HTML**: `coverage/lcov-report/index.html`
- **LCOV**: `coverage/lcov.info`

### Verificación de Cobertura

```bash
# Generar reporte completo
npm run test:coverage

# Abrir reporte HTML
open coverage/lcov-report/index.html
```

## 📚 Documentación de Módulos

### 1. DentalAppointmentSystem.test.js

**Propósito**: Pruebas para el sistema principal de citas odontológicas.

**Funcionalidades Cubiertas**:

- ✅ Inicialización del sistema
- ✅ Formulario rápido de citas
- ✅ Validación de campos (email, teléfono, nombres)
- ✅ Selección de fecha y hora
- ✅ Confirmación de citas
- ✅ Resumen de citas
- ✅ Utilidades (nombres de servicios, doctores)
- ✅ Persistencia de datos
- ✅ Reset del formulario

**Casos de Prueba Destacados**:

```javascript
describe("Validación de Campos", () => {
  test("debe validar emails correctamente", () => {
    // Prueba validación de formato de email
  });

  test("debe validar números de teléfono correctamente", () => {
    // Prueba diferentes formatos de teléfono
  });
});
```

### 2. AdminSystem.test.js

**Propósito**: Pruebas para el panel administrativo del sistema.

**Funcionalidades Cubiertas**:

- ✅ Inicialización del sistema administrativo
- ✅ Dashboard y estadísticas
- ✅ Renderizado de gráficos (ECharts)
- ✅ Gestión de citas (listado, filtrado)
- ✅ Gestión de pacientes
- ✅ Gestión de doctores
- ✅ Acciones de citas (confirmar, cancelar)
- ✅ Navegación entre secciones
- ✅ Utilidades administrativas
- ✅ Persistencia de datos

**Casos de Prueba Destacados**:

```javascript
describe("Dashboard y Estadísticas", () => {
  test("debe calcular estadísticas correctamente", () => {
    // Verifica cálculos de estadísticas del dashboard
  });

  test("debe calcular ingresos mensuales correctamente", () => {
    // Verifica cálculo de ingresos por servicios
  });
});
```

### 3. AnimationController.test.js

**Propósito**: Pruebas para el controlador de animaciones y efectos visuales.

**Funcionalidades Cubiertas**:

- ✅ Inicialización del controlador
- ✅ Sistema de partículas
- ✅ Animaciones de scroll
- ✅ Animaciones de formulario
- ✅ Efectos de hover
- ✅ Utilidades de animación (fadeIn, fadeOut, slideIn, etc.)
- ✅ Efecto typewriter
- ✅ Limpieza y destrucción
- ✅ Manejo de errores

**Casos de Prueba Destacados**:

```javascript
describe("Sistema de Partículas", () => {
  test("debe crear partículas con propiedades correctas", () => {
    // Verifica propiedades de partículas generadas
  });

  test("debe redimensionar canvas correctamente", () => {
    // Verifica adaptación a cambios de tamaño
  });
});
```

### 4. integration.test.js

**Propósito**: Pruebas de integración entre diferentes módulos del sistema.

**Funcionalidades Cubiertas**:

- ✅ Flujo completo de agendamiento
- ✅ Integración entre sistema principal y administrativo
- ✅ Persistencia de datos entre sesiones
- ✅ Validación cruzada de datos
- ✅ Flujo de datos completo
- ✅ Compatibilidad entre navegadores
- ✅ Recuperación ante fallos

**Casos de Prueba Destacados**:

```javascript
describe("Flujo Completo de Agendamiento", () => {
  test("debe completar el flujo de agendamiento desde formulario rápido hasta confirmación", () => {
    // Prueba el flujo completo del usuario
  });
});
```

## 🛠️ Utilidades de Prueba

### test-helpers.js

Contiene funciones helper para simplificar la escritura de pruebas:

```javascript
// Crear datos de prueba
const appointment = createTestAppointment({
  firstName: "Juan",
  lastName: "Pérez",
});

// Configurar DOM mock
const mockElements = setupMockDOM();

// Simular selección de fecha
simulateDateSelection("2024-01-15", system);

// Verificar persistencia
const exists = verifyAppointmentExists("2024-01-15", "09:00", {
  firstName: "Juan",
});
```

### Funciones Helper Disponibles

- `createTestAppointment(overrides)` - Crea datos de cita de prueba
- `createTestPatient(overrides)` - Crea datos de paciente de prueba
- `createTestDoctor(overrides)` - Crea datos de doctor de prueba
- `setupMockDOM(options)` - Configura DOM simulado
- `setupMockAppointments(appointments)` - Configura citas en localStorage
- `cleanupTestEnvironment()` - Limpia entorno de pruebas
- `simulateDateSelection(date, system)` - Simula selección de fecha
- `simulateTimeSelection(time, system)` - Simula selección de hora
- `fillForm(formData, formType)` - Rellena formularios
- `verifyAppointmentExists(date, time, expectedData)` - Verifica existencia de cita
- `generateTestDate(daysFromNow)` - Genera fechas de prueba

## ✅ Mejores Prácticas

### 1. Estructura de Pruebas

```javascript
describe("Nombre del Módulo", () => {
  let system;
  let mockElements;

  beforeEach(() => {
    cleanupTestEnvironment();
    mockElements = setupMockDOM();
    system = new SystemClass();
  });

  afterEach(() => {
    cleanupTestEnvironment();
  });

  describe("Funcionalidad Específica", () => {
    test("debe hacer algo específico", () => {
      // Arrange
      const input = "valor de prueba";

      // Act
      const result = system.method(input);

      // Assert
      expect(result).toBe("resultado esperado");
    });
  });
});
```

### 2. Nomenclatura de Pruebas

- **Describe**: Usar nombres descriptivos del módulo/funcionalidad
- **Test**: Usar "debe + verbo + descripción específica"
- **Variables**: Usar nombres descriptivos (`testAppointment`, `mockElements`)

### 3. Organización de Casos

```javascript
describe("Validación de Campos", () => {
  test("debe validar emails correctamente", () => {
    /* ... */
  });
  test("debe validar números de teléfono correctamente", () => {
    /* ... */
  });
  test("debe validar nombres correctamente", () => {
    /* ... */
  });
});
```

### 4. Uso de Mocks

```javascript
// Mock de funciones externas
const consoleSpy = jest.spyOn(console, "log");
const animeSpy = jest.spyOn(global, "anime");

// Verificar llamadas
expect(consoleSpy).toHaveBeenCalledWith("[INFO] Mensaje esperado");
expect(animeSpy).toHaveBeenCalledWith(
  expect.objectContaining({
    targets: element,
    duration: 500,
  })
);
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Error de DOM no disponible

```
ReferenceError: document is not defined
```

**Solución**: Verificar que `testEnvironment` esté configurado como `jsdom` en Jest.

#### 2. Error de localStorage

```
ReferenceError: localStorage is not defined
```

**Solución**: El archivo `setup.js` incluye mocks de localStorage. Verificar que esté siendo cargado.

#### 3. Error de anime.js

```
ReferenceError: anime is not defined
```

**Solución**: El archivo `setup.js` incluye mock de anime.js. Verificar configuración.

#### 4. Pruebas lentas

**Solución**:

- Usar `jest.clearAllMocks()` en `beforeEach`
- Limpiar DOM completamente en `afterEach`
- Evitar operaciones síncronas innecesarias

### Debug de Pruebas

```bash
# Ejecutar una prueba específica con debug
npm test -- --testNamePattern="nombre específico" --verbose

# Ejecutar con Node debugger
node --inspect-brk node_modules/.bin/jest --runInBand

# Ejecutar con logs detallados
npm test -- --verbose --no-coverage
```

### Verificación de Configuración

```bash
# Verificar configuración de Jest
npm test -- --showConfig

# Verificar entorno de pruebas
npm test -- --testEnvironment=jsdom --verbose
```

## 📈 Métricas de Calidad

### Cobertura Actual

- **DentalAppointmentSystem**: ~85% cobertura
- **AdminSystem**: ~80% cobertura
- **AnimationController**: ~75% cobertura
- **Integration Tests**: ~90% cobertura

### Objetivos de Calidad

- ✅ Cobertura mínima del 70%
- ✅ Todas las funciones críticas probadas
- ✅ Casos de error cubiertos
- ✅ Pruebas de integración completas
- ✅ Documentación actualizada

## 🔄 Mantenimiento

### Actualización de Pruebas

1. **Al agregar nuevas funcionalidades**:

   - Crear pruebas para nuevas funciones
   - Actualizar mocks si es necesario
   - Verificar cobertura

2. **Al modificar funcionalidades existentes**:

   - Actualizar pruebas relacionadas
   - Verificar que todas las pruebas pasen
   - Actualizar documentación

3. **Al refactorizar código**:
   - Mantener pruebas existentes
   - Actualizar nombres si es necesario
   - Verificar que la funcionalidad se mantenga

### Revisión Periódica

- **Semanal**: Ejecutar todas las pruebas
- **Mensual**: Revisar cobertura y calidad
- **Por release**: Actualizar documentación

---

## 📞 Soporte

Para preguntas sobre las pruebas o reportar problemas:

1. Revisar este README
2. Verificar configuración de Jest
3. Ejecutar pruebas con `--verbose` para más detalles
4. Consultar logs de error específicos

**¡Las pruebas son la base de un código confiable y mantenible!** 🚀
