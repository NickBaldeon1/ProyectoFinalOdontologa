/**
 * Pruebas unitarias para AnimationController
 * 
 * Este archivo contiene todas las pruebas para el controlador de animaciones,
 * incluyendo partículas, efectos de scroll, formularios y utilidades de animación.
 */

const {
  createTestElement,
  cleanupTestEnvironment,
  simulateEvent
} = require('./utils/test-helpers');

// Mock de anime.js para las pruebas
global.anime = jest.fn(() => ({
  targets: jest.fn(),
  duration: jest.fn(),
  easing: jest.fn(),
  delay: jest.fn(),
  stagger: jest.fn(),
  complete: jest.fn(),
  loop: jest.fn(),
  direction: jest.fn(),
  return: global.anime
}));

// Mock de requestAnimationFrame
global.requestAnimationFrame = jest.fn((callback) => {
  setTimeout(callback, 16);
  return 1;
});

global.cancelAnimationFrame = jest.fn();

// Importar la clase AnimationController (simulada para el entorno de pruebas)
class AnimationController {
  constructor() {
    this.particles = [];
    this.canvas = null;
    this.ctx = null;
    this.animationId = null;
    
    this.init();
  }
  
  init() {
    this.setupParticleSystem();
    this.setupScrollAnimations();
    this.setupFormAnimations();
    this.setupHoverEffects();
    this.startParticleAnimation();
  }
  
  setupParticleSystem() {
    // Create canvas for particles
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '-1';
    
    container.appendChild(this.canvas);
    
    // Set canvas size
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    
    // Create initial particles
    this.createParticles();
  }
  
