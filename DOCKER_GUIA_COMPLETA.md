# 🐳 Guía Completa de Docker - Sistema de Citas Odontológicas

## 🎯 ¿Qué es Docker y Por Qué Usarlo?

Docker es una plataforma que permite **empaquetar aplicaciones** en contenedores ligeros y portátiles. Es como una "caja mágica" que contiene todo lo que tu aplicación necesita para funcionar.

### 🚀 **Ventajas de Usar Docker:**

- ✅ **Consistencia**: Tu aplicación funciona igual en cualquier máquina
- ✅ **Portabilidad**: Fácil de mover entre diferentes entornos
- ✅ **Aislamiento**: No interfiere con otros programas
- ✅ **Escalabilidad**: Fácil de replicar y escalar
- ✅ **Despliegue Rápido**: Un solo comando para ejecutar todo

---

## 📁 Archivos de Docker Creados

### 🐳 **Archivos Principales:**

| Archivo              | Propósito                       | Cuándo Usarlo                 |
| -------------------- | ------------------------------- | ----------------------------- |
| `Dockerfile`         | Receta para construir la imagen | Construcción de la aplicación |
| `.dockerignore`      | Archivos a excluir              | Optimización de la imagen     |
| `docker-compose.yml` | Configuración de servicios      | Despliegue completo           |
| `nginx.conf`         | Configuración del servidor web  | Producción con Nginx          |

---

## 🔧 Configuración del Dockerfile

### 📋 **Estructura del Dockerfile:**

```dockerfile
# 1. Imagen base
FROM node:18-alpine

# 2. Metadatos
LABEL maintainer="Tu Nombre"
LABEL version="1.0.0"

# 3. Variables de entorno
ENV NODE_ENV=production
ENV PORT=8080

# 4. Instalación de herramientas
RUN apk add --no-cache bash curl git

# 5. Configuración de usuario
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# 6. Directorio de trabajo
WORKDIR /app

# 7. Instalación de dependencias
COPY package*.json ./
RUN npm ci --only=production

# 8. Copia del código
COPY . .

# 9. Permisos y usuario
RUN chown -R nodejs:nodejs /app
USER nodejs

# 10. Puerto y comando
EXPOSE 8080
CMD ["npm", "run", "serve"]
```

### 🎯 **Explicación de Cada Sección:**

#### 1. **Imagen Base**

```dockerfile
FROM node:18-alpine
```

- **¿Qué hace?**: Usa Node.js 18 en una versión ligera de Linux
- **¿Por qué Alpine?**: Es más pequeña y segura

#### 2. **Metadatos**

```dockerfile
LABEL maintainer="Tu Nombre"
LABEL version="1.0.0"
```

- **¿Qué hace?**: Información sobre la imagen
- **¿Para qué?**: Identificación y documentación

#### 3. **Variables de Entorno**

```dockerfile
ENV NODE_ENV=production
ENV PORT=8080
```

- **¿Qué hace?**: Define configuraciones del sistema
- **¿Para qué?**: Controlar el comportamiento de la aplicación

#### 4. **Instalación de Herramientas**

```dockerfile
RUN apk add --no-cache bash curl git
```

- **¿Qué hace?**: Instala herramientas necesarias
- **¿Por qué?**: Para debugging y funcionalidades adicionales

#### 5. **Configuración de Usuario**

```dockerfile
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001
```

- **¿Qué hace?**: Crea un usuario no-root
- **¿Por qué?**: Seguridad - evita ejecutar como administrador

#### 6. **Directorio de Trabajo**

```dockerfile
WORKDIR /app
```

- **¿Qué hace?**: Establece el directorio donde trabajará la aplicación
- **¿Para qué?**: Organización y consistencia

#### 7. **Instalación de Dependencias**

```dockerfile
COPY package*.json ./
RUN npm ci --only=production
```

- **¿Qué hace?**: Instala solo las dependencias necesarias
- **¿Por qué?**: Reduce el tamaño de la imagen

#### 8. **Copia del Código**

```dockerfile
COPY . .
```

- **¿Qué hace?**: Copia todo el código fuente
- **¿Cuándo?**: Después de instalar dependencias (para aprovechar caché)

#### 9. **Permisos y Usuario**

