// Dashboard JavaScript for Dr. Keyla Kely Dental Practice

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initializeDashboard();
    
    // Add event listeners
    addEventListeners();
    
    // Start real-time updates
    startRealTimeUpdates();
});

function initializeDashboard() {
    console.log('🚀 Dashboard inicializado para Dr. Keyla Kely');
    
    // Add loading animation
    addLoadingAnimation();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Set current date and time
    updateDateTime();
}

function addEventListeners() {
    // Navigation menu
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show loading state
            showLoadingState();
            
            // Simulate page change
            setTimeout(() => {
                hideLoadingState();
                updatePageContent(this.querySelector('a').getAttribute('href'));
            }, 500);
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            performSearch(searchTerm);
        });
    }
    
    // Notifications
    const notificationsBtn = document.querySelector('.notifications');
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', function() {
            showNotifications();
        });
    }
    
    // Card hover effects
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Appointment items
    const appointmentItems = document.querySelectorAll('.appointment-item');
    appointmentItems.forEach(item => {
        item.addEventListener('click', function() {
            showAppointmentDetails(this);
        });
    });

    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            sessionStorage.clear();
            window.location.href = 'login.html';
        });
    }
}

function updatePageContent(page) {
    const headerTitle = document.querySelector('.header-left h1');
    const dashboardSection = document.getElementById('dashboard-section');
    const finanzasSection = document.getElementById('finanzas-section');

    // Hide all page sections
    if (dashboardSection) dashboardSection.style.display = 'none';
    if (finanzasSection) finanzasSection.style.display = 'none';

    switch(page) {
        case '#dashboard':
            headerTitle.textContent = 'Dashboard';
            if (dashboardSection) dashboardSection.style.display = 'block';
            break;
        case '#pacientes':
            headerTitle.textContent = 'Gestión de Pacientes';
            showPatientsPage();
            break;
        case '#citas':
            headerTitle.textContent = 'Calendario de Citas';
            showAppointmentsPage();
            break;
        case '#tratamientos':
            headerTitle.textContent = 'Tratamientos';
            showTreatmentsPage();
            break;
        case '#finanzas':
            headerTitle.textContent = 'Finanzas';
            if (finanzasSection) finanzasSection.style.display = 'block';
            showFinancesPage();
            break;
        case '#configuracion':
            headerTitle.textContent = 'Configuración';
            showSettingsPage();
            break;
        default:
            headerTitle.textContent = 'Dashboard';
            if (dashboardSection) dashboardSection.style.display = 'block';
            break;
    }
}

function performSearch(searchTerm) {
    // Simulate search functionality
    const appointmentItems = document.querySelectorAll('.appointment-item');
    const activityItems = document.querySelectorAll('.activity-item');
    
    if (searchTerm.length > 0) {
        // Filter appointments
        appointmentItems.forEach(item => {
            const patientName = item.querySelector('h4').textContent.toLowerCase();
            const treatment = item.querySelector('p').textContent.toLowerCase();
            
            if (patientName.includes(searchTerm) || treatment.includes(searchTerm)) {
                item.style.display = 'flex';
                item.style.opacity = '1';
            } else {
                item.style.opacity = '0.3';
            }
        });
        
        // Filter activities
        activityItems.forEach(item => {
            const title = item.querySelector('h4').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'flex';
                item.style.opacity = '1';
            } else {
                item.style.opacity = '0.3';
            }
        });
    } else {
        // Show all items
        appointmentItems.forEach(item => {
            item.style.opacity = '1';
        });
        activityItems.forEach(item => {
            item.style.opacity = '1';
        });
    }
}

