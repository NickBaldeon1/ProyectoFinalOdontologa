# 🐳 Docker - Sistema de Citas Odontológicas

## 🚀 Inicio Rápido

### 📋 **Prerrequisitos:**

- Docker instalado
- Docker Compose instalado
- Node.js y npm (para desarrollo local)

### ⚡ **Comandos Rápidos:**

```bash
# Instalar Docker (si no lo tienes)
./install-docker.sh

# Construir y ejecutar
npm run docker:build
npm run docker:run

# O usar Docker Compose
npm run docker:compose:up

# Ver logs
npm run docker:compose:logs

# Detener
npm run docker:compose:down
```

---

## 📁 Estructura de Archivos Docker

```
📦 Proyecto
├── 🐳 Dockerfile                    ← Configuración principal
├── 🐳 docker-compose.yml            ← Configuración de producción
├── 🐳 docker-compose.dev.yml        ← Configuración de desarrollo
├── 🐳 .dockerignore                 ← Archivos a excluir
├── 🐳 nginx.conf                    ← Configuración Nginx (producción)
├── 🐳 nginx-dev.conf                ← Configuración Nginx (desarrollo)
├── 🐳 install-docker.sh             ← Script de instalación
├── 📚 DOCKER_GUIA_COMPLETA.md       ← Guía detallada
└── 📚 DOCKER_README.md              ← Este archivo
```

---

## 🎯 Configuraciones Disponibles

### 🏭 **Producción**

```bash
# Usar configuración de producción
docker-compose up -d
```

### 🛠️ **Desarrollo**

```bash
# Usar configuración de desarrollo
docker-compose -f docker-compose.dev.yml up -d
```

### 🧪 **Testing**

```bash
# Ejecutar pruebas en Docker
docker-compose --profile testing up --build
```

---

## 🔧 Scripts de NPM

| Script                 | Comando                                       | Descripción           |
| ---------------------- | --------------------------------------------- | --------------------- |
| `docker:build`         | `docker build -t odontologa-app .`            | Construir imagen      |
| `docker:run`           | `docker run -p 8080:8080 odontologa-app`      | Ejecutar contenedor   |
| `docker:stop`          | `docker stop odontologa-app`                  | Detener contenedor    |
| `docker:logs`          | `docker logs odontologa-app`                  | Ver logs              |
| `docker:clean`         | `docker rmi odontologa-app`                   | Limpiar imagen        |
| `docker:compose:up`    | `docker-compose up -d`                        | Levantar servicios    |
| `docker:compose:down`  | `docker-compose down`                         | Detener servicios     |
| `docker:compose:logs`  | `docker-compose logs -f`                      | Ver logs de servicios |
| `docker:compose:build` | `docker-compose build`                        | Construir servicios   |
| `docker:test`          | `docker-compose --profile testing up --build` | Ejecutar pruebas      |

---

## 🌐 Puertos

| Servicio             | Puerto | Descripción                       |
| -------------------- | ------ | --------------------------------- |
| Aplicación Principal | 8080   | Puerto principal de la aplicación |
| Nginx                | 80     | Servidor web (producción)         |
| Nginx (Dev)          | 8082   | Servidor web (desarrollo)         |
| Debug                | 9229   | Puerto para debugging Node.js     |

---

## 🚀 Guías de Uso

### 📖 **Para Principiantes:**

1. Lee: `DOCKER_GUIA_COMPLETA.md`
2. Instala: `./install-docker.sh`
3. Ejecuta: `npm run docker:run`

### 🔧 **Para Desarrolladores:**

1. Configuración: `docker-compose.dev.yml`
2. Desarrollo: `docker-compose -f docker-compose.dev.yml up`
3. Testing: `npm run docker:test`

### 🏭 **Para Producción:**

1. Configuración: `docker-compose.yml`
2. Despliegue: `docker-compose up -d`
3. Monitoreo: `docker-compose logs -f`

---

## 🆘 Troubleshooting

### ❓ **Problemas Comunes:**

#### 🐳 **Docker no está instalado**

```bash
# Solución: Instalar Docker
./install-docker.sh
```

#### 🔌 **Puerto en uso**

```bash
# Solución: Cambiar puerto
docker run -p 8081:8080 odontologa-app
```

#### 📦 **Imagen no encontrada**

```bash
# Solución: Construir imagen
npm run docker:build
```

#### 🔍 **Permisos denegados**

```bash
# Solución: Usar sudo (Linux)
sudo docker build -t odontologa-app .
```

### 🔧 **Comandos de Diagnóstico:**

```bash
# Ver estado de contenedores
docker ps

# Ver logs
docker logs odontologa-app

# Ver información del sistema
docker system df

# Limpiar recursos
docker system prune
```

---

## 📚 Documentación Adicional

- 📖 **Guía Completa**: `DOCKER_GUIA_COMPLETA.md`
- 🐳 **Dockerfile**: `Dockerfile`
- 🐙 **Docker Compose**: `docker-compose.yml`
- 🌐 **Nginx**: `nginx.conf`
- 🛠️ **Desarrollo**: `docker-compose.dev.yml`

---

## 🎉 ¡Listo!

Tu sistema de citas odontológicas ahora es completamente **portátil y fácil de desplegar** con Docker.

### 🏆 **Beneficios:**

- ✅ **Consistencia**: Funciona igual en cualquier máquina
- ✅ **Portabilidad**: Fácil de mover entre entornos
- ✅ **Escalabilidad**: Fácil de replicar y escalar
- ✅ **Despliegue Rápido**: Un solo comando para ejecutar todo

---

**¡Docker hace que el despliegue sea tan fácil como ejecutar un comando!** 🐳✨