  resizeCanvas() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  }
  
  createParticles() {
    const particleCount = Math.min(50, Math.floor(window.innerWidth / 30));
    
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: `rgba(52, 152, 219, ${Math.random() * 0.5 + 0.2})`
      });
    }
  }
  
  startParticleAnimation() {
    const animate = () => {
      if (!this.ctx || !this.canvas) return;
      
      // Clear canvas
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Update and draw particles
      this.particles.forEach(particle => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Wrap around edges
        if (particle.x < 0) particle.x = this.canvas.width;
        if (particle.x > this.canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = this.canvas.height;
        if (particle.y > this.canvas.height) particle.y = 0;
        
        // Draw particle
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = particle.color;
        this.ctx.fill();
        
        // Add glow effect
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = particle.color;
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
      });
      
      // Draw connections between nearby particles
      this.drawConnections();
      
      this.animationId = requestAnimationFrame(animate);
    };
    
    animate();
  }
  
  drawConnections() {
    const maxDistance = 100;
    
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.2;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(52, 152, 219, ${opacity})`;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }
  }
  
  setupScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe all animatable elements
    const animatableElements = document.querySelectorAll('.service-card, .testimonial-card, .animate-on-scroll');
    animatableElements.forEach(el => observer.observe(el));
  }
  
  animateElement(element) {
    if (element.classList.contains('animated')) return;
    
    element.classList.add('animated');
    
    // Use Anime.js for smooth animations
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutCubic',
        delay: Math.random() * 200
      });
    }
  }
  
  setupFormAnimations() {
    // Animate form inputs on focus
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
      input.addEventListener('focus', () => {
        if (typeof anime !== 'undefined') {
          anime({
            targets: input,
            scale: [1, 1.02, 1],
            duration: 300,
            easing: 'easeOutCubic'
          });
        }
      });
      
      input.addEventListener('blur', () => {
        if (typeof anime !== 'undefined') {
          anime({
            targets: input,
            scale: [1, 0.98, 1],
            duration: 300,
            easing: 'easeOutCubic'
          });
        }
      });
    });
  }
  
  setupHoverEffects() {
    // Service cards hover animation
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (typeof anime !== 'undefined') {
          anime({
            targets: card,
            translateY: -10,
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            duration: 300,
            easing: 'easeOutCubic'
          });
        }
      });
      
      card.addEventListener('mouseleave', () => {
        if (typeof anime !== 'undefined') {
          anime({
            targets: card,
            translateY: 0,
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            duration: 300,
            easing: 'easeOutCubic'
          });
        }
      });
    });
  }
  
  // Utility animation methods
  fadeIn(element, duration = 500) {
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        opacity: [0, 1],
        duration: duration,
        easing: 'easeOutCubic'
      });
    }
  }
  
  fadeOut(element, duration = 500) {
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        opacity: [1, 0],
        duration: duration,
        easing: 'easeOutCubic'
      });
    }
  }
  
  slideIn(element, direction = 'up', duration = 500) {
    if (typeof anime !== 'undefined') {
      const transforms = {
        up: { translateY: [30, 0] },
        down: { translateY: [-30, 0] },
        left: { translateX: [30, 0] },
        right: { translateX: [-30, 0] }
      };
      
      anime({
        targets: element,
        opacity: [0, 1],
        ...transforms[direction],
        duration: duration,
        easing: 'easeOutCubic'
      });
    }
  }
  
  pulse(element, scale = 1.1, duration = 600) {
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        scale: [1, scale, 1],
        duration: duration,
        easing: 'easeInOutCubic'
      });
    }
  }
  
  shake(element, intensity = 10, duration = 500) {
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        translateX: [
          { value: intensity, duration: duration / 8 },
          { value: -intensity, duration: duration / 8 },
          { value: intensity / 2, duration: duration / 8 },
          { value: -intensity / 2, duration: duration / 8 },
          { value: 0, duration: duration / 2 }
        ],
        easing: 'easeInOutCubic'
      });
    }
  }
  
  staggerAnimation(elements, delay = 100) {
    if (typeof anime !== 'undefined') {
      anime({
        targets: elements,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
        delay: anime.stagger(delay),
        easing: 'easeOutCubic'
      });
    }
  }
  
  typewriterEffect(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    const typeChar = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(typeChar, speed);
      }
    };
    
    typeChar();
  }
  
  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}

describe('AnimationController', () => {
  let animationController;
  let mockElements;

  beforeEach(() => {
    cleanupTestEnvironment();
    
    // Crear elementos DOM necesarios para las animaciones
    mockElements = {
      particlesContainer: createTestElement('div', { id: 'particles-container' }),
      serviceCard: createTestElement('div', { className: 'service-card' }),
      testimonialCard: createTestElement('div', { className: 'testimonial-card' }),
      formInput: createTestElement('input', { className: 'form-input' }),
      animateOnScroll: createTestElement('div', { className: 'animate-on-scroll' })
    };

    Object.values(mockElements).forEach(element => {
      document.body.appendChild(element);
    });
    
    animationController = new AnimationController();
  });

  afterEach(() => {
    cleanupTestEnvironment();
  });

  describe('Inicialización', () => {
    test('debe inicializar correctamente', () => {
      expect(animationController.particles).toBeDefined();
      expect(animationController.canvas).toBeDefined();
      expect(animationController.ctx).toBeDefined();
    });

    test('debe crear sistema de partículas', () => {
      expect(animationController.particles.length).toBeGreaterThan(0);
      expect(animationController.canvas).toBeDefined();
      expect(animationController.ctx).toBeDefined();
    });
  });

  describe('Sistema de Partículas', () => {
    test('debe crear partículas con propiedades correctas', () => {
      const particle = animationController.particles[0];
      
      expect(particle).toHaveProperty('x');
      expect(particle).toHaveProperty('y');
      expect(particle).toHaveProperty('vx');
      expect(particle).toHaveProperty('vy');
      expect(particle).toHaveProperty('size');
      expect(particle).toHaveProperty('opacity');
      expect(particle).toHaveProperty('color');
      
      expect(typeof particle.x).toBe('number');
      expect(typeof particle.y).toBe('number');
      expect(typeof particle.size).toBe('number');
      expect(typeof particle.opacity).toBe('number');
      expect(typeof particle.color).toBe('string');
    });

    test('debe redimensionar canvas correctamente', () => {
      const originalWidth = animationController.canvas.width;
      const originalHeight = animationController.canvas.height;
      
      // Simular cambio de tamaño de ventana
      Object.defineProperty(window, 'innerWidth', { value: 800, writable: true });
      Object.defineProperty(window, 'innerHeight', { value: 600, writable: true });
      
      animationController.resizeCanvas();
      
      expect(animationController.canvas.width).toBe(800);
      expect(animationController.canvas.height).toBe(600);
    });

    test('debe iniciar animación de partículas', () => {
      const requestAnimationFrameSpy = jest.spyOn(global, 'requestAnimationFrame');
      
      animationController.startParticleAnimation();
      
      expect(requestAnimationFrameSpy).toHaveBeenCalled();
    });
  });

  describe('Animaciones de Scroll', () => {
    test('debe configurar observador de intersección', () => {
      // Crear elemento animable
      const animatableElement = createTestElement('div', { className: 'service-card' });
      document.body.appendChild(animatableElement);
      
      // Simular intersección
      const mockIntersectionObserver = jest.fn();
      global.IntersectionObserver = mockIntersectionObserver;
      
      const newAnimationController = new AnimationController();
      
      expect(mockIntersectionObserver).toHaveBeenCalled();
    });

    test('debe animar elemento cuando es visible', () => {
      const element = createTestElement('div', { className: 'service-card' });
      document.body.appendChild(element);
      
      animationController.animateElement(element);
      
      expect(element.classList.contains('animated')).toBe(true);
      expect(global.anime).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          easing: 'easeOutCubic'
        })
      );
    });

    test('no debe animar elemento ya animado', () => {
      const element = createTestElement('div', { className: 'service-card' });
      element.classList.add('animated');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.animateElement(element);
      
      expect(animeSpy).not.toHaveBeenCalled();
    });
  });

  describe('Animaciones de Formulario', () => {
    test('debe configurar animaciones en campos de formulario', () => {
      const formInput = createTestElement('input', { className: 'form-input' });
      document.body.appendChild(formInput);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      // Simular evento de focus
      simulateEvent(formInput, 'focus');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: formInput,
          scale: [1, 1.02, 1],
          duration: 300,
          easing: 'easeOutCubic'
        })
      );
    });

    test('debe animar campo al perder focus', () => {
      const formInput = createTestElement('input', { className: 'form-input' });
      document.body.appendChild(formInput);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      // Simular evento de blur
      simulateEvent(formInput, 'blur');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: formInput,
          scale: [1, 0.98, 1],
          duration: 300,
          easing: 'easeOutCubic'
        })
      );
    });
  });

  describe('Efectos de Hover', () => {
    test('debe animar tarjeta de servicio al hover', () => {
      const serviceCard = createTestElement('div', { className: 'service-card' });
      document.body.appendChild(serviceCard);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      // Simular evento de mouseenter
      simulateEvent(serviceCard, 'mouseenter');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: serviceCard,
          translateY: -10,
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          duration: 300,
          easing: 'easeOutCubic'
        })
      );
    });

    test('debe restaurar tarjeta al salir del hover', () => {
      const serviceCard = createTestElement('div', { className: 'service-card' });
      document.body.appendChild(serviceCard);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      // Simular evento de mouseleave
      simulateEvent(serviceCard, 'mouseleave');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: serviceCard,
          translateY: 0,
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          duration: 300,
          easing: 'easeOutCubic'
        })
      );
    });
  });

  describe('Utilidades de Animación', () => {
    test('debe ejecutar fadeIn correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.fadeIn(element, 1000);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          opacity: [0, 1],
          duration: 1000,
          easing: 'easeOutCubic'
        })
      );
    });

    test('debe ejecutar fadeOut correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.fadeOut(element, 800);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          opacity: [1, 0],
          duration: 800,
          easing: 'easeOutCubic'
        })
      );
    });

    test('debe ejecutar slideIn correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.slideIn(element, 'up', 600);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 600,
          easing: 'easeOutCubic'
        })
      );
    });

    test('debe ejecutar slideIn con diferentes direcciones', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      // Test slideIn from left
      animationController.slideIn(element, 'left');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          translateX: [30, 0]
        })
      );
      
      animeSpy.mockClear();
      
      // Test slideIn from right
      animationController.slideIn(element, 'right');
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          translateX: [-30, 0]
        })
      );
    });

    test('debe ejecutar pulse correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.pulse(element, 1.2, 800);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          scale: [1, 1.2, 1],
          duration: 800,
          easing: 'easeInOutCubic'
        })
      );
    });

    test('debe ejecutar shake correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.shake(element, 15, 600);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: element,
          translateX: expect.arrayContaining([
            { value: 15, duration: 600 / 8 },
            { value: -15, duration: 600 / 8 }
          ]),
          easing: 'easeInOutCubic'
        })
      );
    });

    test('debe ejecutar staggerAnimation correctamente', () => {
      const elements = [
        createTestElement('div'),
        createTestElement('div'),
        createTestElement('div')
      ];
      
      elements.forEach(el => document.body.appendChild(el));
      
      const animeSpy = jest.spyOn(global, 'anime');
      
      animationController.staggerAnimation(elements, 150);
      
      expect(animeSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          targets: elements,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
          delay: anime.stagger(150),
          easing: 'easeOutCubic'
        })
      );
    });
  });

  describe('Efecto Typewriter', () => {
    test('debe ejecutar efecto typewriter correctamente', (done) => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      const testText = 'Hola mundo';
      
      animationController.typewriterEffect(element, testText, 10);
      
      // Esperar a que termine la animación
      setTimeout(() => {
        expect(element.textContent).toBe(testText);
        done();
      }, testText.length * 10 + 100);
    });

    test('debe manejar texto vacío correctamente', () => {
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      animationController.typewriterEffect(element, '', 10);
      
      expect(element.textContent).toBe('');
    });
  });

  describe('Limpieza y Destrucción', () => {
    test('debe limpiar recursos correctamente', () => {
      const cancelAnimationFrameSpy = jest.spyOn(global, 'cancelAnimationFrame');
      
      animationController.destroy();
      
      expect(cancelAnimationFrameSpy).toHaveBeenCalledWith(animationController.animationId);
    });

    test('debe remover canvas del DOM', () => {
      const canvas = animationController.canvas;
      const parentNode = canvas.parentNode;
      
      animationController.destroy();
      
      expect(parentNode.contains(canvas)).toBe(false);
    });
  });

  describe('Manejo de Errores', () => {
    test('debe manejar ausencia de anime.js', () => {
      const originalAnime = global.anime;
      global.anime = undefined;
      
      const element = createTestElement('div');
      document.body.appendChild(element);
      
      // No debe lanzar error
      expect(() => {
        animationController.fadeIn(element);
        animationController.animateElement(element);
      }).not.toThrow();
      
      // Restaurar anime.js
      global.anime = originalAnime;
    });

    test('debe manejar elementos nulos', () => {
      expect(() => {
        animationController.fadeIn(null);
        animationController.fadeOut(undefined);
        animationController.slideIn(null);
      }).not.toThrow();
    });
  });
});