function showNotifications() {
    // Create notification modal
    const modal = document.createElement('div');
    modal.className = 'notification-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Notificaciones</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="notification-item">
                    <div class="notification-icon">
                        <i class="fas fa-calendar-check"></i>
                    </div>
                    <div class="notification-content">
                        <h4>Nueva cita programada</h4>
                        <p>María González confirmó su cita para mañana a las 10:00 AM</p>
                        <span class="notification-time">Hace 5 minutos</span>
                    </div>
                </div>
                <div class="notification-item">
                    <div class="notification-icon">
                        <i class="fas fa-star"></i>
                    </div>
                    <div class="notification-content">
                        <h4>Nueva reseña recibida</h4>
                        <p>Carlos Rodríguez dejó una reseña de 5 estrellas</p>
                        <span class="notification-time">Hace 1 hora</span>
                    </div>
                </div>
                <div class="notification-item">
                    <div class="notification-icon">
                        <i class="fas fa-user-plus"></i>
                    </div>
                    <div class="notification-content">
                        <h4>Nuevo paciente registrado</h4>
                        <p>Laura Fernández se registró como nueva paciente</p>
                        <span class="notification-time">Hace 2 horas</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .notification-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            border-radius: 16px;
            width: 90%;
            max-width: 500px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 2rem;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .modal-header h3 {
            color: #1e293b;
            font-weight: 600;
        }
        
        .close-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #64748b;
            padding: 0.5rem;
            border-radius: 8px;
            transition: all 0.3s ease;
        }
        
        .close-btn:hover {
            background: #f1f5f9;
            color: #1e293b;
        }
        
        .modal-body {
            padding: 1rem 2rem 2rem;
        }
        
        .notification-item {
            display: flex;
            gap: 1rem;
            padding: 1rem;
            border-radius: 12px;
            margin-bottom: 1rem;
            transition: all 0.3s ease;
        }
        
        .notification-item:hover {
            background: #f8fafc;
        }
        
        .notification-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        
        .notification-icon i {
            color: white;
            font-size: 1rem;
        }
        
        .notification-content h4 {
            font-weight: 600;
            color: #1e293b;
            margin-bottom: 0.25rem;
            font-size: 0.9rem;
        }
        
        .notification-content p {
            font-size: 0.85rem;
            color: #64748b;
            margin-bottom: 0.5rem;
        }
        
        .notification-time {
            font-size: 0.75rem;
            color: #94a3b8;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showAppointmentDetails(appointmentItem) {
    const patientName = appointmentItem.querySelector('h4').textContent;
    const treatment = appointmentItem.querySelector('p').textContent;
    const time = appointmentItem.querySelector('.time').textContent;
    
    // Create appointment details modal
    const modal = document.createElement('div');
    modal.className = 'appointment-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Detalles de la Cita</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="detail-item">
                    <label>Paciente:</label>
                    <span>${patientName}</span>
                </div>
                <div class="detail-item">
                    <label>Tratamiento:</label>
                    <span>${treatment}</span>
                </div>
                <div class="detail-item">
                    <label>Hora:</label>
                    <span>${time}</span>
                </div>
                <div class="detail-item">
                    <label>Estado:</label>
                    <span class="status-confirmed">Confirmada</span>
                </div>
                <div class="action-buttons">
                    <button class="btn btn-primary">Editar Cita</button>
                    <button class="btn btn-secondary">Cancelar Cita</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .appointment-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 0;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .detail-item label {
            font-weight: 600;
            color: #64748b;
        }
        
        .detail-item span {
            color: #1e293b;
        }
        
        .status-confirmed {
            background: #dcfce7;
            color: #166534;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 500;
        }
        
        .action-buttons {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
        
        .btn {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-primary {
            background: #10b981;
            color: white;
        }
        
        .btn-primary:hover {
            background: #059669;
        }
        
        .btn-secondary {
            background: #f1f5f9;
            color: #64748b;
        }
        
        .btn-secondary:hover {
            background: #e2e8f0;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function startRealTimeUpdates() {
    // Update time every minute
    setInterval(updateDateTime, 60000);
    
    // Simulate real-time data updates
    setInterval(() => {
        updateDashboardStats();
    }, 30000);
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    const dateTimeString = now.toLocaleDateString('es-ES', options);
    
    // Update header subtitle
    const headerSubtitle = document.querySelector('.header-left p');
    if (headerSubtitle) {
        headerSubtitle.textContent = `Bienvenida de vuelta, Dra. Keyla • ${dateTimeString}`;
    }
}

function updateDashboardStats() {
    // Simulate dynamic stat updates
    const cards = document.querySelectorAll('.card-content h3');
    
    cards.forEach((card, index) => {
        const currentValue = parseInt(card.textContent.replace(/[^0-9]/g, ''));
        const variation = Math.floor(Math.random() * 5) - 2; // Random variation between -2 and +2
        
        if (index === 0) { // Appointments
            const newValue = Math.max(0, currentValue + variation);
            card.textContent = newValue;
        } else if (index === 1) { // Patients
            const newValue = Math.max(150, currentValue + variation);
            card.textContent = newValue;
        } else if (index === 2) { // Revenue
            const newValue = Math.max(12000, currentValue + variation * 100);
            card.textContent = `$${newValue.toLocaleString()}`;
        } else if (index === 3) { // Rating
            const newValue = Math.max(4.5, Math.min(5.0, currentValue + variation * 0.1));
            card.textContent = newValue.toFixed(1);
        }
    });
}

function addLoadingAnimation() {
    // Add subtle loading animation to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

function initializeTooltips() {
    // Add tooltips to navigation items
    const navItems = document.querySelectorAll('.nav-item a');
    navItems.forEach(item => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = item.querySelector('span').textContent;
        tooltip.style.cssText = `
            position: absolute;
            background: #1e293b;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            font-size: 0.8rem;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 1000;
            white-space: nowrap;
        `;
        
        item.style.position = 'relative';
        item.appendChild(tooltip);
        
        item.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });
        
        item.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    });
}

function showLoadingState() {
    const mainContent = document.querySelector('.main-content');
    mainContent.style.opacity = '0.7';
    mainContent.style.pointerEvents = 'none';
}

function hideLoadingState() {
    const mainContent = document.querySelector('.main-content');
    mainContent.style.opacity = '1';
    mainContent.style.pointerEvents = 'auto';
}

// Placeholder functions for other pages
function showPatientsPage() {
    console.log('Mostrando página de pacientes');
}

function showAppointmentsPage() {
    console.log('Mostrando página de citas');
}

function showTreatmentsPage() {
    console.log('Mostrando página de tratamientos');
}

let financesChart = null;

function showFinancesPage() {
    const ctx = document.getElementById('finances-chart').getContext('2d');

    if (financesChart) {
        financesChart.destroy();
    }

    const monthlyData = {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        datasets: [{
            label: 'Ganancia Mensual',
            data: [12000, 19000, 15000, 21000, 18000, 23000, 25000, 22000, 28000, 31000, 29000, 35000],
            backgroundColor: 'rgba(16, 185, 129, 0.6)',
            borderColor: '#059669',
            borderWidth: 2,
            borderRadius: 8,
            hoverBackgroundColor: '#059669'
        }]
    };

    financesChart = new Chart(ctx, {
        type: 'bar',
        data: monthlyData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value, index, values) {
                            return '

function showSettingsPage() {
    console.log('Mostrando página de configuración');
}

// Export functions for potential future use
window.DentalDashboard = {
    initializeDashboard,
    performSearch,
    showNotifications,
    updateDateTime,
    updateDashboardStats
};  + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });
}

function showSettingsPage() {
    console.log('Mostrando página de configuración');
}

// Export functions for potential future use
window.DentalDashboard = {
    initializeDashboard,
    performSearch,
    showNotifications,
    updateDateTime,
    updateDashboardStats
}; 