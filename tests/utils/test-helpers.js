/**
 * Utilidades de prueba para el sistema de citas odontológicas
 * Contiene funciones helper para simplificar la escritura de tests
 */

/**
 * Crea datos de prueba para una cita
 * @param {Object} overrides - Propiedades para sobrescribir los datos por defecto
 * @returns {Object} Objeto de cita con datos de prueba
 */
const createTestAppointment = (overrides = {}) => {
  const defaultAppointment = {
    id: 'APT-test123',
    firstName: 'Juan',
    lastName: 'Pérez',
    phone: '+1 555-0123',
    email: 'juan.perez@test.com',
    doctor: 'dr-rodriguez',
    serviceType: 'consulta-general',
    notes: 'Cita de prueba',
    date: '2024-01-15',
    time: '09:00',
    status: 'confirmed',
    createdAt: '2024-01-01T00:00:00.000Z'
  };

  return { ...defaultAppointment, ...overrides };
};

/**
 * Crea datos de prueba para un paciente
 * @param {Object} overrides - Propiedades para sobrescribir los datos por defecto
 * @returns {Object} Objeto de paciente con datos de prueba
 */
const createTestPatient = (overrides = {}) => {
  const defaultPatient = {
    firstName: 'María',
    lastName: 'González',
    phone: '+1 555-0456',
    email: 'maria.gonzalez@test.com',
    appointmentCount: 1
  };

  return { ...defaultPatient, ...overrides };
};

/**
 * Crea datos de prueba para un doctor
 * @param {Object} overrides - Propiedades para sobrescribir los datos por defecto
 * @returns {Object} Objeto de doctor con datos de prueba
 */
const createTestDoctor = (overrides = {}) => {
  const defaultDoctor = {
    id: 'dr-test',
    name: 'Dr. Test Doctor',
    specialty: 'Odontología General',
    phone: '+1 555-0789',
    availability: 'Disponible'
  };

  return { ...defaultDoctor, ...overrides };
};

/**
 * Simula el DOM completo del sistema de citas
 * @param {Object} options - Opciones para personalizar el DOM
 * @returns {Object} Objeto con elementos DOM simulados
 */
const setupMockDOM = (options = {}) => {
  const {
    includeCalendar = true,
    includeTimeSlots = true,
    includeForms = true,
    includeModals = true
  } = options;

  // Crear elementos básicos
  const mockElements = {
    // Formularios
    appointmentForm: createTestElement('form', { id: 'appointment-form' }),
    quickAppointmentForm: createTestElement('form', { id: 'quick-appointment-form' }),
    
    // Campos del formulario principal
    firstName: createTestElement('input', { id: 'first-name', type: 'text' }),
    lastName: createTestElement('input', { id: 'last-name', type: 'text' }),
    phone: createTestElement('input', { id: 'phone', type: 'tel' }),
    email: createTestElement('input', { id: 'email', type: 'email' }),
    doctor: createTestElement('select', { id: 'doctor' }),
    serviceType: createTestElement('select', { id: 'service-type' }),
    notes: createTestElement('textarea', { id: 'notes' }),
    
    // Campos del formulario rápido
    quickName: createTestElement('input', { id: 'quick-name', type: 'text' }),
    quickPhone: createTestElement('input', { id: 'quick-phone', type: 'tel' }),
    quickService: createTestElement('select', { id: 'quick-service' }),
    
    // Botones
    confirmAppointment: createTestElement('button', { id: 'confirm-appointment' }),
    prevMonth: createTestElement('button', { id: 'prev-month' }),
    nextMonth: createTestElement('button', { id: 'next-month' }),
    
    // Elementos del calendario
    currentMonth: createTestElement('div', { id: 'current-month' }),
    calendarDays: createTestElement('div', { id: 'calendar-days' }),
    timeSlots: createTestElement('div', { id: 'time-slots' }),
    
    // Resumen y modales
    appointmentSummary: createTestElement('div', { id: 'appointment-summary' }),
    summaryContent: createTestElement('div', { id: 'summary-content' }),
    successModal: createTestElement('div', { id: 'success-modal' }),
    
    // Navegación
    mobileMenuBtn: createTestElement('button', { id: 'mobile-menu-btn' }),
    mobileMenu: createTestElement('div', { id: 'mobile-menu' })
  };

  // Agregar elementos al DOM si están incluidos en las opciones
  if (includeForms) {
    // Agregar campos al formulario principal
    mockElements.appointmentForm.appendChild(mockElements.firstName);
    mockElements.appointmentForm.appendChild(mockElements.lastName);
    mockElements.appointmentForm.appendChild(mockElements.phone);
    mockElements.appointmentForm.appendChild(mockElements.email);
    mockElements.appointmentForm.appendChild(mockElements.doctor);
    mockElements.appointmentForm.appendChild(mockElements.serviceType);
    mockElements.appointmentForm.appendChild(mockElements.notes);
    
    // Agregar campos al formulario rápido
    mockElements.quickAppointmentForm.appendChild(mockElements.quickName);
    mockElements.quickAppointmentForm.appendChild(mockElements.quickPhone);
    mockElements.quickAppointmentForm.appendChild(mockElements.quickService);
  }

  if (includeCalendar) {
    mockElements.calendarDays.appendChild(mockElements.prevMonth);
    mockElements.calendarDays.appendChild(mockElements.nextMonth);
    mockElements.calendarDays.appendChild(mockElements.currentMonth);
    mockElements.calendarDays.appendChild(mockElements.calendarDays);
  }

  if (includeTimeSlots) {
    mockElements.timeSlots.appendChild(mockElements.timeSlots);
  }

  if (includeModals) {
    mockElements.appointmentSummary.appendChild(mockElements.summaryContent);
    mockElements.successModal.appendChild(mockElements.appointmentSummary);
  }

  // Agregar todos los elementos al body
  Object.values(mockElements).forEach(element => {
    if (element && !document.body.contains(element)) {
      document.body.appendChild(element);
    }
  });

  return mockElements;
};

