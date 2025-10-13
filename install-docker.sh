#!/bin/bash

# =============================================================================
# SCRIPT DE INSTALACIÓN DE DOCKER PARA SISTEMA DE CITAS ODONTOLÓGICAS
# =============================================================================
# Este script instala Docker y Docker Compose en diferentes sistemas operativos
# Compatible con Ubuntu, CentOS, macOS y Windows (WSL)
# =============================================================================

set -e  # Salir si hay algún error

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir mensajes con colores
print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Función para detectar el sistema operativo
detect_os() {
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        if [ -f /etc/os-release ]; then
            . /etc/os-release
            OS=$ID
            OS_VERSION=$VERSION_ID
        else
            print_error "No se pudo detectar el sistema operativo"
            exit 1
        fi
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        OS="macos"
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]]; then
        OS="windows"
    else
        print_error "Sistema operativo no soportado: $OSTYPE"
        exit 1
    fi
    
    print_message "Sistema operativo detectado: $OS"
}

# Función para verificar si Docker ya está instalado
check_docker_installed() {
    if command -v docker &> /dev/null; then
        DOCKER_VERSION=$(docker --version | cut -d' ' -f3 | cut -d',' -f1)
        print_success "Docker ya está instalado: versión $DOCKER_VERSION"
        return 0
    else
        print_message "Docker no está instalado"
        return 1
    fi
}

# Función para verificar si Docker Compose ya está instalado
check_docker_compose_installed() {
    if command -v docker-compose &> /dev/null; then
        COMPOSE_VERSION=$(docker-compose --version | cut -d' ' -f3 | cut -d',' -f1)
        print_success "Docker Compose ya está instalado: versión $COMPOSE_VERSION"
        return 0
    else
        print_message "Docker Compose no está instalado"
        return 1
    fi
}

# Función para instalar Docker en Ubuntu/Debian
install_docker_ubuntu() {
    print_message "Instalando Docker en Ubuntu/Debian..."
    
    # Actualizar paquetes
    sudo apt-get update
    
    # Instalar dependencias
    sudo apt-get install -y \
        apt-transport-https \
        ca-certificates \
        curl \
        gnupg \
        lsb-release
    
    # Agregar clave GPG oficial de Docker
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
    
    # Agregar repositorio de Docker
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
    
    # Actualizar paquetes
    sudo apt-get update
    
    # Instalar Docker
    sudo apt-get install -y docker-ce docker-ce-cli containerd.io
    
    # Agregar usuario al grupo docker
    sudo usermod -aG docker $USER
    
    print_success "Docker instalado correctamente en Ubuntu/Debian"
}

# Función para instalar Docker en CentOS/RHEL
install_docker_centos() {
    print_message "Instalando Docker en CentOS/RHEL..."
    
    # Instalar dependencias
    sudo yum install -y yum-utils
    
    # Agregar repositorio de Docker
    sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
    
    # Instalar Docker
    sudo yum install -y docker-ce docker-ce-cli containerd.io
    
    # Iniciar y habilitar Docker
    sudo systemctl start docker
    sudo systemctl enable docker
    
    # Agregar usuario al grupo docker
    sudo usermod -aG docker $USER
    
    print_success "Docker instalado correctamente en CentOS/RHEL"
}

# Función para instalar Docker en macOS
install_docker_macos() {
    print_message "Instalando Docker en macOS..."
    
    # Verificar si Homebrew está instalado
    if ! command -v brew &> /dev/null; then
        print_error "Homebrew no está instalado. Instálalo primero desde https://brew.sh/"
        exit 1
    fi
    
    # Instalar Docker Desktop
    brew install --cask docker
    
    print_success "Docker Desktop instalado. Necesitas abrir la aplicación Docker Desktop desde Applications."
    print_warning "Después de abrir Docker Desktop, ejecuta este script nuevamente para continuar."
}

