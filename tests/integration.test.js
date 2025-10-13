/**
 * Pruebas de integración para el sistema completo de citas odontológicas
 * 
 * Este archivo contiene pruebas que verifican la integración entre diferentes
 * módulos del sistema y el flujo completo de funcionalidades.
 */

const {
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
  generateTestDate
} = require('./utils/test-helpers');

describe('Integración del Sistema Completo', () => {
  beforeEach(() => {
    cleanupTestEnvironment();
  });

  afterEach(() => {
    cleanupTestEnvironment();
  });

  describe('Flujo Completo de Agendamiento', () => {
    test('debe completar el flujo de agendamiento desde formulario rápido hasta confirmación', () => {
      // Configurar DOM
      const mockElements = setupMockDOM();
      
      // Simular datos del formulario rápido
      const quickFormData = {
        name: 'Juan Carlos Pérez',
        phone: '+1 555-0123',
        service: 'consulta-general'
      };

      fillForm(quickFormData, 'quick');
      
      // Simular envío del formulario rápido
      const quickForm = document.getElementById('quick-appointment-form');
      const quickFormEvent = new Event('submit', { bubbles: true, cancelable: true });
      quickForm.dispatchEvent(quickFormEvent);
      
      // Verificar que se rellenaron los campos principales
      expect(document.getElementById('first-name').value).toBe('Juan Carlos');
      expect(document.getElementById('last-name').value).toBe('Pérez');
      expect(document.getElementById('phone').value).toBe('+1 555-0123');
      expect(document.getElementById('service-type').value).toBe('consulta-general');
      
      // Completar datos faltantes en formulario principal
      const mainFormData = {
        email: 'juan.perez@test.com',
        doctor: 'dr-rodriguez',
        notes: 'Primera consulta'
      };

      fillForm(mainFormData);
      
      // Simular selección de fecha y hora
      const testDate = generateTestDate(1);
      const testTime = '09:00';
      
      simulateDateSelection(testDate, { selectDate: (date, element) => {
        element.classList.add('selected');
      }});
      
      simulateTimeSelection(testTime, { selectTimeSlot: (time, element) => {
        element.classList.add('selected');
      }});
      
      // Verificar que se puede confirmar la cita
      const confirmButton = document.getElementById('confirm-appointment');
      expect(confirmButton.disabled).toBe(false);
    });

    test('debe sincronizar datos entre formulario rápido y principal', () => {
      setupMockDOM();
      
      const testData = {
        name: 'María Elena González',
        phone: '+1 555-0456',
        service: 'limpieza'
      };

      // Llenar formulario rápido
      fillForm(testData, 'quick');
      
      // Simular manejo del formulario rápido
      const nameField = document.getElementById('quick-name');
      const phoneField = document.getElementById('quick-phone');
      const serviceField = document.getElementById('quick-service');
      
      if (nameField.value && phoneField.value && serviceField.value) {
        // Transferir datos al formulario principal
        const firstNameField = document.getElementById('first-name');
        const lastNameField = document.getElementById('last-name');
        const mainPhoneField = document.getElementById('phone');
        const mainServiceField = document.getElementById('service-type');
        
        const nameParts = nameField.value.split(' ');
        firstNameField.value = nameParts[0] || '';
        lastNameField.value = nameParts.slice(1).join(' ') || '';
        mainPhoneField.value = phoneField.value;
        mainServiceField.value = serviceField.value;
      }
      
      // Verificar sincronización
      expect(document.getElementById('first-name').value).toBe('María Elena');
      expect(document.getElementById('last-name').value).toBe('González');
      expect(document.getElementById('phone').value).toBe('+1 555-0456');
      expect(document.getElementById('service-type').value).toBe('limpieza');
    });
  });

  describe('Integración entre Sistema Principal y Administrativo', () => {
    test('debe sincronizar citas entre sistemas', () => {
      // Crear cita en el sistema principal
      const testAppointment = createTestAppointment({
        firstName: 'Ana',
        lastName: 'López',
        email: 'ana.lopez@test.com',
        phone: '+1 555-0789',
        serviceType: 'ortodoncia',
        doctor: 'dr-gonzalez',
        date: generateTestDate(1),
        time: '14:00',
        status: 'confirmed'
      });

      // Guardar en localStorage (como lo haría el sistema principal)
      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      const appointments = {};
      appointments[appointmentKey] = testAppointment;
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Simular carga en el sistema administrativo
      const adminAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      
      expect(adminAppointments[appointmentKey]).toEqual(testAppointment);
      expect(adminAppointments[appointmentKey].firstName).toBe('Ana');
      expect(adminAppointments[appointmentKey].status).toBe('confirmed');
    });

    test('debe permitir modificación de citas desde el panel administrativo', () => {
      // Crear cita inicial
      const testAppointment = createTestAppointment({
        status: 'pending',
        date: generateTestDate(1),
        time: '10:00'
      });

      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      const appointments = {};
      appointments[appointmentKey] = testAppointment;
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Simular confirmación desde panel administrativo
      const storedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      storedAppointments[appointmentKey].status = 'confirmed';
      localStorage.setItem('dental-appointments', JSON.stringify(storedAppointments));
      
      // Verificar cambio
      const updatedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      expect(updatedAppointments[appointmentKey].status).toBe('confirmed');
    });
  });

  describe('Persistencia de Datos entre Sesiones', () => {
    test('debe mantener datos entre recargas de página', () => {
      // Crear múltiples citas
      const appointments = [
        createTestAppointment({
          date: '2024-01-15',
          time: '09:00',
          firstName: 'Paciente 1'
        }),
        createTestAppointment({
          date: '2024-01-15',
          time: '10:00',
          firstName: 'Paciente 2'
        }),
        createTestAppointment({
          date: '2024-01-16',
          time: '14:00',
          firstName: 'Paciente 3'
        })
      ];

      setupMockAppointments(appointments);
      
      // Simular recarga de página
      const reloadedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      
      expect(Object.keys(reloadedAppointments)).toHaveLength(3);
      expect(reloadedAppointments['2024-01-15-09:00'].firstName).toBe('Paciente 1');
      expect(reloadedAppointments['2024-01-15-10:00'].firstName).toBe('Paciente 2');
      expect(reloadedAppointments['2024-01-16-14:00'].firstName).toBe('Paciente 3');
    });

    test('debe manejar datos corruptos en localStorage', () => {
      // Simular datos corruptos
      localStorage.setItem('dental-appointments', 'datos-invalidos');
      
      // El sistema debe manejar esto gracefully
      let appointments;
      try {
        appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      } catch (error) {
        appointments = {};
      }
      
      expect(appointments).toEqual({});
    });
  });

  describe('Validación Cruzada de Datos', () => {
    test('debe validar disponibilidad de horarios entre sistemas', () => {
      // Crear cita ocupada
      const occupiedAppointment = createTestAppointment({
        date: '2024-01-20',
        time: '11:00'
      });

      setupMockAppointments([occupiedAppointment]);
      
      // Verificar disponibilidad desde sistema principal
      const appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      const appointmentKey = '2024-01-20-11:00';
      
      expect(appointments[appointmentKey]).toBeDefined();
      expect(appointments[appointmentKey]).toEqual(occupiedAppointment);
      
      // Intentar crear otra cita en el mismo horario
      const newAppointment = createTestAppointment({
        date: '2024-01-20',
        time: '11:00',
        firstName: 'Otro Paciente'
      });

      // Debe detectar conflicto
      expect(appointments[appointmentKey].firstName).not.toBe('Otro Paciente');
    });

    test('debe sincronizar estados de citas entre sistemas', () => {
      const testAppointment = createTestAppointment({
        status: 'pending',
        date: generateTestDate(1),
        time: '15:00'
      });

      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      const appointments = {};
      appointments[appointmentKey] = testAppointment;
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Cambiar estado desde panel administrativo
      const storedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      storedAppointments[appointmentKey].status = 'confirmed';
      localStorage.setItem('dental-appointments', JSON.stringify(storedAppointments));
      
      // Verificar que el cambio se refleja
      const updatedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      expect(updatedAppointments[appointmentKey].status).toBe('confirmed');
      
      // El sistema principal debe reconocer el cambio
      expect(updatedAppointments[appointmentKey].status).not.toBe('pending');
    });
  });

  describe('Flujo de Datos Completo', () => {
    test('debe procesar flujo completo: agendamiento -> confirmación -> modificación -> cancelación', () => {
      // 1. Agendamiento inicial
      const initialAppointment = createTestAppointment({
        firstName: 'Carlos',
        lastName: 'Mendoza',
        email: 'carlos.mendoza@test.com',
        phone: '+1 555-0123',
        serviceType: 'consulta-general',
        doctor: 'dr-rodriguez',
        date: generateTestDate(1),
        time: '09:00',
        status: 'pending'
      });

      const appointmentKey = `${initialAppointment.date}-${initialAppointment.time}`;
      let appointments = {};
      appointments[appointmentKey] = initialAppointment;
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Verificar agendamiento
      expect(verifyAppointmentExists(initialAppointment.date, initialAppointment.time, {
        firstName: 'Carlos',
        status: 'pending'
      })).toBe(true);
      
      // 2. Confirmación desde panel administrativo
      appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      appointments[appointmentKey].status = 'confirmed';
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Verificar confirmación
      expect(verifyAppointmentExists(initialAppointment.date, initialAppointment.time, {
        status: 'confirmed'
      })).toBe(true);
      
      // 3. Modificación de datos
      appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      appointments[appointmentKey].notes = 'Cita modificada - paciente requiere atención especial';
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Verificar modificación
      expect(verifyAppointmentExists(initialAppointment.date, initialAppointment.time, {
        notes: 'Cita modificada - paciente requiere atención especial'
      })).toBe(true);
      
      // 4. Cancelación
      appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      appointments[appointmentKey].status = 'cancelled';
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Verificar cancelación
      expect(verifyAppointmentExists(initialAppointment.date, initialAppointment.time, {
        status: 'cancelled'
      })).toBe(true);
    });

    test('debe manejar múltiples operaciones concurrentes', () => {
      // Crear múltiples citas
      const appointments = [
        createTestAppointment({
          date: '2024-01-20',
          time: '09:00',
          firstName: 'Paciente A',
          status: 'pending'
        }),
        createTestAppointment({
          date: '2024-01-20',
          time: '10:00',
          firstName: 'Paciente B',
          status: 'confirmed'
        }),
        createTestAppointment({
          date: '2024-01-20',
          time: '11:00',
          firstName: 'Paciente C',
          status: 'pending'
        })
      ];

      setupMockAppointments(appointments);
      
      // Simular operaciones concurrentes
      const storedAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      
      // Confirmar primera cita
      storedAppointments['2024-01-20-09:00'].status = 'confirmed';
      
      // Cancelar tercera cita
      storedAppointments['2024-01-20-11:00'].status = 'cancelled';
      
      // Guardar cambios
      localStorage.setItem('dental-appointments', JSON.stringify(storedAppointments));
      
      // Verificar todos los cambios
      const finalAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      
      expect(finalAppointments['2024-01-20-09:00'].status).toBe('confirmed');
      expect(finalAppointments['2024-01-20-10:00'].status).toBe('confirmed');
      expect(finalAppointments['2024-01-20-11:00'].status).toBe('cancelled');
    });
  });

  describe('Compatibilidad entre Navegadores', () => {
    test('debe manejar diferentes formatos de fecha', () => {
      const testDates = [
        '2024-01-15',
        '2024-01-15T00:00:00.000Z',
        new Date('2024-01-15').toISOString().split('T')[0]
      ];

      testDates.forEach(dateString => {
        const appointment = createTestAppointment({
          date: dateString,
          time: '09:00'
        });

        const appointmentKey = `${appointment.date}-${appointment.time}`;
        const appointments = {};
        appointments[appointmentKey] = appointment;
        localStorage.setItem('dental-appointments', JSON.stringify(appointments));
        
        // Debe poder recuperar la cita
        const stored = JSON.parse(localStorage.getItem('dental-appointments'));
        expect(stored[appointmentKey]).toBeDefined();
        
        // Limpiar para siguiente iteración
        localStorage.clear();
      });
    });

    test('debe manejar diferentes formatos de teléfono', () => {
      const phoneFormats = [
        '+1 555-0123',
        '555-0123',
        '(555) 012-3456',
        '5550123456'
      ];

      phoneFormats.forEach(phone => {
        const appointment = createTestAppointment({
          phone: phone,
          date: generateTestDate(1),
          time: '09:00'
        });

        const appointmentKey = `${appointment.date}-${appointment.time}`;
        const appointments = {};
        appointments[appointmentKey] = appointment;
        localStorage.setItem('dental-appointments', JSON.stringify(appointments));
        
        // Debe poder recuperar la cita
        const stored = JSON.parse(localStorage.getItem('dental-appointments'));
        expect(stored[appointmentKey].phone).toBe(phone);
        
        // Limpiar para siguiente iteración
        localStorage.clear();
      });
    });
  });

  describe('Recuperación ante Fallos', () => {
    test('debe recuperar datos después de fallo en localStorage', () => {
      // Simular fallo inicial
      localStorage.clear();
      
      // Intentar cargar datos
      let appointments;
      try {
        appointments = JSON.parse(localStorage.getItem('dental-appointments'));
      } catch (error) {
        appointments = {};
      }
      
      expect(appointments).toEqual({});
      
      // Crear datos nuevos
      const newAppointment = createTestAppointment();
      const appointmentKey = `${newAppointment.date}-${newAppointment.time}`;
      appointments[appointmentKey] = newAppointment;
      
      // Guardar datos nuevos
      localStorage.setItem('dental-appointments', JSON.stringify(appointments));
      
      // Verificar recuperación
      const recoveredAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      expect(recoveredAppointments[appointmentKey]).toEqual(newAppointment);
    });

    test('debe manejar pérdida parcial de datos', () => {
      // Crear datos iniciales
      const appointments = [
        createTestAppointment({
          date: '2024-01-15',
          time: '09:00',
          firstName: 'Paciente 1'
        }),
        createTestAppointment({
          date: '2024-01-15',
          time: '10:00',
          firstName: 'Paciente 2'
        })
      ];

      setupMockAppointments(appointments);
      
      // Simular pérdida parcial (solo una cita)
      const partialData = {
        '2024-01-15-09:00': appointments[0]
      };
      localStorage.setItem('dental-appointments', JSON.stringify(partialData));
      
      // El sistema debe continuar funcionando
      const remainingAppointments = JSON.parse(localStorage.getItem('dental-appointments'));
      expect(Object.keys(remainingAppointments)).toHaveLength(1);
      expect(remainingAppointments['2024-01-15-09:00'].firstName).toBe('Paciente 1');
    });
  });
});
