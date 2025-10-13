// Sistema de Citas Odontológicas - Funcionalidad Principal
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
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }
        
        // Quick appointment form
        const quickForm = document.getElementById('quick-appointment-form');
        if (quickForm) {
            quickForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleQuickAppointment();
            });
        }
        
        // Main appointment form
        const mainForm = document.getElementById('appointment-form');
        if (mainForm) {
            // Add real-time validation
            const inputs = mainForm.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearFieldError(input));
            });
        }
        
        // Calendar navigation
        const prevMonth = document.getElementById('prev-month');
        const nextMonth = document.getElementById('next-month');
        
        if (prevMonth) {
            prevMonth.addEventListener('click', () => {
                this.currentMonth--;
                if (this.currentMonth < 0) {
                    this.currentMonth = 11;
                    this.currentYear--;
                }
                this.renderCalendar();
            });
        }
        
        if (nextMonth) {
            nextMonth.addEventListener('click', () => {
                this.currentMonth++;
                if (this.currentMonth > 11) {
                    this.currentMonth = 0;
                    this.currentYear++;
                }
                this.renderCalendar();
            });
        }
        
        // Confirm appointment button
        const confirmBtn = document.getElementById('confirm-appointment');
        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                this.confirmAppointment();
            });
        }
        
        // Service type change - update price display
        const serviceSelect = document.getElementById('service-type');
        if (serviceSelect) {
            serviceSelect.addEventListener('change', () => {
                this.updateServiceInfo();
            });
        }
    }
    
    handleQuickAppointment() {
        const name = document.getElementById('quick-name').value;
        const phone = document.getElementById('quick-phone').value;
        const service = document.getElementById('quick-service').value;
        
        if (!name || !phone || !service) {
            this.showNotification('Por favor completa todos los campos', 'error');
            return;
        }
        
        // Scroll to main appointment form
        document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill the main form
        document.getElementById('first-name').value = name.split(' ')[0] || '';
        document.getElementById('last-name').value = name.split(' ').slice(1).join(' ') || '';
        document.getElementById('phone').value = phone;
        document.getElementById('service-type').value = service;
        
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
                    errorMessage = 'Por ingresa un email válido';
                }
                break;
                
            case 'tel':
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (value && !phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                    isValid = false;
                    errorMessage = 'Por ingresa un número de teléfono válido';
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
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        
        if (message) {
            field.classList.add('border-red-500');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error text-red-500 text-sm mt-1';
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        } else {
            field.classList.remove('border-red-500');
            field.classList.add('border-green-500');
        }
    }
    
    clearFieldError(field) {
        field.classList.remove('border-red-500', 'border-green-500');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
    
    renderCalendar() {
        const monthNames = [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];
        
        const currentMonthElement = document.getElementById('current-month');
        if (currentMonthElement) {
            currentMonthElement.textContent = `${monthNames[this.currentMonth]} ${this.currentYear}`;
        }
        
        const calendarDays = document.getElementById('calendar-days');
        if (!calendarDays) return;
        
        calendarDays.innerHTML = '';
        
        const firstDay = new Date(this.currentYear, this.currentMonth, 1);
        const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = date.getDate();
            
            const dateStr = date.toISOString().split('T')[0];
            
            // Disable past dates and weekends
            if (date < today || date.getDay() === 0 || date.getDay() === 6) {
                dayElement.classList.add('disabled');
            } else if (date.getMonth() !== this.currentMonth) {
                dayElement.style.opacity = '0.3';
            } else {
                dayElement.addEventListener('click', () => {
                    this.selectDate(dateStr, dayElement);
                });
            }
            
            calendarDays.appendChild(dayElement);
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
    
    generateTimeSlots() {
        const timeSlotsContainer = document.getElementById('time-slots');
        if (!timeSlotsContainer) return;
        
        timeSlotsContainer.innerHTML = '';
        
        if (!this.selectedDate) {
            timeSlotsContainer.innerHTML = '<p class="col-span-3 text-center text-gray-500">Selecciona una fecha primero</p>';
            return;
        }
        
        const timeSlots = [
            '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
            '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
        ];
        
        timeSlots.forEach(time => {
            const slotElement = document.createElement('div');
            slotElement.className = 'time-slot';
            slotElement.textContent = time;
            
            // Check if time slot is available
            const isAvailable = this.isTimeSlotAvailable(this.selectedDate, time);
            
            if (!isAvailable) {
                slotElement.classList.add('unavailable');
            } else {
                slotElement.addEventListener('click', () => {
                    this.selectTimeSlot(time, slotElement);
                });
            }
            
            timeSlotsContainer.appendChild(slotElement);
        });
    }
    
    isTimeSlotAvailable(date, time) {
        const appointmentKey = `${date}-${time}`;
        return !this.appointments[appointmentKey];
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
    
    closeSuccessModal() {
        const modal = document.getElementById('success-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    }
    
    resetForm() {
        // Reset form fields
        document.getElementById('appointment-form').reset();
        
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
        
        document.getElementById('appointment-summary').classList.add('hidden');
        
        // Disable confirm button
        const confirmBtn = document.getElementById('confirm-appointment');
        if (confirmBtn) {
            confirmBtn.disabled = true;
        }
        
        // Generate new time slots
        this.generateTimeSlots();
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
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
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
    
    updateServiceInfo() {
        // This method can be extended to show service details
        // For now, it just updates the appointment summary
        this.updateAppointmentSummary();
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
    
    loadExistingAppointments() {
        // This method can be used to mark existing appointments in the calendar
        // For now, it's just a placeholder for future functionality
    }
}

// Global functions for navigation
function scrollToAppointment() {
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
}

function scrollToServices() {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

function closeSuccessModal() {
    if (window.dentalSystem) {
        window.dentalSystem.closeSuccessModal();
    }
}

// Initialize the system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dentalSystem = new DentalAppointmentSystem();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DentalAppointmentSystem;
}