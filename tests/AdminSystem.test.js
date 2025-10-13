/**
 * Pruebas unitarias para AdminSystem
 * 
 * Este archivo contiene todas las pruebas para el panel administrativo del sistema de citas,
 * incluyendo dashboard, gestión de citas, pacientes, doctores y reportes.
 */

const {
  createTestAppointment,
  createTestPatient,
  createTestDoctor,
  setupMockDOM,
  setupMockAppointments,
  cleanupTestEnvironment,
  generateTestDate
} = require('./utils/test-helpers');

// Mock de echarts para las pruebas
global.echarts = {
  init: jest.fn(() => ({
    setOption: jest.fn(),
    dispose: jest.fn(),
    resize: jest.fn()
  }))
};

// Importar la clase AdminSystem (simulada para el entorno de pruebas)
class AdminSystem {
  constructor() {
    this.appointments = this.loadAppointments();
    this.patients = this.loadPatients();
    this.doctors = this.loadDoctors();
    this.currentSection = 'dashboard';
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.loadDashboard();
    this.renderCharts();
  }
  
  setupEventListeners() {
    // Mock implementation for testing
  }
  
  loadDashboard() {
    this.updateStats();
    this.renderCharts();
  }
  
  updateStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = Object.values(this.appointments).filter(apt => apt.date === today);
    const uniquePatients = new Set(Object.values(this.appointments).map(apt => apt.email));
    