```dockerfile
RUN chown -R nodejs:nodejs /app
USER nodejs
```

- **¿Qué hace?**: Cambia la propiedad de archivos y usuario
- **¿Por qué?**: Seguridad y permisos correctos

#### 10. **Puerto y Comando**

```dockerfile
EXPOSE 8080
CMD ["npm", "run", "serve"]
```

- **¿Qué hace?**: Expone el puerto y define el comando de inicio
- **¿Para qué?**: Configuración de red y ejecución

---

## 🚀 Comandos de Docker

### 📦 **Comandos Básicos:**

#### 🔨 **Construir la Imagen**

```bash
# Construir la imagen
docker build -t odontologa-app .

# Construir con nombre específico
docker build -t mi-clinica-dental:1.0.0 .

# Construir sin caché
docker build --no-cache -t odontologa-app .
```

#### 🏃 **Ejecutar el Contenedor**

```bash
# Ejecutar en segundo plano
docker run -d -p 8080:8080 --name odontologa-app odontologa-app

# Ejecutar en primer plano
docker run -p 8080:8080 odontologa-app

# Ejecutar con variables de entorno
docker run -p 8080:8080 -e NODE_ENV=development odontologa-app
```

#### 📊 **Gestionar Contenedores**

```bash
# Ver contenedores en ejecución
docker ps

# Ver todos los contenedores
docker ps -a

# Detener un contenedor
docker stop odontologa-app

# Iniciar un contenedor
docker start odontologa-app

# Eliminar un contenedor
docker rm odontologa-app
```

#### 🖼️ **Gestionar Imágenes**

```bash
# Ver imágenes
docker images

# Eliminar una imagen
docker rmi odontologa-app

# Eliminar imágenes no utilizadas
docker image prune
```

### 📋 **Comandos de Debugging:**

```bash
# Ver logs del contenedor
docker logs odontologa-app

# Seguir logs en tiempo real
docker logs -f odontologa-app

# Ejecutar comando en el contenedor
docker exec -it odontologa-app bash

# Inspeccionar el contenedor
docker inspect odontologa-app
```

---

## 🐙 Docker Compose

### 📋 **¿Qué es Docker Compose?**

Docker Compose es una herramienta para definir y ejecutar aplicaciones Docker de múltiples contenedores. Es como un "director de orquesta" que coordina varios servicios.

### 🔧 **Configuración del docker-compose.yml:**

```yaml
version: "3.8"

services:
  odontologa-app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - NODE_ENV=production
    networks:
      - odontologa-network

networks:
  odontologa-network:
    driver: bridge
```

### 🚀 **Comandos de Docker Compose:**

```bash
# Levantar todos los servicios
docker-compose up

# Levantar en segundo plano
docker-compose up -d

# Construir y levantar
docker-compose up --build

# Detener servicios
docker-compose down

# Ver logs
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs odontologa-app
```

---

## 🎯 Scripts de NPM para Docker

### 📦 **Scripts Disponibles:**

```json
{
  "scripts": {
    "docker:build": "docker build -t odontologa-app .",
    "docker:run": "docker run -p 8080:8080 odontologa-app",
    "docker:stop": "docker stop odontologa-app",
    "docker:logs": "docker logs odontologa-app",
    "docker:clean": "docker rmi odontologa-app",
    "docker:compose:up": "docker-compose up -d",
    "docker:compose:down": "docker-compose down",
    "docker:compose:logs": "docker-compose logs -f",
    "docker:compose:build": "docker-compose build",
    "docker:test": "docker-compose --profile testing up --build"
  }
}
```

### 🎯 **Cómo Usar los Scripts:**

```bash
# Construir la imagen
npm run docker:build

# Ejecutar la aplicación
npm run docker:run

# Levantar con Docker Compose
npm run docker:compose:up

# Ver logs
npm run docker:compose:logs

# Ejecutar pruebas en Docker
npm run docker:test
```

---

## 🌐 Configuración de Nginx

### 🎯 **¿Por Qué Nginx?**

Nginx es un servidor web de alto rendimiento que:

- ✅ Sirve archivos estáticos muy rápido
- ✅ Maneja muchas conexiones simultáneas
- ✅ Proporciona compresión y caché
- ✅ Mejora la seguridad

### 🔧 **Características de la Configuración:**