/**
 * Simula datos de localStorage con citas predefinidas
 * @param {Array} appointments - Array de citas para cargar
 */
const setupMockAppointments = (appointments = []) => {
  const appointmentsObj = {};
  
  appointments.forEach(appointment => {
    const key = `${appointment.date}-${appointment.time}`;
    appointmentsObj[key] = appointment;
  });

  localStorage.setItem('dental-appointments', JSON.stringify(appointmentsObj));
  return appointmentsObj;
};

/**
 * Limpia el DOM y localStorage
 */
const cleanupTestEnvironment = () => {
  document.body.innerHTML = '';
  localStorage.clear();
  sessionStorage.clear();
};

/**
 * Simula la selección de una fecha en el calendario
 * @param {string} dateString - Fecha en formato YYYY-MM-DD
 * @param {Object} system - Instancia del sistema de citas
 */
const simulateDateSelection = (dateString, system) => {
  system.selectedDate = dateString;
  
  // Crear y simular clic en elemento de calendario
  const dayElement = createTestElement('div', { 
    className: 'calendar-day',
    textContent: new Date(dateString).getDate().toString()
  });
  
  document.body.appendChild(dayElement);
  
  // Simular el evento de selección
  if (system.selectDate) {
    system.selectDate(dateString, dayElement);
  }
  
  return dayElement;
};

/**
 * Simula la selección de un horario
 * @param {string} timeString - Hora en formato HH:MM
 * @param {Object} system - Instancia del sistema de citas
 */
const simulateTimeSelection = (timeString, system) => {
  system.selectedTime = timeString;
  
  // Crear y simular clic en elemento de horario
  const timeElement = createTestElement('div', { 
    className: 'time-slot',
    textContent: timeString
  });
  
  document.body.appendChild(timeElement);
  
  // Simular el evento de selección
  if (system.selectTimeSlot) {
    system.selectTimeSlot(timeString, timeElement);
  }
  
  return timeElement;
};

/**
 * Rellena un formulario con datos de prueba
 * @param {Object} formData - Datos para rellenar el formulario
 * @param {string} formType - Tipo de formulario ('main' o 'quick')
 */
const fillForm = (formData, formType = 'main') => {
  const fieldMap = {
    main: {
      firstName: 'first-name',
      lastName: 'last-name',
      phone: 'phone',
      email: 'email',
      doctor: 'doctor',
      serviceType: 'service-type',
      notes: 'notes'
    },
    quick: {
      name: 'quick-name',
      phone: 'quick-phone',
      service: 'quick-service'
    }
  };

  const fields = fieldMap[formType];
  if (!fields) return;

  Object.entries(formData).forEach(([key, value]) => {
    const fieldId = fields[key];
    if (fieldId) {
      const element = document.getElementById(fieldId);
      if (element) {
        element.value = value;
        // Disparar evento de input para simular entrada del usuario
        simulateEvent(element, 'input');
      }
    }
  });
};

/**
 * Verifica que una cita existe en localStorage
 * @param {string} date - Fecha de la cita
 * @param {string} time - Hora de la cita
 * @param {Object} expectedData - Datos esperados de la cita
 * @returns {boolean} True si la cita existe y coincide con los datos esperados
 */
const verifyAppointmentExists = (date, time, expectedData = {}) => {
  const appointments = JSON.parse(localStorage.getItem('dental-appointments') || '{}');
  const appointmentKey = `${date}-${time}`;
  const appointment = appointments[appointmentKey];

  if (!appointment) return false;

  // Verificar que todos los datos esperados coincidan
  return Object.entries(expectedData).every(([key, value]) => {
    return appointment[key] === value;
  });
};

/**
 * Genera fechas de prueba
 * @param {number} daysFromNow - Días desde hoy
 * @returns {string} Fecha en formato YYYY-MM-DD
 */
const generateTestDate = (daysFromNow = 1) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

/**
 * Genera IDs únicos para pruebas
 * @param {string} prefix - Prefijo para el ID
 * @returns {string} ID único
 */
const generateTestId = (prefix = 'test') => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

module.exports = {
  createTestAppointment,
  createTestPatient,
  createTestDoctor,
  setupMockDOM,
  setupMockAppointments,
  cleanupTestEnvironment,
  simulateDateSelection,
  simulateTimeSelection,
  fillForm,
  verifyAppointmentExists,
  generateTestDate,
  generateTestId
};