# Función para instalar Docker Compose
install_docker_compose() {
    print_message "Instalando Docker Compose..."
    
    # Descargar la última versión de Docker Compose
    COMPOSE_VERSION=$(curl -s https://api.github.com/repos/docker/compose/releases/latest | grep 'tag_name' | cut -d\" -f4)
    
    # Descargar e instalar Docker Compose
    sudo curl -L "https://github.com/docker/compose/releases/download/${COMPOSE_VERSION}/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    
    # Hacer ejecutable
    sudo chmod +x /usr/local/bin/docker-compose
    
    # Crear enlace simbólico
    sudo ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
    
    print_success "Docker Compose instalado correctamente"
}

# Función para verificar la instalación
verify_installation() {
    print_message "Verificando la instalación..."
    
    # Verificar Docker
    if docker --version &> /dev/null; then
        DOCKER_VERSION=$(docker --version)
        print_success "Docker: $DOCKER_VERSION"
    else
        print_error "Docker no se instaló correctamente"
        exit 1
    fi
    
    # Verificar Docker Compose
    if docker-compose --version &> /dev/null; then
        COMPOSE_VERSION=$(docker-compose --version)
        print_success "Docker Compose: $COMPOSE_VERSION"
    else
        print_error "Docker Compose no se instaló correctamente"
        exit 1
    fi
    
    # Verificar que Docker daemon esté funcionando
    if docker info &> /dev/null; then
        print_success "Docker daemon está funcionando"
    else
        print_warning "Docker daemon no está funcionando. Intenta iniciarlo:"
        print_warning "sudo systemctl start docker"
    fi
}

# Función para mostrar instrucciones post-instalación
show_post_install_instructions() {
    print_success "¡Instalación completada!"
    echo
    print_message "Instrucciones post-instalación:"
    echo
    echo "1. Si eres usuario de Linux, cierra sesión y vuelve a iniciar sesión"
    echo "   para que los cambios de grupo docker tomen efecto."
    echo
    echo "2. Verifica que Docker funciona:"
    echo "   docker --version"
    echo "   docker-compose --version"
    echo
    echo "3. Prueba Docker con un contenedor simple:"
    echo "   docker run hello-world"
    echo
    echo "4. Para tu proyecto de citas odontológicas:"
    echo "   npm run docker:build"
    echo "   npm run docker:run"
    echo
    print_message "¡Docker está listo para usar!"
}

# Función principal
main() {
    echo "============================================================================="
    echo "🐳 INSTALADOR DE DOCKER PARA SISTEMA DE CITAS ODONTOLÓGICAS"
    echo "============================================================================="
    echo
    
    # Detectar sistema operativo
    detect_os
    
    # Verificar si Docker ya está instalado
    if check_docker_installed; then
        DOCKER_INSTALLED=true
    else
        DOCKER_INSTALLED=false
    fi
    
    # Verificar si Docker Compose ya está instalado
    if check_docker_compose_installed; then
        COMPOSE_INSTALLED=true
    else
        COMPOSE_INSTALLED=false
    fi
    
    # Si ambos están instalados, mostrar mensaje y salir
    if [ "$DOCKER_INSTALLED" = true ] && [ "$COMPOSE_INSTALLED" = true ]; then
        print_success "Docker y Docker Compose ya están instalados y funcionando"
        verify_installation
        exit 0
    fi
    
    # Instalar Docker según el sistema operativo
    if [ "$DOCKER_INSTALLED" = false ]; then
        case $OS in
            "ubuntu"|"debian")
                install_docker_ubuntu
                ;;
            "centos"|"rhel"|"fedora")
                install_docker_centos
                ;;
            "macos")
                install_docker_macos
                ;;
            "windows")
                print_error "Para Windows, instala Docker Desktop desde: https://www.docker.com/products/docker-desktop"
                exit 1
                ;;
            *)
                print_error "Sistema operativo no soportado: $OS"
                exit 1
                ;;
        esac
    fi
    
    # Instalar Docker Compose si no está instalado
    if [ "$COMPOSE_INSTALLED" = false ]; then
        install_docker_compose
    fi
    
    # Verificar instalación
    verify_installation
    
    # Mostrar instrucciones post-instalación
    show_post_install_instructions
}

# Ejecutar función principal
main "$@"
