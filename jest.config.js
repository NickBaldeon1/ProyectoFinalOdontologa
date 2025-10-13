module.exports = {
  // Entorno de pruebas
  testEnvironment: 'jsdom',
  
  // Archivos de configuración
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  
  // Patrones de archivos de prueba
  testMatch: [
    '**/tests/**/*.test.js'
  ],
  
  // Archivos a incluir en cobertura
  collectCoverageFrom: [
    '*.js',
    '!node_modules/**',
    '!tests/**',
    '!coverage/**',
    '!jest.config.js',
    '!.eslintrc.js'
  ],
  
  // Directorio de cobertura
  coverageDirectory: 'coverage',
  
  // Reportes de cobertura
  coverageReporters: [
    'text',
    'lcov',
    'html',
    'json'
  ],
  
  // Umbrales de cobertura
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  },
  
  // Configuración de verbosidad
  verbose: true,
  
  // Limpieza de mocks
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
  
  // Timeout para pruebas
  testTimeout: 10000,
  
  // Configuración de transformaciones
  transform: {},
  
  // Módulos que no necesitan transformación
  transformIgnorePatterns: [
    'node_modules/(?!(animejs|echarts)/)'
  ],
  
  // Configuración de módulos
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/$1',
    '^@tests/(.*)$': '<rootDir>/tests/$1'
  },
  
  // Configuración de globals para Jest
  globals: {
    'ts-jest': {
      useESM: true
    }
  }
};
