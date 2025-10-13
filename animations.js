// Animaciones y Efectos Visuales - Sistema de Citas Odontológicas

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
        
        // Animate form submission
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                this.animateFormSubmission(form);
            });
        });
    }
    
    animateFormSubmission(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        if (!submitButton) return;
        
        // Animate button
        if (typeof anime !== 'undefined') {
            anime({
                targets: submitButton,
                scale: [1, 0.95, 1],
                duration: 200,
                easing: 'easeOutCubic'
            });
        }
        
        // Add loading state
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Procesando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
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
        
        // Button hover effects
        const buttons = document.querySelectorAll('.btn-primary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: button,
                        scale: 1.05,
                        duration: 200,
                        easing: 'easeOutCubic'
                    });
                }
            });
            
            button.addEventListener('mouseleave', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: button,
                        scale: 1,
                        duration: 200,
                        easing: 'easeOutCubic'
                    });
                }
            });
        });
        
        // Calendar day animations
        const calendarDays = document.querySelectorAll('.calendar-day');
        
        calendarDays.forEach(day => {
            day.addEventListener('mouseenter', () => {
                if (!day.classList.contains('disabled') && typeof anime !== 'undefined') {
                    anime({
                        targets: day,
                        scale: 1.1,
                        duration: 200,
                        easing: 'easeOutCubic'
                    });
                }
            });
            
            day.addEventListener('mouseleave', () => {
                if (!day.classList.contains('disabled') && typeof anime !== 'undefined') {
                    anime({
                        targets: day,
                        scale: 1,
                        duration: 200,
                        easing: 'easeOutCubic'
                    });
                }
            });
        });
        
        // Time slot animations
        const timeSlots = document.querySelectorAll('.time-slot');
        
        timeSlots.forEach(slot => {
            slot.addEventListener('mouseenter', () => {
                if (!slot.classList.contains('unavailable') && typeof anime !== 'undefined') {
                    anime({
                        targets: slot,
                        scale: 1.05,
                        duration: 200,
                        easing: 'easeOutCubic'
                    });
                }
            });
            
            slot.addEventListener('mouseleave', () => {
                if (!slot.classList.contains('unavailable') && typeof anime !== 'undefined') {
                    anime({
                        targets: slot,
                        scale: 1,
                        duration: 200,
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
    
    // Stagger animation for multiple elements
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
    
    // Text animation effects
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
    
    // Color cycling animation
    colorCycle(element, colors, duration = 2000) {
        let colorIndex = 0;
        
        const cycle = () => {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: element,
                    color: colors[colorIndex],
                    duration: duration / colors.length,
                    easing: 'easeInOutCubic',
                    complete: () => {
                        colorIndex = (colorIndex + 1) % colors.length;
                        setTimeout(cycle, duration / colors.length);
                    }
                });
            }
        };
        
        cycle();
    }
    
    // Background gradient animation
    animateBackground(element, colors, duration = 3000) {
        if (typeof anime !== 'undefined') {
            anime({
                targets: element,
                background: colors,
                duration: duration,
                easing: 'easeInOutCubic',
                loop: true,
                direction: 'alternate'
            });
        }
    }
    
    // Cleanup method
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
    
    // Add some demo animations
    setTimeout(() => {
        // Animate hero text
        const heroTitle = document.querySelector('h1');
        if (heroTitle && typeof anime !== 'undefined') {
            anime({
                targets: heroTitle.querySelectorAll('span'),
                opacity: [0, 1],
                translateY: [50, 0],
                duration: 1000,
                delay: anime.stagger(200),
                easing: 'easeOutCubic'
            });
        }
        
        // Animate service cards with stagger
        const serviceCards = document.querySelectorAll('.service-card');
        if (serviceCards.length > 0 && typeof anime !== 'undefined') {
            anime({
                targets: serviceCards,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 800,
                delay: anime.stagger(150),
                easing: 'easeOutCubic'
            });
        }
    }, 500);
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}