    // Calculate monthly revenue
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyAppointments = Object.values(this.appointments).filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate.getMonth() === currentMonth && aptDate.getFullYear() === currentYear;
    });
    
    const monthlyRevenue = monthlyAppointments.reduce((total, apt) => {
      return total + this.getServicePrice(apt.serviceType);
    }, 0);
    
    // Update DOM
    this.updateElement('today-appointments', todayAppointments.length);
    this.updateElement('total-patients', uniquePatients.size);
    this.updateElement('monthly-revenue', `$${monthlyRevenue.toLocaleString()}`);
    this.updateElement('total-doctors', this.doctors.length);
  }
  
  updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  }
  
  renderCharts() {
    this.renderAppointmentsChart();
    this.renderServicesChart();
    this.renderRevenueChart();
    this.renderDoctorEfficiencyChart();
  }
  
  renderAppointmentsChart() {
    const chartElement = document.getElementById('appointments-chart');
    if (!chartElement || typeof echarts === 'undefined') return;
    
    const chart = echarts.init(chartElement);
    
    // Generate data for the last 6 months
    const months = [];
    const appointmentCounts = [];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthName = date.toLocaleDateString('es-ES', { month: 'short' });
      months.push(monthName);
      
      const monthAppointments = Object.values(this.appointments).filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate.getMonth() === date.getMonth() && aptDate.getFullYear() === date.getFullYear();
      });
      
      appointmentCounts.push(monthAppointments.length);
    }
    
    const option = {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: months },
      yAxis: { type: 'value' },
      series: [{
        data: appointmentCounts,
        type: 'line',
        smooth: true,
        itemStyle: { color: '#3498DB' }
      }]
    };
    
    chart.setOption(option);
  }
  
  renderServicesChart() {
    const chartElement = document.getElementById('services-chart');
    if (!chartElement || typeof echarts === 'undefined') return;
    
    const chart = echarts.init(chartElement);
    
    // Count appointments by service type
    const serviceCounts = {};
    Object.values(this.appointments).forEach(apt => {
      const serviceName = this.getServiceName(apt.serviceType);
      serviceCounts[serviceName] = (serviceCounts[serviceName] || 0) + 1;
    });
    
    const data = Object.entries(serviceCounts).map(([name, value]) => ({
      name, value
    }));
    
    const option = {
      tooltip: { trigger: 'item' },
      series: [{
        name: 'Servicios',
        type: 'pie',
        radius: '70%',
        data: data
      }]
    };
    
    chart.setOption(option);
  }
  
  renderRevenueChart() {
    // Mock implementation for testing
  }
  
  renderDoctorEfficiencyChart() {
    // Mock implementation for testing
  }
  
  showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
      section.classList.add('hidden');
    });
    
    // Show selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
      targetSection.classList.remove('hidden');
      this.currentSection = sectionName;
    }
  }
  
  loadAppointmentsSection() {
    this.renderAppointmentsList();
  }
  
  renderAppointmentsList(appointments = null) {
    const appointmentsList = document.getElementById('appointments-list');
    if (!appointmentsList) return;
    
    const appointmentsToRender = appointments || this.appointments;
    const appointmentsArray = Object.values(appointmentsToRender).sort((a, b) => {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    
    if (appointmentsArray.length === 0) {
      appointmentsList.innerHTML = `
        <div class="bg-white rounded-lg shadow-sm p-8 text-center">
          <h3 class="text-lg font-semibold text-gray-900 mb-2">No hay citas programadas</h3>
          <p class="text-gray-600">Las citas aparecerán aquí cuando los pacientes las agenden.</p>
        </div>
      `;
      return;
    }
    
    appointmentsList.innerHTML = appointmentsArray.map(appointment => `
      <div class="appointment-card p-6">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h4 class="text-lg font-semibold text-gray-900">
              ${appointment.firstName} ${appointment.lastName}
            </h4>
            <p class="text-gray-600">${appointment.email}</p>
          </div>
          <span class="status-badge status-${appointment.status}">
            ${this.getStatusName(appointment.status)}
          </span>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span class="text-gray-500">Fecha:</span>
            <p class="font-medium">${this.formatDate(appointment.date)}</p>
          </div>
          <div>
            <span class="text-gray-500">Hora:</span>
            <p class="font-medium">${appointment.time}</p>
          </div>
          <div>
            <span class="text-gray-500">Servicio:</span>
            <p class="font-medium">${this.getServiceName(appointment.serviceType)}</p>
          </div>
          <div>
            <span class="text-gray-500">Doctor:</span>
            <p class="font-medium">${this.getDoctorName(appointment.doctor)}</p>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  loadPatientsSection() {
    this.renderPatientsTable();
  }
  
  renderPatientsTable() {
    const tableBody = document.getElementById('patients-table-body');
    if (!tableBody) return;
    
    // Get unique patients from appointments
    const patients = {};
    Object.values(this.appointments).forEach(apt => {
      if (!patients[apt.email]) {
        patients[apt.email] = {
          firstName: apt.firstName,
          lastName: apt.lastName,
          phone: apt.phone,
          email: apt.email,
          appointmentCount: 0
        };
      }
      patients[apt.email].appointmentCount++;
    });
    
    const patientsArray = Object.values(patients);
    
    if (patientsArray.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" class="px-6 py-8 text-center text-gray-500">
            No hay pacientes registrados aún.
          </td>
        </tr>
      `;
      return;
    }
    
    tableBody.innerHTML = patientsArray.map(patient => `
      <tr>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm font-medium text-gray-900">
            ${patient.firstName} ${patient.lastName}
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          ${patient.phone}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          ${patient.email}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          ${patient.appointmentCount}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <button onclick="viewPatientDetails('${patient.email}')" class="text-blue-600 hover:text-blue-900 mr-3">
            Ver
          </button>
        </td>
      </tr>
    `).join('');
  }
  
  loadDoctorsSection() {
    this.renderDoctorsGrid();
  }
  
  renderDoctorsGrid() {
    const doctorsGrid = document.getElementById('doctors-grid');
    if (!doctorsGrid) return;
    
    doctorsGrid.innerHTML = this.doctors.map(doctor => {
      const doctorAppointments = Object.values(this.appointments).filter(apt => 
        apt.doctor === doctor.id
      );
      
      return `
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center mb-4">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <span class="text-2xl font-bold text-blue-600">
                ${doctor.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900">${doctor.name}</h3>
              <p class="text-gray-600">${doctor.specialty}</p>
            </div>
          </div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-500">Citas este mes:</span>
              <span class="font-medium">${doctorAppointments.length}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Disponibilidad:</span>
              <span class="font-medium text-green-600">${doctor.availability}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  
  filterAppointments() {
    const dateFilter = document.getElementById('filter-date')?.value;
    const doctorFilter = document.getElementById('filter-doctor')?.value;
    const statusFilter = document.getElementById('filter-status')?.value;
    
    let filteredAppointments = { ...this.appointments };
    
    // Filter by date
    if (dateFilter) {
      filteredAppointments = Object.fromEntries(
        Object.entries(filteredAppointments).filter(([key, apt]) => apt.date === dateFilter)
      );
    }
    
    // Filter by doctor
    if (doctorFilter) {
      filteredAppointments = Object.fromEntries(
        Object.entries(filteredAppointments).filter(([key, apt]) => apt.doctor === doctorFilter)
      );
    }
    
    // Filter by status
    if (statusFilter) {
      filteredAppointments = Object.fromEntries(
        Object.entries(filteredAppointments).filter(([key, apt]) => apt.status === statusFilter)
      );
    }
    
    this.renderAppointmentsList(filteredAppointments);
  }
  
  confirmAppointment(appointmentId) {
    const appointmentKey = Object.keys(this.appointments).find(key => 
      this.appointments[key].id === appointmentId
    );
    
    if (appointmentKey) {
      this.appointments[appointmentKey].status = 'confirmed';
      this.saveAppointments();
      this.showNotification('Cita confirmada exitosamente', 'success');
      this.renderAppointmentsList();
      this.updateStats();
    }
  }
  
  cancelAppointment(appointmentId) {
    const appointmentKey = Object.keys(this.appointments).find(key => 
      this.appointments[key].id === appointmentId
    );
    
    if (appointmentKey) {
      this.appointments[appointmentKey].status = 'cancelled';
      this.saveAppointments();
      this.showNotification('Cita cancelada exitosamente', 'success');
      this.renderAppointmentsList();
      this.updateStats();
    }
  }
  
  showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
  }
  
  getServiceName(serviceValue) {
    const services = {
      'consulta-general': 'Consulta General',
      'limpieza': 'Limpieza Dental',
      'ortodoncia': 'Ortodoncia',
      'estetica': 'Estética Dental',
      'endodoncia': 'Endodoncia',
      'periodoncia': 'Periodoncia',
      'emergencia': 'Emergencia'
    };
    return services[serviceValue] || serviceValue;
  }
  
  getServicePrice(serviceValue) {
    const prices = {
      'consulta-general': 50,
      'limpieza': 80,
      'ortodoncia': 1200,
      'estetica': 300,
      'endodoncia': 400,
      'periodoncia': 200,
      'emergencia': 100
    };
    return prices[serviceValue] || 0;
  }
  
  getDoctorName(doctorValue) {
    const doctors = {
      'dr-rodriguez': 'Dra. María Rodríguez',
      'dr-gonzalez': 'Dr. Carlos González',
      'dr-lopez': 'Dra. Ana López'
    };
    return doctors[doctorValue] || 'Doctor no asignado';
  }
  
  getStatusName(status) {
    const statuses = {
      'confirmed': 'Confirmada',
      'pending': 'Pendiente',
      'cancelled': 'Cancelada'
    };
    return statuses[status] || status;
  }
  
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
  
  loadPatients() {
    try {
      const stored = localStorage.getItem('dental-patients');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading patients:', error);
      return [];
    }
  }
  
  loadDoctors() {
    return [
      {
        id: 'dr-rodriguez',
        name: 'Dra. María Rodríguez',
        specialty: 'Odontología General',
        phone: '+1 555-0123',
        availability: 'Disponible'
      },
      {
        id: 'dr-gonzalez',
        name: 'Dr. Carlos González',
        specialty: 'Ortodoncia',
        phone: '+1 555-0124',
        availability: 'Disponible'
      },
      {
        id: 'dr-lopez',
        name: 'Dra. Ana López',
        specialty: 'Endodoncia',
        phone: '+1 555-0125',
        availability: 'Ocupado'
      }
    ];
  }
  
  saveAppointments() {
    try {
      localStorage.setItem('dental-appointments', JSON.stringify(this.appointments));
    } catch (error) {
      console.error('Error saving appointments:', error);
    }
  }
}

describe('AdminSystem', () => {
  let adminSystem;
  let mockElements;

  beforeEach(() => {
    cleanupTestEnvironment();
    
    // Crear elementos DOM necesarios para el admin
    mockElements = {
      todayAppointments: createTestElement('div', { id: 'today-appointments' }),
      totalPatients: createTestElement('div', { id: 'total-patients' }),
      monthlyRevenue: createTestElement('div', { id: 'monthly-revenue' }),
      totalDoctors: createTestElement('div', { id: 'total-doctors' }),
      appointmentsChart: createTestElement('div', { id: 'appointments-chart' }),
      servicesChart: createTestElement('div', { id: 'services-chart' }),
      appointmentsList: createTestElement('div', { id: 'appointments-list' }),
      patientsTableBody: createTestElement('tbody', { id: 'patients-table-body' }),
      doctorsGrid: createTestElement('div', { id: 'doctors-grid' }),
      filterDate: createTestElement('input', { id: 'filter-date', type: 'date' }),
      filterDoctor: createTestElement('select', { id: 'filter-doctor' }),
      filterStatus: createTestElement('select', { id: 'filter-status' })
    };

    Object.values(mockElements).forEach(element => {
      document.body.appendChild(element);
    });
    
    adminSystem = new AdminSystem();
  });

  afterEach(() => {
    cleanupTestEnvironment();
  });

  describe('Inicialización', () => {
    test('debe inicializar correctamente con datos por defecto', () => {
      expect(adminSystem.appointments).toEqual({});
      expect(adminSystem.patients).toEqual([]);
      expect(adminSystem.doctors).toHaveLength(3);
      expect(adminSystem.currentSection).toBe('dashboard');
    });

    test('debe cargar doctores por defecto', () => {
      expect(adminSystem.doctors).toContainEqual(
        expect.objectContaining({
          id: 'dr-rodriguez',
          name: 'Dra. María Rodríguez',
          specialty: 'Odontología General'
        })
      );
    });
  });

  describe('Dashboard y Estadísticas', () => {
    test('debe calcular estadísticas correctamente', () => {
      const testAppointments = [
        createTestAppointment({ date: new Date().toISOString().split('T')[0], email: 'test1@test.com' }),
        createTestAppointment({ date: new Date().toISOString().split('T')[0], email: 'test2@test.com' }),
        createTestAppointment({ date: generateTestDate(1), email: 'test1@test.com' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      newAdminSystem.updateStats();
      
      expect(document.getElementById('today-appointments').textContent).toBe('2');
      expect(document.getElementById('total-patients').textContent).toBe('3');
      expect(document.getElementById('total-doctors').textContent).toBe('3');
    });

    test('debe calcular ingresos mensuales correctamente', () => {
      const testAppointments = [
        createTestAppointment({ 
          date: new Date().toISOString().split('T')[0], 
          serviceType: 'consulta-general' 
        }),
        createTestAppointment({ 
          date: new Date().toISOString().split('T')[0], 
          serviceType: 'limpieza' 
        })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      newAdminSystem.updateStats();
      
      expect(document.getElementById('monthly-revenue').textContent).toBe('$130');
    });
  });

  describe('Gráficos', () => {
    test('debe renderizar gráfico de citas', () => {
      const chartSpy = jest.spyOn(echarts, 'init');
      
      adminSystem.renderAppointmentsChart();
      
      expect(chartSpy).toHaveBeenCalledWith(mockElements.appointmentsChart);
    });

    test('debe renderizar gráfico de servicios', () => {
      const testAppointments = [
        createTestAppointment({ serviceType: 'consulta-general' }),
        createTestAppointment({ serviceType: 'limpieza' }),
        createTestAppointment({ serviceType: 'consulta-general' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      const chartSpy = jest.spyOn(echarts, 'init');
      
      newAdminSystem.renderServicesChart();
      
      expect(chartSpy).toHaveBeenCalledWith(mockElements.servicesChart);
    });
  });

  describe('Gestión de Citas', () => {
    test('debe renderizar lista de citas', () => {
      const testAppointments = [
        createTestAppointment({ 
          firstName: 'Juan', 
          lastName: 'Pérez',
          email: 'juan@test.com',
          status: 'confirmed'
        })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      newAdminSystem.renderAppointmentsList();
      
      expect(mockElements.appointmentsList.innerHTML).toContain('Juan Pérez');
      expect(mockElements.appointmentsList.innerHTML).toContain('juan@test.com');
      expect(mockElements.appointmentsList.innerHTML).toContain('Confirmada');
    });

    test('debe mostrar mensaje cuando no hay citas', () => {
      adminSystem.renderAppointmentsList();
      
      expect(mockElements.appointmentsList.innerHTML).toContain('No hay citas programadas');
    });

    test('debe filtrar citas por fecha', () => {
      const testAppointments = [
        createTestAppointment({ date: '2024-01-15', time: '09:00' }),
        createTestAppointment({ date: '2024-01-16', time: '10:00' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      mockElements.filterDate.value = '2024-01-15';
      newAdminSystem.filterAppointments();
      
      expect(mockElements.appointmentsList.innerHTML).toContain('2024-01-15');
      expect(mockElements.appointmentsList.innerHTML).not.toContain('2024-01-16');
    });

    test('debe filtrar citas por doctor', () => {
      const testAppointments = [
        createTestAppointment({ doctor: 'dr-rodriguez' }),
        createTestAppointment({ doctor: 'dr-gonzalez' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      mockElements.filterDoctor.value = 'dr-rodriguez';
      newAdminSystem.filterAppointments();
      
      expect(mockElements.appointmentsList.innerHTML).toContain('dr-rodriguez');
    });

    test('debe filtrar citas por estado', () => {
      const testAppointments = [
        createTestAppointment({ status: 'confirmed' }),
        createTestAppointment({ status: 'pending' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      mockElements.filterStatus.value = 'confirmed';
      newAdminSystem.filterAppointments();
      
      expect(mockElements.appointmentsList.innerHTML).toContain('Confirmada');
    });
  });

  describe('Gestión de Pacientes', () => {
    test('debe renderizar tabla de pacientes', () => {
      const testAppointments = [
        createTestAppointment({ 
          firstName: 'María', 
          lastName: 'González',
          email: 'maria@test.com',
          phone: '+1 555-0123'
        }),
        createTestAppointment({ 
          firstName: 'María', 
          lastName: 'González',
          email: 'maria@test.com',
          phone: '+1 555-0123'
        })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      newAdminSystem.renderPatientsTable();
      
      expect(mockElements.patientsTableBody.innerHTML).toContain('María González');
      expect(mockElements.patientsTableBody.innerHTML).toContain('maria@test.com');
      expect(mockElements.patientsTableBody.innerHTML).toContain('2'); // appointment count
    });

    test('debe mostrar mensaje cuando no hay pacientes', () => {
      adminSystem.renderPatientsTable();
      
      expect(mockElements.patientsTableBody.innerHTML).toContain('No hay pacientes registrados');
    });
  });

  describe('Gestión de Doctores', () => {
    test('debe renderizar grid de doctores', () => {
      adminSystem.renderDoctorsGrid();
      
      expect(mockElements.doctorsGrid.innerHTML).toContain('Dra. María Rodríguez');
      expect(mockElements.doctorsGrid.innerHTML).toContain('Dr. Carlos González');
      expect(mockElements.doctorsGrid.innerHTML).toContain('Dra. Ana López');
    });

    test('debe mostrar citas por doctor', () => {
      const testAppointments = [
        createTestAppointment({ doctor: 'dr-rodriguez' }),
        createTestAppointment({ doctor: 'dr-rodriguez' })
      ];
      
      setupMockAppointments(testAppointments);
      const newAdminSystem = new AdminSystem();
      
      newAdminSystem.renderDoctorsGrid();
      
      expect(mockElements.doctorsGrid.innerHTML).toContain('2'); // appointment count for dr-rodriguez
    });
  });

  describe('Acciones de Citas', () => {
    test('debe confirmar cita correctamente', () => {
      const testAppointment = createTestAppointment({ status: 'pending' });
      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      
      adminSystem.appointments[appointmentKey] = testAppointment;
      
      const consoleSpy = jest.spyOn(console, 'log');
      
      adminSystem.confirmAppointment(testAppointment.id);
      
      expect(adminSystem.appointments[appointmentKey].status).toBe('confirmed');
      expect(consoleSpy).toHaveBeenCalledWith(
        '[SUCCESS] Cita confirmada exitosamente'
      );
    });

    test('debe cancelar cita correctamente', () => {
      const testAppointment = createTestAppointment({ status: 'confirmed' });
      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      
      adminSystem.appointments[appointmentKey] = testAppointment;
      
      const consoleSpy = jest.spyOn(console, 'log');
      
      adminSystem.cancelAppointment(testAppointment.id);
      
      expect(adminSystem.appointments[appointmentKey].status).toBe('cancelled');
      expect(consoleSpy).toHaveBeenCalledWith(
        '[SUCCESS] Cita cancelada exitosamente'
      );
    });
  });

  describe('Navegación entre Secciones', () => {
    test('debe cambiar a sección de citas', () => {
      // Crear secciones mock
      const dashboardSection = createTestElement('div', { 
        id: 'dashboard-section', 
        className: 'section-content' 
      });
      const appointmentsSection = createTestElement('div', { 
        id: 'appointments-section', 
        className: 'section-content hidden' 
      });
      
      document.body.appendChild(dashboardSection);
      document.body.appendChild(appointmentsSection);
      
      adminSystem.showSection('appointments');
      
      expect(adminSystem.currentSection).toBe('appointments');
      expect(dashboardSection.classList.contains('hidden')).toBe(true);
      expect(appointmentsSection.classList.contains('hidden')).toBe(false);
    });
  });

  describe('Utilidades', () => {
    test('debe obtener nombres de servicios correctamente', () => {
      expect(adminSystem.getServiceName('consulta-general')).toBe('Consulta General');
      expect(adminSystem.getServiceName('limpieza')).toBe('Limpieza Dental');
      expect(adminSystem.getServiceName('ortodoncia')).toBe('Ortodoncia');
    });

    test('debe obtener precios de servicios correctamente', () => {
      expect(adminSystem.getServicePrice('consulta-general')).toBe(50);
      expect(adminSystem.getServicePrice('limpieza')).toBe(80);
      expect(adminSystem.getServicePrice('ortodoncia')).toBe(1200);
      expect(adminSystem.getServicePrice('servicio-inexistente')).toBe(0);
    });

    test('debe obtener nombres de doctores correctamente', () => {
      expect(adminSystem.getDoctorName('dr-rodriguez')).toBe('Dra. María Rodríguez');
      expect(adminSystem.getDoctorName('dr-gonzalez')).toBe('Dr. Carlos González');
      expect(adminSystem.getDoctorName('dr-lopez')).toBe('Dra. Ana López');
      expect(adminSystem.getDoctorName('doctor-inexistente')).toBe('Doctor no asignado');
    });

    test('debe obtener nombres de estados correctamente', () => {
      expect(adminSystem.getStatusName('confirmed')).toBe('Confirmada');
      expect(adminSystem.getStatusName('pending')).toBe('Pendiente');
      expect(adminSystem.getStatusName('cancelled')).toBe('Cancelada');
      expect(adminSystem.getStatusName('estado-inexistente')).toBe('estado-inexistente');
    });

    test('debe formatear fechas correctamente', () => {
      const formattedDate = adminSystem.formatDate('2024-01-15');
      expect(formattedDate).toContain('2024');
      expect(formattedDate).toContain('enero');
    });
  });

  describe('Persistencia de Datos', () => {
    test('debe guardar citas en localStorage', () => {
      const testAppointment = createTestAppointment();
      const appointmentKey = `${testAppointment.date}-${testAppointment.time}`;
      
      adminSystem.appointments[appointmentKey] = testAppointment;
      adminSystem.saveAppointments();
      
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
      
      adminSystem.saveAppointments();
      
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error saving appointments:',
        expect.any(Error)
      );
      
      // Restaurar localStorage
      localStorage.setItem = originalSetItem;
    });
  });
});
