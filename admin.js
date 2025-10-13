// Panel Administrativo - Sistema de Citas Odontológicas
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
        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(nav => nav.classList.remove('bg-white/20'));
                item.classList.add('bg-white/20');
            });
        });
        
        // Filter appointments
        const filterDate = document.getElementById('filter-date');
        const filterDoctor = document.getElementById('filter-doctor');
        const filterStatus = document.getElementById('filter-status');
        
        if (filterDate) {
            filterDate.addEventListener('change', () => this.filterAppointments());
        }
        if (filterDoctor) {
            filterDoctor.addEventListener('change', () => this.filterAppointments());
        }
        if (filterStatus) {
            filterStatus.addEventListener('change', () => this.filterAppointments());
        }
        
        // Add appointment form
        const addAppointmentForm = document.getElementById('add-appointment-form');
        if (addAppointmentForm) {
            addAppointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddAppointment();
            });
        }
        
        // Set minimum date for appointment date picker
        const addDateInput = document.getElementById('add-date');
        if (addDateInput) {
            const today = new Date();
            today.setDate(today.getDate() + 1); // Tomorrow as minimum
            addDateInput.min = today.toISOString().split('T')[0];
        }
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
            tooltip: {
                trigger: 'axis'
            },
            xAxis: {
                type: 'category',
                data: months
            },
            yAxis: {
                type: 'value'
            },
            series: [{
                data: appointmentCounts,
                type: 'line',
                smooth: true,
                itemStyle: {
                    color: '#3498DB'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(52, 152, 219, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(52, 152, 219, 0.05)'
                        }]
                    }
                }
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
            name,
            value
        }));
        
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: {c} ({d}%)'
            },
            series: [{
                name: 'Servicios',
                type: 'pie',
                radius: '70%',
                data: data,
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                itemStyle: {
                    color: function(params) {
                        const colors = ['#3498DB', '#2ECC71', '#F39C12', '#E74C3C', '#9B59B6', '#1ABC9C'];
                        return colors[params.dataIndex % colors.length];
                    }
                }
            }]
        };
        
        chart.setOption(option);
    }
    
    renderRevenueChart() {
        const chartElement = document.getElementById('revenue-chart');
        if (!chartElement || typeof echarts === 'undefined') return;
        
        const chart = echarts.init(chartElement);
        
        // Generate revenue data for the last 6 months
        const months = [];
        const revenueData = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const monthName = date.toLocaleDateString('es-ES', { month: 'short' });
            months.push(monthName);
            
            const monthAppointments = Object.values(this.appointments).filter(apt => {
                const aptDate = new Date(apt.date);
                return aptDate.getMonth() === date.getMonth() && aptDate.getFullYear() === date.getFullYear();
            });
            
            const monthlyRevenue = monthAppointments.reduce((total, apt) => {
                return total + this.getServicePrice(apt.serviceType);
            }, 0);
            
            revenueData.push(monthlyRevenue);
        }
        
        const option = {
            tooltip: {
                trigger: 'axis',
                formatter: function(params) {
                    return params[0].name + '<br/>' + 
                           params[0].seriesName + ': $' + params[0].value.toLocaleString();
                }
            },
            xAxis: {
                type: 'category',
                data: months
            },
            yAxis: {
                type: 'value',
                axisLabel: {
                    formatter: '${value}'
                }
            },
            series: [{
                name: 'Ingresos',
                data: revenueData,
                type: 'bar',
                itemStyle: {
                    color: '#2ECC71'
                }
            }]
        };
        
        chart.setOption(option);
    }
    
    renderDoctorEfficiencyChart() {
        const chartElement = document.getElementById('doctor-efficiency-chart');
        if (!chartElement || typeof echarts === 'undefined') return;
        
        const chart = echarts.init(chartElement);
        
        // Calculate appointments per doctor
        const doctorAppointments = {};
        Object.values(this.appointments).forEach(apt => {
            const doctorName = this.getDoctorName(apt.doctor || 'dr-rodriguez');
            doctorAppointments[doctorName] = (doctorAppointments[doctorName] || 0) + 1;
        });
        
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            xAxis: {
                type: 'value'
            },
            yAxis: {
                type: 'category',
                data: Object.keys(doctorAppointments)
            },
            series: [{
                name: 'Citas',
                type: 'bar',
                data: Object.values(doctorAppointments),
                itemStyle: {
                    color: '#9B59B6'
                }
            }]
        };
        
        chart.setOption(option);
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
            
            // Load section-specific data
            switch (sectionName) {
                case 'appointments':
                    this.loadAppointmentsSection();
                    break;
                case 'patients':
                    this.loadPatientsSection();
                    break;
                case 'doctors':
                    this.loadDoctorsSection();
                    break;
                case 'reports':
                    this.loadReportsSection();
                    break;
            }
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
                    <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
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
                    <div class="flex items-center space-x-2">
                        <span class="status-badge status-${appointment.status}">
                            ${this.getStatusName(appointment.status)}
                        </span>
                        <button onclick="showAppointmentDetails('${appointment.id}')" class="text-blue-600 hover:text-blue-800">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                        </button>
                    </div>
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
                
                <div class="mt-4 flex justify-between items-center">
                    <div class="text-sm text-gray-500">
                        Tel: ${appointment.phone}
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="confirmAppointment('${appointment.id}')" class="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                            Confirmar
                        </button>
                        <button onclick="cancelAppointment('${appointment.id}')" class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors">
                            Cancelar
                        </button>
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
                    <button onclick="editPatient('${patient.email}')" class="text-yellow-600 hover:text-yellow-900">
                        Editar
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
                        <div class="flex justify-between">
                            <span class="text-gray-500">Teléfono:</span>
                            <span class="font-medium">${doctor.phone}</span>
                        </div>
                    </div>
                    
                    <div class="mt-4 flex space-x-2">
                        <button onclick="editDoctor('${doctor.id}')" class="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                            Editar
                        </button>
                        <button onclick="viewDoctorSchedule('${doctor.id}')" class="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
                            Horario
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    loadReportsSection() {
        // Reports section is already rendered with charts
        // This method can be extended for additional report functionality
    }
    
    filterAppointments() {
        const dateFilter = document.getElementById('filter-date').value;
        const doctorFilter = document.getElementById('filter-doctor').value;
        const statusFilter = document.getElementById('filter-status').value;
        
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
    
    showAppointmentDetails(appointmentId) {
        const appointment = Object.values(this.appointments).find(apt => apt.id === appointmentId);
        if (!appointment) return;
        
        const modal = document.getElementById('appointment-modal');
        const content = document.getElementById('appointment-modal-content');
        
        if (!modal || !content) return;
        
        content.innerHTML = `
            <div class="space-y-6">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Paciente</label>
                        <p class="text-lg font-semibold">${appointment.firstName} ${appointment.lastName}</p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                        <p class="text-lg">${appointment.phone}</p>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <p class="text-lg">${appointment.email}</p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                        <span class="status-badge status-${appointment.status}">
                            ${this.getStatusName(appointment.status)}
                        </span>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                        <p class="text-lg">${this.formatDate(appointment.date)}</p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                        <p class="text-lg">${appointment.time}</p>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Servicio</label>
                        <p class="text-lg">${this.getServiceName(appointment.serviceType)}</p>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Doctor</label>
                        <p class="text-lg">${this.getDoctorName(appointment.doctor)}</p>
                    </div>
                </div>
                
                ${appointment.notes ? `
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Notas</label>
                    <p class="text-lg">${appointment.notes}</p>
                </div>
                ` : ''}
                
                <div class="flex space-x-3 pt-4 border-t">
                    <button onclick="confirmAppointment('${appointment.id}')" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                        Confirmar Cita
                    </button>
                    <button onclick="cancelAppointment('${appointment.id}')" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                        Cancelar Cita
                    </button>
                    <button onclick="rescheduleAppointment('${appointment.id}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Reprogramar
                    </button>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    
    closeAppointmentModal() {
        const modal = document.getElementById('appointment-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    }
    
    confirmAppointment(appointmentId) {
        const appointmentKey = Object.keys(this.appointments).find(key => 
            this.appointments[key].id === appointmentId
        );
        
        if (appointmentKey) {
            this.appointments[appointmentKey].status = 'confirmed';
            this.saveAppointments();
            this.showNotification('Cita confirmada exitosamente', 'success');
            this.closeAppointmentModal();
            this.renderAppointmentsList();
            this.updateStats();
        }
    }
    
    cancelAppointment(appointmentId) {
        if (!confirm('¿Estás seguro de que deseas cancelar esta cita?')) return;
        
        const appointmentKey = Object.keys(this.appointments).find(key => 
            this.appointments[key].id === appointmentId
        );
        
        if (appointmentKey) {
            this.appointments[appointmentKey].status = 'cancelled';
            this.saveAppointments();
            this.showNotification('Cita cancelada exitosamente', 'success');
            this.closeAppointmentModal();
            this.renderAppointmentsList();
            this.updateStats();
        }
    }
    
    rescheduleAppointment(appointmentId) {
        this.showNotification('Función de reprogramación en desarrollo', 'info');
    }
    
    generateReport(type) {
        this.showNotification(`Generando reporte ${type}...`, 'info');
        
        // Simulate report generation
        setTimeout(() => {
            this.showNotification(`Reporte ${type} generado exitosamente`, 'success');
        }, 2000);
    }
    
    // Add appointment functionality
    showAddAppointmentModal() {
        const modal = document.getElementById('add-appointment-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            // Reset form
            const form = document.getElementById('add-appointment-form');
            if (form) {
                form.reset();
            }
            
            // Set minimum date
            const addDateInput = document.getElementById('add-date');
            if (addDateInput) {
                const today = new Date();
                today.setDate(today.getDate() + 1);
                addDateInput.min = today.toISOString().split('T')[0];
            }
        }
    }
    
    closeAddAppointmentModal() {
        const modal = document.getElementById('add-appointment-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    }
    
    handleAddAppointment() {
        const formData = {
            firstName: document.getElementById('add-first-name').value.trim(),
            lastName: document.getElementById('add-last-name').value.trim(),
            phone: document.getElementById('add-phone').value.trim(),
            email: document.getElementById('add-email').value.trim(),
            date: document.getElementById('add-date').value,
            time: document.getElementById('add-time').value,
            serviceType: document.getElementById('add-service').value,
            doctor: document.getElementById('add-doctor').value,
            notes: document.getElementById('add-notes').value.trim()
        };
        
        // Validate required fields
        const requiredFields = ['firstName', 'lastName', 'phone', 'email', 'date', 'time', 'serviceType'];
        for (const field of requiredFields) {
            if (!formData[field]) {
                this.showNotification(`Por favor completa el campo ${field}`, 'error');
                return;
            }
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            this.showNotification('Por favor ingresa un email válido', 'error');
            return;
        }
        
        // Check if appointment slot is available
        const appointmentKey = `${formData.date}-${formData.time}`;
        if (this.appointments[appointmentKey]) {
            this.showNotification('El horario seleccionado no está disponible', 'error');
            return;
        }
        
        // Create new appointment
        const newAppointment = {
            id: this.generateAppointmentId(),
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            email: formData.email,
            doctor: formData.doctor,
            serviceType: formData.serviceType,
            notes: formData.notes,
            date: formData.date,
            time: formData.time,
            status: 'confirmed', // Admin-added appointments are confirmed by default
            createdAt: new Date().toISOString(),
            addedBy: 'admin'
        };
        
        // Add to appointments
        this.appointments[appointmentKey] = newAppointment;
        this.saveAppointments();
        
        // Update UI
        this.renderAppointmentsList();
        this.updateStats();
        this.closeAddAppointmentModal();
        
        // Show success message
        this.showNotification('Cita agregada exitosamente', 'success');
        
        // Optionally, refresh charts if they're visible
        if (this.currentSection === 'dashboard' || this.currentSection === 'reports') {
            this.renderCharts();
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
        
        switch (type) {
            case 'success':
                notification.classList.add('bg-green-500', 'text-white');
                break;
            case 'error':
                notification.classList.add('bg-red-500', 'text-white');
                break;
            case 'warning':
                notification.classList.add('bg-yellow-500', 'text-white');
                break;
            default:
                notification.classList.add('bg-blue-500', 'text-white');
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
    
    // Utility methods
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
    
    // Data management methods
    loadAppointments() {
        try {
            const stored = localStorage.getItem('dental-appointments');
            return stored ? JSON.parse(stored) : this.generateSampleAppointments();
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
    
    generateSampleAppointments() {
        const sampleAppointments = {};
        const today = new Date();
        
        // Generate some sample appointments for demo purposes
        const sampleData = [
            {
                firstName: 'Juan',
                lastName: 'Pérez',
                phone: '+1 555-0101',
                email: 'juan.perez@email.com',
                serviceType: 'consulta-general',
                doctor: 'dr-rodriguez',
                date: new Date(today.getTime() + 86400000).toISOString().split('T')[0], // Tomorrow
                time: '09:00',
                status: 'confirmed'
            },
            {
                firstName: 'María',
                lastName: 'Gómez',
                phone: '+1 555-0102',
                email: 'maria.gomez@email.com',
                serviceType: 'limpieza',
                doctor: 'dr-gonzalez',
                date: new Date(today.getTime() + 172800000).toISOString().split('T')[0], // Day after tomorrow
                time: '10:30',
                status: 'pending'
            },
            {
                firstName: 'Carlos',
                lastName: 'Rodríguez',
                phone: '+1 555-0103',
                email: 'carlos.rodriguez@email.com',
                serviceType: 'ortodoncia',
                doctor: 'dr-lopez',
                date: new Date(today.getTime() + 259200000).toISOString().split('T')[0], // 3 days from now
                time: '14:00',
                status: 'confirmed'
            }
        ];
        
        sampleData.forEach(apt => {
            const appointmentKey = `${apt.date}-${apt.time}`;
            sampleAppointments[appointmentKey] = {
                ...apt,
                id: this.generateAppointmentId(),
                notes: '',
                createdAt: new Date().toISOString()
            };
        });
        
        return sampleAppointments;
    }
    
    saveAppointments() {
        try {
            localStorage.setItem('dental-appointments', JSON.stringify(this.appointments));
        } catch (error) {
            console.error('Error saving appointments:', error);
        }
    }
    
    generateAppointmentId() {
        return 'APT-' + Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
}

// Global functions for UI interactions
function showSection(sectionName) {
    if (window.adminSystem) {
        window.adminSystem.showSection(sectionName);
    }
}

function filterAppointments() {
    if (window.adminSystem) {
        window.adminSystem.filterAppointments();
    }
}

function showAppointmentDetails(appointmentId) {
    if (window.adminSystem) {
        window.adminSystem.showAppointmentDetails(appointmentId);
    }
}

function closeAppointmentModal() {
    if (window.adminSystem) {
        window.adminSystem.closeAppointmentModal();
    }
}

function confirmAppointment(appointmentId) {
    if (window.adminSystem) {
        window.adminSystem.confirmAppointment(appointmentId);
    }
}

function cancelAppointment(appointmentId) {
    if (window.adminSystem) {
        window.adminSystem.cancelAppointment(appointmentId);
    }
}

function rescheduleAppointment(appointmentId) {
    if (window.adminSystem) {
        window.adminSystem.rescheduleAppointment(appointmentId);
    }
}

function generateReport(type) {
    if (window.adminSystem) {
        window.adminSystem.generateReport(type);
    }
}

function addPatient() {
    if (window.adminSystem) {
        window.adminSystem.showNotification('Función agregar paciente en desarrollo', 'info');
    }
}

function viewPatientDetails(email) {
    if (window.adminSystem) {
        window.adminSystem.showNotification('Función ver paciente en desarrollo', 'info');
    }
}

function editPatient(email) {
    if (window.adminSystem) {
        window.adminSystem.showNotification('Función editar paciente en desarrollo', 'info');
    }
}

function editDoctor(doctorId) {
    if (window.adminSystem) {
        window.adminSystem.showNotification('Función editar doctor en desarrollo', 'info');
    }
}

function viewDoctorSchedule(doctorId) {
    if (window.adminSystem) {
        window.adminSystem.showNotification('Función ver horario en desarrollo', 'info');
    }
}

function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        window.location.href = 'index.html';
    }
}

// Add appointment modal functions
function showAddAppointmentModal() {
    if (window.adminSystem) {
        window.adminSystem.showAddAppointmentModal();
    }
}

function closeAddAppointmentModal() {
    if (window.adminSystem) {
        window.adminSystem.closeAddAppointmentModal();
    }
}

// Initialize the admin system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.adminSystem = new AdminSystem();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdminSystem;
}