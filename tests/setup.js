/**
 * Configuración global para Jest
 * Este archivo se ejecuta antes de cada test
 */

// Mock del DOM y APIs del navegador
global.localStorage = {
  store: {},
  getItem: function(key) {
    return this.store[key] || null;
  },
  setItem: function(key, value) {
    this.store[key] = value;
  },
  removeItem: function(key) {
    delete this.store[key];
  },
  clear: function() {
    this.store = {};
  }
};

// Mock de sessionStorage
global.sessionStorage = {
  store: {},
  getItem: function(key) {
    return this.store[key] || null;
  },
  setItem: function(key, value) {
    this.store[key] = value;
  },
  removeItem: function(key) {
    delete this.store[key];
  },
  clear: function() {
    this.store = {};
  }
};

// Mock de requestAnimationFrame
global.requestAnimationFrame = (callback) => {
  return setTimeout(callback, 16);
};

global.cancelAnimationFrame = (id) => {
  clearTimeout(id);
};

// Mock de Date.now para tests predecibles
const originalDateNow = Date.now;
global.Date.now = jest.fn(() => 1640995200000); // 2022-01-01 00:00:00 UTC

// Mock de console para evitar ruido en tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn()
};

// Mock de anime.js si no está disponible
if (typeof global.anime === 'undefined') {
  global.anime = {
    target: jest.fn(),
    duration: jest.fn(),
    easing: jest.fn(),
    delay: jest.fn(),
    stagger: jest.fn((delay) => delay),
    complete: jest.fn(),
    loop: jest.fn(),
    direction: jest.fn(),
    return: global.anime
  };
}

// Mock de echarts si no está disponible
if (typeof global.echarts === 'undefined') {
  global.echarts = {
    init: jest.fn(() => ({
      setOption: jest.fn(),
      dispose: jest.fn(),
      resize: jest.fn()
    }))
  };
}

// Helper para limpiar localStorage entre tests
global.cleanupStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
};

// Helper para crear elementos DOM de prueba
global.createTestElement = (tag = 'div', attributes = {}) => {
  const element = document.createElement(tag);
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'innerHTML') {
      element.innerHTML = value;
    } else if (key === 'className') {
      element.className = value;
    } else {
      element.setAttribute(key, value);
    }
  });
  return element;
};

// Helper para simular eventos del DOM
global.simulateEvent = (element, eventType, options = {}) => {
  const event = new Event(eventType, { bubbles: true, cancelable: true, ...options });
  element.dispatchEvent(event);
};

// Helper para esperar que las animaciones terminen
global.waitForAnimations = () => {
  return new Promise(resolve => {
    requestAnimationFrame(() => {
      setTimeout(resolve, 100);
    });
  });
};

// Limpiar mocks antes de cada test
beforeEach(() => {
  cleanupStorage();
  jest.clearAllMocks();
  document.body.innerHTML = '';
});

// Restaurar Date.now después de todos los tests
afterAll(() => {
  global.Date.now = originalDateNow;
});
