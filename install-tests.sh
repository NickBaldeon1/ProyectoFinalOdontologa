#!/bin/bash

# Script de instalación para el sistema de pruebas
# Sistema de Citas Odontológicas

echo "🚀 Instalando sistema de pruebas para el Sistema de Citas Odontológicas..."
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js desde https://nodejs.org/"
    exit 1
fi

# Verificar versión de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Se requiere Node.js versión 14 o superior. Versión actual: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"

# Verificar si npm está disponible
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está disponible"
    exit 1
fi

echo "✅ npm $(npm -v) detectado"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias de desarrollo..."
npm install --save-dev jest@^29.7.0 jest-environment-jsdom@^29.7.0 eslint@^8.55.0 eslint-config-standard@^17.1.0 eslint-plugin-import@^2.29.0 eslint-plugin-n@^16.6.0 eslint-plugin-promise@^6.1.0

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

echo ""

# Verificar estructura de directorios
echo "📁 Verificando estructura de directorios..."

if [ ! -d "tests" ]; then
    echo "❌ Directorio 'tests' no encontrado"
    exit 1
fi

if [ ! -f "tests/setup.js" ]; then
    echo "❌ Archivo 'tests/setup.js' no encontrado"
    exit 1
fi

if [ ! -f "tests/utils/test-helpers.js" ]; then
    echo "❌ Archivo 'tests/utils/test-helpers.js' no encontrado"
    exit 1
fi

echo "✅ Estructura de directorios verificada"
echo ""

# Ejecutar pruebas para verificar instalación
echo "🧪 Ejecutando pruebas para verificar instalación..."
npm test -- --passWithNoTests

if [ $? -eq 0 ]; then
    echo "✅ Pruebas ejecutadas correctamente"
else
    echo "❌ Error al ejecutar pruebas"
    echo "💡 Revisa la configuración de Jest y los archivos de prueba"
    exit 1
fi

echo ""

# Ejecutar linting
echo "🔍 Ejecutando linting..."
npm run lint

if [ $? -eq 0 ]; then
    echo "✅ Linting completado sin errores"
else
    echo "⚠️  Se encontraron problemas de linting"
    echo "💡 Ejecuta 'npm run lint:fix' para corregir automáticamente"
fi

echo ""

# Mostrar resumen
echo "🎉 ¡Instalación completada exitosamente!"
echo ""
echo "📋 Comandos disponibles:"
echo "  npm test              - Ejecutar todas las pruebas"
echo "  npm run test:watch    - Ejecutar pruebas en modo watch"
echo "  npm run test:coverage - Ejecutar pruebas con cobertura"
echo "  npm run test:ci       - Ejecutar pruebas para CI/CD"
echo "  npm run lint          - Ejecutar linting"
echo "  npm run lint:fix      - Corregir problemas de linting"
echo ""
echo "📚 Documentación:"
echo "  tests/README.md       - Documentación completa de pruebas"
echo "  coverage/lcov-report/index.html - Reporte de cobertura (después de npm run test:coverage)"
echo ""
echo "🚀 ¡El sistema de pruebas está listo para usar!"
