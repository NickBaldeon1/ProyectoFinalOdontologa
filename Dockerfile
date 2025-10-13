# =============================================================================
# DOCKERFILE PARA SISTEMA DE CITAS ODONTOLÓGICAS
# =============================================================================
# Este Dockerfile crea una imagen Docker para el sistema de citas odontológicas
# Incluye servidor web, Node.js para testing y todas las dependencias necesarias
# =============================================================================

# Usar Node.js 18 como imagen base (versión LTS estable)
# Alpine es una versión ligera de Linux para reducir el tamaño de la imagen
FROM node:18-alpine

# =============================================================================
# METADATOS DE LA IMAGEN
# =============================================================================
LABEL maintainer="Tu Nombre <tu.email@ejemplo.com>"
LABEL version="1.0.0"
LABEL description="Sistema de Citas Odontológicas - Clínica Dental Keydent"
LABEL org.opencontainers.image.source="https://github.com/tu-usuario/odontologa"

# =============================================================================
# VARIABLES DE ENTORNO
# =============================================================================
# Definir variables que se usarán durante la construcción y ejecución
ENV NODE_ENV=production
ENV PORT=8080
ENV WORKDIR=/app

# =============================================================================
# CONFIGURACIÓN DEL SISTEMA
# =============================================================================
# Instalar herramientas necesarias para el sistema
RUN apk add --no-cache \
  # Herramientas básicas
  bash \
  curl \
  # Herramientas para desarrollo y testing
  git \
  # Herramientas para procesar archivos
  unzip \
  # Limpiar caché para reducir tamaño
  && rm -rf /var/cache/apk/*

# =============================================================================
# CONFIGURACIÓN DEL USUARIO
# =============================================================================
# Crear un usuario no-root para mayor seguridad
RUN addgroup -g 1001 -S nodejs && \
  adduser -S nodejs -u 1001

# =============================================================================
# CONFIGURACIÓN DEL DIRECTORIO DE TRABAJO
# =============================================================================
# Crear y establecer el directorio de trabajo
WORKDIR ${WORKDIR}

# =============================================================================
# INSTALACIÓN DE DEPENDENCIAS
# =============================================================================
# Copiar archivos de dependencias primero (para aprovechar cache de Docker)
COPY package*.json ./

# Instalar dependencias
RUN npm install && \
  # Limpiar caché de npm para reducir tamaño
  npm cache clean --force

# =============================================================================
# COPIA DEL CÓDIGO FUENTE
# =============================================================================
# Copiar todo el código fuente
COPY . .

# =============================================================================
# CONFIGURACIÓN DE PERMISOS
# =============================================================================
# Cambiar propietario de todos los archivos al usuario nodejs
RUN chown -R nodejs:nodejs ${WORKDIR}

# Cambiar al usuario nodejs para mayor seguridad
USER nodejs

# =============================================================================
# CONFIGURACIÓN DEL PUERTO
# =============================================================================
# Exponer el puerto que usará la aplicación
EXPOSE ${PORT}

# =============================================================================
# CONFIGURACIÓN DE HEALTH CHECK
# =============================================================================
# Verificar que la aplicación esté funcionando correctamente
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:${PORT}/index.html || exit 1

# =============================================================================
# COMANDO POR DEFECTO
# =============================================================================
# Comando que se ejecutará cuando se inicie el contenedor
CMD ["npm", "run", "serve"]
