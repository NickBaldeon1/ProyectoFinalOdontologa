/**
 * Pruebas unitarias para DentalAppointmentSystem
 * 
 * Este archivo contiene todas las pruebas para el sistema principal de citas odontológicas,
 * incluyendo validaciones, gestión de calendario, formularios y persistencia de datos.
 */

const {
  createTestAppointment,
  setupMockDOM,
  setupMockAppointments,
  cleanupTestEnvironment,
  simulateDateSelection,
  simulateTimeSelection,
  fillForm,
  verifyAppointmentExists,
  generateTestDate
} = require('./utils/test-helpers');

// Importar la clase principal (simulada para el entorno de pruebas)
class DentalAppointmentSystem {
  constructor() {
    this.selectedDate = null;
    this.selectedTime = null;
    this.currentMonth = new Date().getMonth();
    this.currentYear = new Date().getFullYear();
    this.appointments = this.loadAppointments();
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.renderCalendar();
    this.generateTimeSlots();
    this.loadExistingAppointments();
  }
  
  setupEventListeners() {
    // Mock implementation for testing
  }
  
  renderCalendar() {
    // Mock implementation for testing
  }
  
  generateTimeSlots() {
    // Mock implementation for testing
  }
  
  loadExistingAppointments() {
    // Mock implementation for testing
  }
  