#### 📊 **Compresión Gzip**

```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css application/javascript;
```

#### 🛡️ **Configuración de Seguridad**

```nginx
add_header X-Frame-Options DENY;
add_header X-Content-Type-Options nosniff;
add_header X-XSS-Protection "1; mode=block";
```

#### ⚡ **Configuración de Caché**

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## 🚀 Guía de Despliegue

### 📋 **Pasos para Desplegar:**

#### 1. **Preparación**

```bash
# Asegúrate de tener Docker instalado
docker --version
docker-compose --version
```

#### 2. **Construcción**

```bash
# Construir la imagen
npm run docker:build

# Verificar que se creó
docker images | grep odontologa-app
```

#### 3. **Ejecución**

```bash
# Ejecutar la aplicación
npm run docker:run

# O usar Docker Compose
npm run docker:compose:up
```

#### 4. **Verificación**

```bash
# Verificar que está funcionando
curl http://localhost:8080

# Ver logs
npm run docker:compose:logs
```

#### 5. **Testing**

```bash
# Ejecutar pruebas en Docker
npm run docker:test
```

---

## 🔧 Configuraciones Avanzadas

### 🌐 **Variables de Entorno**

```bash
# Crear archivo .env
echo "NODE_ENV=production" > .env
echo "PORT=8080" >> .env
echo "APP_NAME=Clínica Dental Premium" >> .env
```

### 🔒 **Configuración SSL (HTTPS)**

```bash
# Crear certificados SSL
mkdir ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout ssl/key.pem -out ssl/cert.pem
```

### 📊 **Monitoreo y Logs**

```bash
# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f odontologa-app

# Ver estadísticas del contenedor
docker stats odontologa-app
```

---

## 🆘 Troubleshooting

### ❓ **Problemas Comunes:**

#### 🐳 **Error: "Cannot connect to Docker daemon"**

```bash
# Solución: Iniciar Docker
sudo systemctl start docker
# O en Windows/Mac: Abrir Docker Desktop
```

#### 🔌 **Error: "Port already in use"**

```bash
# Solución: Cambiar puerto
docker run -p 8081:8080 odontologa-app
# O detener el proceso que usa el puerto
```

#### 📦 **Error: "Image not found"**

```bash
# Solución: Construir la imagen primero
npm run docker:build
```

#### 🔍 **Error: "Permission denied"**

```bash
# Solución: Usar sudo (Linux) o ejecutar como administrador (Windows)
sudo docker build -t odontologa-app .
```

### 🔧 **Comandos de Diagnóstico:**

```bash
# Ver estado del sistema Docker
docker system df

# Limpiar recursos no utilizados
docker system prune

# Ver información detallada del contenedor
docker inspect odontologa-app

# Ver logs del sistema Docker
journalctl -u docker.service
```

---

## 📚 Recursos Adicionales

### 🔗 **Enlaces Útiles:**

- [Documentación oficial de Docker](https://docs.docker.com/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Nginx documentation](https://nginx.org/en/docs/)
- [Docker Hub](https://hub.docker.com/)

### 📖 **Libros Recomendados:**

- "Docker: Up & Running" - Karl Matthias
- "Docker in Action" - Jeff Nickoloff
- "The Docker Handbook" - Farhan Hasin Chowdhury

---

## 🎉 ¡Felicidades!

Si has llegado hasta aquí, ya tienes una **configuración completa de Docker** para tu sistema de citas odontológicas.

### 🏆 **Lo que Has Logrado:**

- ✅ Configuración completa de Docker
- ✅ Docker Compose para servicios múltiples
- ✅ Configuración de Nginx para producción
- ✅ Scripts automatizados para facilitar el uso
- ✅ Documentación completa y detallada

### 🚀 **Próximos Pasos:**

1. **Instala Docker** en tu sistema
2. **Construye la imagen**: `npm run docker:build`
3. **Ejecuta la aplicación**: `npm run docker:run`
4. **Prueba en producción**: `npm run docker:compose:up`
5. **Monitorea**: `npm run docker:compose:logs`

---

**¡Tu sistema de citas odontológicas ahora es completamente portátil y fácil de desplegar!** 🐳✨

_Recuerda: Docker hace que el despliegue sea tan fácil como ejecutar un comando._
