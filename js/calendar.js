document.addEventListener('DOMContentLoaded', function() {
    // Modal and Calendar Elements
    const calendarEl = document.getElementById('calendar-container');
    const appointmentModal = document.getElementById('appointment-modal');
    const eventDetailModal = document.getElementById('event-detail-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const closeDetailModalBtn = document.getElementById('close-detail-modal-btn');
    
    // Forms and Inputs
    const appointmentForm = document.getElementById('appointment-form');
    const appointmentDateInput = document.getElementById('appointment-date');

    // Navigation Elements
    const navLinks = document.querySelectorAll('.nav-menu a');
    const mainTitle = document.querySelector('.header-left h1');
    const pageSections = document.querySelectorAll('.page-section');
    const dashboardGrid = document.querySelector('.dashboard-grid');
    const contentGrid = document.querySelector('.content-grid');

    let calendar;

    // --- NAVIGATION LOGIC ---
    function showPage(targetId) {
        dashboardGrid.style.display = 'none';
        contentGrid.style.display = 'none';

        pageSections.forEach(section => {
            section.style.display = 'none';
        });

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            mainTitle.textContent = targetSection.querySelector('h2').textContent;
        }

        if (targetId === 'citas-section' && !calendar) {
            initializeCalendar();
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');

            if (href === '#dashboard') {
                dashboardGrid.style.display = 'grid';
                contentGrid.style.display = 'grid';
                pageSections.forEach(section => section.style.display = 'none');
                mainTitle.textContent = 'Dashboard';
            } else if (href !== '#') {
                const targetId = href.substring(1) + '-section';
                showPage(targetId);
            }

            navLinks.forEach(nav => nav.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });

    // --- CALENDAR INITIALIZATION ---
    function initializeCalendar() {
        if (calendarEl && !calendar) {
            calendar = new FullCalendar.Calendar(calendarEl, {
                themeSystem: 'bootstrap5',
                headerToolbar: {
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay'
                },
                locale: 'es',
                buttonText: {
                    today: 'Hoy',
                    month: 'Mes',
                    week: 'Semana',
                    day: 'Día'
                },
                dateClick: function(info) {
                    appointmentDateInput.value = info.dateStr;
                    appointmentForm.reset();
                    appointmentModal.style.display = 'block';
                },
                eventClick: function(info) {
                    const event = info.event;
                    const props = event.extendedProps;
                    
                    document.getElementById('detail-patient-name').textContent = props.patientName || event.title;
                    document.getElementById('detail-appointment-date').textContent = new Date(event.start).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                    document.getElementById('detail-treatment').textContent = props.treatment || '(No especificado)';
                    document.getElementById('detail-patient-age').textContent = props.patientAge || '(No especificado)';
                    document.getElementById('detail-patient-phone').textContent = props.patientPhone || '(No especificado)';

                    // Monthly patients list logic
                    const monthlyPatientsContainer = document.getElementById('monthly-patients-container');
                    const allEvents = calendar.getEvents();
                    const currentMonth = new Date().getMonth();
                    const monthlyPatients = allEvents.filter(e => e.start.getMonth() === currentMonth);

                    let monthlyPatientsHTML = '<h4>Pacientes de Este Mes</h4>';
                    if (monthlyPatients.length > 0) {
                        monthlyPatientsHTML += '<ul id="monthly-patients-list">';
                        monthlyPatients.forEach(patientEvent => {
                            monthlyPatientsHTML += `
                                <li>
                                    <span class="patient-name">${patientEvent.title}</span>
                                    <span class="appointment-date">${new Date(patientEvent.start).toLocaleDateString('es-ES')}</span>
                                </li>
                            `;
                        });
                        monthlyPatientsHTML += '</ul>';
                    } else {
                        monthlyPatientsHTML += '<p>No hay pacientes registrados este mes.</p>';
                    }
                    monthlyPatientsContainer.innerHTML = monthlyPatientsHTML;

                    eventDetailModal.style.display = 'block';
                },
                events: [
                    {
                        title: 'Juan Perez',
                        start: new Date().toISOString().split('T')[0] + 'T10:00:00',
                        extendedProps: {
                            patientName: 'Juan Perez',
                            patientAge: '34',
                            patientPhone: '123-456-7890',
                            treatment: 'Limpieza Dental'
                        }
                    }
                ]
            });
            calendar.render();
        }
    }

    // --- MODAL AND FORM LOGIC ---
    if(closeModalBtn) {
        closeModalBtn.addEventListener('click', () => { appointmentModal.style.display = 'none'; });
    }

    if(closeDetailModalBtn) {
        closeDetailModalBtn.addEventListener('click', () => { eventDetailModal.style.display = 'none'; });
    }

    // Close modals if user clicks outside of the modal content
    window.addEventListener('click', function(event) {
        if (event.target == appointmentModal) {
            appointmentModal.style.display = 'none';
        }
        if (event.target == eventDetailModal) {
            eventDetailModal.style.display = 'none';
        }
    });

    if(appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const patientName = document.getElementById('patient-name').value;
            const patientAge = document.getElementById('patient-age').value;
            const patientPhone = document.getElementById('patient-phone').value;
            const treatment = document.getElementById('treatment').value;
            const appointmentDate = document.getElementById('appointment-date').value;
            
            if(patientName && appointmentDate) {
                calendar.addEvent({
                    title: patientName,
                    start: appointmentDate,
                    allDay: true,
                    extendedProps: {
                        patientName, patientAge, patientPhone, treatment
                    }
                });
                appointmentModal.style.display = 'none';
            }
        });
    }

    // --- INITIAL PAGE LOAD ---
    const initialActiveLink = document.querySelector('.nav-item.active a');
    if (initialActiveLink && initialActiveLink.getAttribute('href') !== '#dashboard') {
        const targetId = initialActiveLink.getAttribute('href').substring(1) + '-section';
        showPage(targetId);
    } else {
        mainTitle.textContent = 'Dashboard';
        dashboardGrid.style.display = 'grid';
        contentGrid.style.display = 'grid';
        // We need to initialize the calendar to get events, but not render it if not on the citas page.
        if (!calendar) {
             initializeCalendar();
        }
        updateDashboard();
    }
});