  handleQuickAppointment() {
    const name = document.getElementById('quick-name')?.value;
    const phone = document.getElementById('quick-phone')?.value;
    const service = document.getElementById('quick-service')?.value;
    
    if (!name || !phone || !service) {
      this.showNotification('Por favor completa todos los campos', 'error');
      return;
    }
    
    // Pre-fill the main form
    const firstNameField = document.getElementById('first-name');
    const lastNameField = document.getElementById('last-name');
    const phoneField = document.getElementById('phone');
    const serviceField = document.getElementById('service-type');
    
    if (firstNameField) firstNameField.value = name.split(' ')[0] || '';
    if (lastNameField) lastNameField.value = name.split(' ').slice(1).join(' ') || '';
    if (phoneField) phoneField.value = phone;
    if (serviceField) serviceField.value = service;
    
    this.showNotification('Por favor completa los detalles restantes de tu cita', 'info');
  }
  
  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    switch (field.type) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = 'Por favor ingresa un email válido';
        }
        break;
        
      case 'tel':
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (value && !phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
          isValid = false;
          errorMessage = 'Por favor ingresa un número de teléfono válido';
        }
        break;
        
      case 'text':
        if (field.id === 'first-name' || field.id === 'last-name') {
          if (value.length < 2) {
            isValid = false;
            errorMessage = 'Debe tener al menos 2 caracteres';
          }
        }
        break;
    }
    
    if (field.required && !value) {
      isValid = false;
      errorMessage = 'Este campo es requerido';
    }
    
    this.showFieldError(field, isValid ? '' : errorMessage);
    return isValid;
  }
  
  showFieldError(field, message) {
    // Remove existing error
    const existingError = field.parentNode?.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
    
    if (message) {
      field.classList.add('border-red-500');
      const errorDiv = document.createElement('div');
      errorDiv.className = 'field-error text-red-500 text-sm mt-1';
      errorDiv.textContent = message;
      field.parentNode?.appendChild(errorDiv);
    } else {
      field.classList.remove('border-red-500');
      field.classList.add('border-green-500');
    }
  }
  
  selectDate(dateStr, element) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day.selected').forEach(el => {
      el.classList.remove('selected');
    });
    
    // Select new date
    element.classList.add('selected');
    this.selectedDate = dateStr;
    
    // Update time slots
    this.generateTimeSlots();
    
    // Update appointment summary
    this.updateAppointmentSummary();
  }
  
  selectTimeSlot(time, element) {
    // Remove previous selection
    document.querySelectorAll('.time-slot.selected').forEach(el => {
      el.classList.remove('selected');
    });
    
    // Select new time
    element.classList.add('selected');
    this.selectedTime = time;
    
    // Update appointment summary
    this.updateAppointmentSummary();
    
    // Enable confirm button
    const confirmBtn = document.getElementById('confirm-appointment');
    if (confirmBtn) {
      confirmBtn.disabled = false;
    }
  }
  
  updateAppointmentSummary() {
    const summaryContainer = document.getElementById('appointment-summary');
    const summaryContent = document.getElementById('summary-content');
    
    if (!summaryContainer || !summaryContent) return;
    
    if (this.selectedDate && this.selectedTime) {
      const date = new Date(this.selectedDate);
      const formattedDate = date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      const formData = this.getFormData();
      
      summaryContent.innerHTML = `
        <div class="space-y-2">
          <div><strong>Paciente:</strong> ${formData.firstName} ${formData.lastName}</div>
          <div><strong>Fecha:</strong> ${formattedDate}</div>
          <div><strong>Hora:</strong> ${this.selectedTime}</div>
          <div><strong>Servicio:</strong> ${this.getServiceName(formData.serviceType)}</div>
          ${formData.doctor ? `<div><strong>Doctor:</strong> ${this.getDoctorName(formData.doctor)}</div>` : ''}
        </div>
      `;
      
      summaryContainer.classList.remove('hidden');
    } else {
      summaryContainer.classList.add('hidden');
    }
  }
  
  getFormData() {
    return {
      firstName: document.getElementById('first-name')?.value || '',
      lastName: document.getElementById('last-name')?.value || '',
      phone: document.getElementById('phone')?.value || '',
      email: document.getElementById('email')?.value || '',
      doctor: document.getElementById('doctor')?.value || '',
      serviceType: document.getElementById('service-type')?.value || '',
      notes: document.getElementById('notes')?.value || ''
    };
  }
  
  getServiceName(serviceValue) {
    const services = {
      'consulta-general': 'Consulta General ($50)',
      'limpieza': 'Limpieza Dental ($80)',
      'ortodoncia': 'Ortodoncia ($1200)',
      'estetica': 'Estética Dental ($300)',
      'endodoncia': 'Endodoncia ($400)',
      'periodoncia': 'Periodoncia ($200)',
      'emergencia': 'Emergencia ($100)'
    };
    return services[serviceValue] || serviceValue;
  }
  
  getDoctorName(doctorValue) {
    const doctors = {
      'dr-rodriguez': 'Dra. María Rodríguez',
      'dr-gonzalez': 'Dr. Carlos González',
      'dr-lopez': 'Dra. Ana López'
    };
    return doctors[doctorValue] || doctorValue;
  }
  
  confirmAppointment() {
    // Validate form
    const formData = this.getFormData();
    const requiredFields = ['firstName', 'lastName', 'phone', 'email', 'serviceType'];
    
    for (const field of requiredFields) {
      if (!formData[field]) {
        this.showNotification(`Por favor completa el campo ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'error');
        return;
      }
    }
    
    if (!this.selectedDate || !this.selectedTime) {
      this.showNotification('Por favor selecciona fecha y hora para tu cita', 'error');
      return;
    }
    
    // Create appointment object
    const appointment = {
      id: this.generateAppointmentId(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
      email: formData.email,
      doctor: formData.doctor,
      serviceType: formData.serviceType,
      notes: formData.notes,
      date: this.selectedDate,
      time: this.selectedTime,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    // Save appointment
    const appointmentKey = `${this.selectedDate}-${this.selectedTime}`;
    this.appointments[appointmentKey] = appointment;
    this.saveAppointments();
    
    // Show success modal
    this.showSuccessModal();
    
    // Reset form
    this.resetForm();
  }
  
  generateAppointmentId() {
    return 'APT-' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
  
  showSuccessModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  }
  
  showNotification(message, type = 'info') {
    // Mock implementation for testing
    console.log(`[${type.toUpperCase()}] ${message}`);
  }
  
  resetForm() {
    // Reset form fields
    const form = document.getElementById('appointment-form');
    if (form) form.reset();
    
    // Reset selections
    this.selectedDate = null;
    this.selectedTime = null;
    
    // Reset UI
    document.querySelectorAll('.calendar-day.selected').forEach(el => {
      el.classList.remove('selected');
    });
    
    document.querySelectorAll('.time-slot.selected').forEach(el => {
      el.classList.remove('selected');
    });
    
    const summary = document.getElementById('appointment-summary');
    if (summary) summary.classList.add('hidden');
    
    // Disable confirm button
    const confirmBtn = document.getElementById('confirm-appointment');
    if (confirmBtn) {
      confirmBtn.disabled = true;
    }
    
    // Generate new time slots
    this.generateTimeSlots();
  }
  
  loadAppointments() {
    try {
      const stored = localStorage.getItem('dental-appointments');
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error loading appointments:', error);
      return {};
    }
  }
  
  saveAppointments() {
    try {
      localStorage.setItem('dental-appointments', JSON.stringify(this.appointments));
    } catch (error) {
      console.error('Error saving appointments:', error);
    }
  }
  
  isTimeSlotAvailable(date, time) {
    const appointmentKey = `${date}-${time}`;
    return !this.appointments[appointmentKey];
  }
}

describe('DentalAppointmentSystem', () => {
  let system;
  let mockElements;

  beforeEach(() => {
    cleanupTestEnvironment();
    mockElements = setupMockDOM();
    system = new DentalAppointmentSystem();
  });

  afterEach(() => {
    cleanupTestEnvironment();
  });

  describe('Inicialización', () => {
    test('debe inicializar correctamente con valores por defecto', () => {
      expect(system.selectedDate).toBeNull();
      expect(system.selectedTime).toBeNull();
      expect(system.appointments).toEqual({});
      expect(typeof system.currentMonth).toBe('number');
      expect(typeof system.currentYear).toBe('number');
    });

    test('debe cargar citas existentes desde localStorage', () => {
      const testAppointments = [
        createTestAppointment({ date: '2024-01-15', time: '09:00' })
      ];
      setupMockAppointments(testAppointments);
      
      const newSystem = new DentalAppointmentSystem();
      expect(Object.keys(newSystem.appointments)).toHaveLength(1);
    });
  });

  describe('Formulario Rápido de Citas', () => {
    test('debe manejar formulario rápido con datos válidos', () => {
      const formData = {
        name: 'Juan Pérez',
        phone: '+1 555-0123',
        service: 'consulta-general'
      };

      fillForm(formData, 'quick');
      
      // Mock console.log para verificar notificación
      const consoleSpy = jest.spyOn(console, 'log');
      
      system.handleQuickAppointment();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[INFO] Por favor completa los detalles restantes')
      );
      
      // Verificar que se rellenaron los campos principales
      expect(document.getElementById('first-name').value).toBe('Juan');
      expect(document.getElementById('last-name').value).toBe('Pérez');
      expect(document.getElementById('phone').value).toBe('+1 555-0123');
      expect(document.getElementById('service-type').value).toBe('consulta-general');
    });

    test('debe mostrar error cuando faltan campos en formulario rápido', () => {
      const consoleSpy = jest.spyOn(console, 'log');
      
      system.handleQuickAppointment();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[ERROR] Por favor completa todos los campos')
      );
    });
  });

  describe('Validación de Campos', () => {
    test('debe validar emails correctamente', () => {
      const emailField = createTestElement('input', { type: 'email', required: true });
      document.body.appendChild(emailField);
      
      // Email válido
      emailField.value = 'test@example.com';
      expect(system.validateField(emailField)).toBe(true);
      
      // Email inválido
      emailField.value = 'invalid-email';
      expect(system.validateField(emailField)).toBe(false);
      
      // Campo requerido vacío
      emailField.value = '';
      expect(system.validateField(emailField)).toBe(false);
    });

    test('debe validar números de teléfono correctamente', () => {
      const phoneField = createTestElement('input', { type: 'tel' });
      document.body.appendChild(phoneField);
      
      // Teléfonos válidos
      const validPhones = ['+1234567890', '1234567890', '123-456-7890'];
      validPhones.forEach(phone => {
        phoneField.value = phone;
        expect(system.validateField(phoneField)).toBe(true);
      });
      
      // Teléfonos inválidos
      const invalidPhones = ['abc', '123', '+'];
      invalidPhones.forEach(phone => {
        phoneField.value = phone;
        expect(system.validateField(phoneField)).toBe(false);
      });
    });

    test('debe validar nombres correctamente', () => {
      const nameField = createTestElement('input', { type: 'text', id: 'first-name', required: true });
      document.body.appendChild(nameField);
      
      // Nombre válido
      nameField.value = 'Juan';
      expect(system.validateField(nameField)).toBe(true);
      
      // Nombre muy corto
      nameField.value = 'A';
      expect(system.validateField(nameField)).toBe(false);
      
      // Campo requerido vacío
      nameField.value = '';
      expect(system.validateField(nameField)).toBe(false);
    });
  });

  describe('Selección de Fecha y Hora', () => {
    test('debe seleccionar fecha correctamente', () => {
      const testDate = '2024-01-15';
      const dayElement = createTestElement('div', { className: 'calendar-day' });
      
      system.selectDate(testDate, dayElement);
      
      expect(system.selectedDate).toBe(testDate);
      expect(dayElement.classList.contains('selected')).toBe(true);
    });

    test('debe seleccionar hora correctamente', () => {
      const testTime = '09:00';
      const timeElement = createTestElement('div', { className: 'time-slot' });
      
      system.selectTimeSlot(testTime, timeElement);
      
      expect(system.selectedTime).toBe(testTime);
      expect(timeElement.classList.contains('selected')).toBe(true);
    });

    test('debe verificar disponibilidad de horarios', () => {
      const testAppointments = [
        createTestAppointment({ date: '2024-01-15', time: '09:00' })
      ];
      setupMockAppointments(testAppointments);
      
      const newSystem = new DentalAppointmentSystem();
      
      expect(newSystem.isTimeSlotAvailable('2024-01-15', '09:00')).toBe(false);
      expect(newSystem.isTimeSlotAvailable('2024-01-15', '10:00')).toBe(true);
      expect(newSystem.isTimeSlotAvailable('2024-01-16', '09:00')).toBe(true);
    });
  });

  describe('Confirmación de Citas', () => {
    test('debe confirmar cita con datos válidos', () => {
      const formData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        phone: '+1 555-0123',
        email: 'juan@test.com',
        serviceType: 'consulta-general',
        doctor: 'dr-rodriguez',
        notes: 'Cita de prueba'
      };

      fillForm(formData);
      
      const testDate = generateTestDate(1);
      const testTime = '09:00';
      
      system.selectedDate = testDate;
      system.selectedTime = testTime;
      
      const consoleSpy = jest.spyOn(console, 'log');
      
      system.confirmAppointment();
      
      // Verificar que se guardó la cita
      expect(verifyAppointmentExists(testDate, testTime, {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@test.com'
      })).toBe(true);
    });

    test('debe mostrar error cuando faltan campos requeridos', () => {
      const consoleSpy = jest.spyOn(console, 'log');
      
      system.confirmAppointment();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[ERROR] Por favor completa el campo')
      );
    });

    test('debe mostrar error cuando no se selecciona fecha y hora', () => {
      const formData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        phone: '+1 555-0123',
        email: 'juan@test.com',
        serviceType: 'consulta-general'
      };

      fillForm(formData);
      
      const consoleSpy = jest.spyOn(console, 'log');
      
      system.confirmAppointment();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[ERROR] Por favor selecciona fecha y hora')
      );
    });
  });

  describe('Resumen de Cita', () => {
    test('debe actualizar resumen cuando se selecciona fecha y hora', () => {
      const formData = {
        firstName: 'María',
        lastName: 'González',
        serviceType: 'limpieza',
        doctor: 'dr-rodriguez'
      };

      fillForm(formData);
      
      system.selectedDate = '2024-01-15';
      system.selectedTime = '10:30';
      
      system.updateAppointmentSummary();
      
      const summaryContent = document.getElementById('summary-content');
      expect(summaryContent.innerHTML).toContain('María González');
      expect(summaryContent.innerHTML).toContain('10:30');
      expect(summaryContent.innerHTML).toContain('Limpieza Dental');
      expect(summaryContent.innerHTML).toContain('Dra. María Rodríguez');
    });

    test('debe ocultar resumen cuando no hay fecha o hora seleccionada', () => {
      system.updateAppointmentSummary();
      
      const summaryContainer = document.getElementById('appointment-summary');
      expect(summaryContainer.classList.contains('hidden')).toBe(true);
    });
  });

  describe('Utilidades', () => {
    test('debe obtener nombres de servicios correctamente', () => {
      expect(system.getServiceName('consulta-general')).toBe('Consulta General ($50)');
      expect(system.getServiceName('limpieza')).toBe('Limpieza Dental ($80)');
      expect(system.getServiceName('ortodoncia')).toBe('Ortodoncia ($1200)');
      expect(system.getServiceName('servicio-inexistente')).toBe('servicio-inexistente');
    });

    test('debe obtener nombres de doctores correctamente', () => {
      expect(system.getDoctorName('dr-rodriguez')).toBe('Dra. María Rodríguez');
      expect(system.getDoctorName('dr-gonzalez')).toBe('Dr. Carlos González');
      expect(system.getDoctorName('dr-lopez')).toBe('Dra. Ana López');
      expect(system.getDoctorName('doctor-inexistente')).toBe('doctor-inexistente');
    });

    test('debe generar IDs únicos para citas', () => {
      const id1 = system.generateAppointmentId();
      const id2 = system.generateAppointmentId();
      
      expect(id1).toMatch(/^APT-/);
      expect(id2).toMatch(/^APT-/);
      expect(id1).not.toBe(id2);
    });
  });

  describe('Persistencia de Datos', () => {
    test('debe guardar citas en localStorage', () => {
      const testAppointment = createTestAppointment();
      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      
      system.appointments[appointmentKey] = testAppointment;
      system.saveAppointments();
      
      const saved = JSON.parse(localStorage.getItem('dental-appointments'));
      expect(saved[appointmentKey]).toEqual(testAppointment);
    });

    test('debe manejar errores de localStorage', () => {
      // Simular error en localStorage
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = jest.fn(() => {
        throw new Error('Storage error');
      });
      
      const consoleSpy = jest.spyOn(console, 'error');
      
      system.saveAppointments();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error saving appointments:',
        expect.any(Error)
      );
      
      // Restaurar localStorage
      localStorage.setItem = originalSetItem;
    });
  });

  describe('Reset del Formulario', () => {
    test('debe resetear formulario completamente', () => {
      // Llenar formulario
      fillForm({
        firstName: 'Juan',
        lastName: 'Pérez',
        phone: '+1 555-0123',
        email: 'juan@test.com',
        serviceType: 'consulta-general'
      });
      
      // Seleccionar fecha y hora
      system.selectedDate = '2024-01-15';
      system.selectedTime = '09:00';
      
      // Resetear
      system.resetForm();
      
      // Verificar que se reseteó
      expect(system.selectedDate).toBeNull();
      expect(system.selectedTime).toBeNull();
      expect(document.getElementById('first-name').value).toBe('');
      expect(document.getElementById('confirm-appointment').disabled).toBe(true);
    });
  });
});
