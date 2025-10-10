// Marcar visualmente la opción de lavado seleccionada con borde verde
function updateWashSelectionBorder() {
    const washCards = document.querySelectorAll('.wash-card');
    washCards.forEach(card => card.classList.remove('selected-wash'));
    const checkedRadio = document.querySelector('input[name="washType"]:checked');
    if (checkedRadio) {
        const label = checkedRadio.closest('.wash-option').querySelector('.wash-card');
        if (label) label.classList.add('selected-wash');
    }
}

// Inicializar borde verde en la opción seleccionada al cargar
document.addEventListener('DOMContentLoaded', function() {
    updateWashSelectionBorder();
    // ...existing code...
    // Agregar evento para actualizar borde al cambiar selección
    document.querySelectorAll('input[name="washType"]').forEach(input => {
        input.addEventListener('change', updateWashSelectionBorder);
    });
});
// Precios de los servicios (sin distinción por tipo de vehículo)
const PRECIOS = {
    estandar: 20000,
    premium: 30000,
    personalizado: {
        base: 20000,
        'limpieza-butacas': 15000,
        'revividor-interior': 10000,
        'abrillantado': 70000,
        'pulido-opticas': 45000,
        'pulido-cera': 5000,
        'limpieza-techo': 15000,
        'lavado-motor': 20000,
        'detallado-interior': 40000,
        'detallado-ruedas': 15000
    }
};

// Elementos del DOM
const washTypeInputs = document.querySelectorAll('input[name="washType"]');
const customServicesSection = document.getElementById('customServices');
const customServiceInputs = document.querySelectorAll('input[name="customServices"]');
const contactChoiceInputs = document.querySelectorAll('input[name="contactChoice"]');
const appointmentForm = document.getElementById('appointmentForm');
const pickupDeliveryCheckbox = document.getElementById('pickupDelivery');

// Elementos del resumen
const summaryWashType = document.getElementById('summaryWashType');
const summaryServices = document.getElementById('summaryServices');
const summaryServicesList = document.getElementById('summaryServicesList');
const summaryPickupDelivery = document.getElementById('summaryPickupDelivery');
const summaryTotal = document.getElementById('summaryTotal');

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Event listeners
    washTypeInputs.forEach(input => {
        input.addEventListener('change', handleWashTypeChange);
    });
    
    customServiceInputs.forEach(input => {
        input.addEventListener('change', updateSummary);
    });

    if (pickupDeliveryCheckbox) {
        pickupDeliveryCheckbox.addEventListener('change', updateSummary);
    }
    
    appointmentForm.addEventListener('submit', handleFormSubmit);
    
    // Inicializar con valores por defecto
    updateSummary();
}

// Eliminar funciones no utilizadas después de los cambios

function handleWashTypeChange() {
    const selectedWashType = document.querySelector('input[name="washType"]:checked').value;
    
    if (selectedWashType === 'personalizado') {
        customServicesSection.style.display = 'block';
        customServicesSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Asegurar que el lavado estándar esté siempre marcado y deshabilitado
        const lavadoEstandarCheckbox = document.getElementById('lavado-estandar');
        if (lavadoEstandarCheckbox) {
        }
    } else {
        customServicesSection.style.display = 'none';
        // Limpiar selecciones de servicios personalizados (excepto el lavado estándar)
        customServiceInputs.forEach(input => {
            if (input.id !== 'lavado-estandar') {
                
            }
        });
    }
    
    updateSummary();
}

function updateSummary() {
    // Actualizar tipo de lavado
    const selectedWashType = document.querySelector('input[name="washType"]:checked');
    if (selectedWashType) {
        const washTypeNames = {
            'estandar': 'Lavado Estándar',
            'premium': 'Lavado Premium',
            'personalizado': 'Lavado Personalizado'
        };
        
        summaryWashType.textContent = washTypeNames[selectedWashType.value];
        
        // Actualizar servicios personalizados
        if (selectedWashType.value === 'personalizado') {
            const selectedServices = Array.from(customServiceInputs)
                .filter(input => input.checked)
                .map(input => input.nextElementSibling.textContent);
            if (selectedServices.length > 0) {
                summaryServicesList.innerHTML = selectedServices.map(s => `<li>${s}</li>`).join('');
                summaryServices.style.display = 'flex';
            } else {
                summaryServicesList.innerHTML = '';
                summaryServices.style.display = 'none';
            }
        } else {
            summaryServices.style.display = 'none';
        }
        
        // Verificar servicio de búsqueda y entrega
        if (pickupDeliveryCheckbox && pickupDeliveryCheckbox.checked) {
            summaryPickupDelivery.style.display = 'flex';
        } else {
            summaryPickupDelivery.style.display = 'none';
        }
        
        // Calcular total
        let total = 0;
        
        if (selectedWashType.value === 'personalizado') {
            // Empezar con el precio base (lavado estándar)
            total = PRECIOS.personalizado.base;
            
            // Agregar servicios adicionales
            const selectedServices = Array.from(customServiceInputs)
                .filter(input => input.checked && input.id !== 'lavado-estandar');
            
            selectedServices.forEach(input => {
                total += PRECIOS.personalizado[input.value] || 0;
            });
        } else {
            total = PRECIOS[selectedWashType.value];
        }
        
        // Agregar servicio de búsqueda y entrega si está seleccionado
        if (pickupDeliveryCheckbox && pickupDeliveryCheckbox.checked) {
            total += 6000;
        }
        
        summaryTotal.textContent = `$${total.toLocaleString('es-AR')}`;
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(appointmentForm);
    const washType = formData.get('washType');
    const contactChoice = formData.get('contactChoice');
    
    if (!washType || !contactChoice) {
        alert('Por favor completa todos los campos obligatorios.');
        return;
    }
    
    // Generar mensaje para WhatsApp
    const message = generateWhatsAppMessage(formData);
    
    // Obtener número de teléfono según la selección
    const phoneNumbers = {
        'franco': '5491151772083',
        'walter': '5491171184502',
        'fede': '5491125958416'
    };
    
    const whatsappNumber = phoneNumbers[contactChoice];
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
}

function generateWhatsAppMessage(formData) {
    const washType = formData.get('washType');
    const pickupDelivery = formData.get('pickupDelivery');
    
    const washTypeNames = {
        'estandar': 'Lavado Estándar',
        'premium': 'Lavado Premium',
        'personalizado': 'Lavado Personalizado'
    };
    
    let message = `¡Hola! Quiero solicitar un turno para realizar un ${washTypeNames[washType]}.\n\n`;
    
    // Si es personalizado, agregar servicios seleccionados
    if (washType === 'personalizado') {
        const selectedServices = formData.getAll('customServices');
        if (selectedServices.length > 0) {
            message += `Servicios solicitados:\n`;
            selectedServices.forEach(service => {
                const serviceNames = {
                    'lavado-estandar': '• Lavado Estándar (Base)',
                    'limpieza-butacas': '• Limpieza de butacas',
                    'revividor-interior': '• Revividor de plásticos interiores',
                    'abrillantado': '• Abrillantado de carrocería',
                    'pulido-opticas': '• Pulido de ópticas',
                    'pulido-cera': '• Brillo extra con Cera',
                    'limpieza-techo': '• Limpieza de techo',
                    'lavado-motor': '• Lavado de motor',
                    'detallado-interior': '• Detallado Interior',
                    'detallado-ruedas': '• Detallado de ruedas'
                };
                message += `${serviceNames[service]}\n`;
            });
            message += '\n';
        }
        
        // Calcular subtotal para personalizado
        let subtotal = PRECIOS.personalizado.base;
        selectedServices.forEach(service => {
            if (service !== 'lavado-estandar') {
                subtotal += PRECIOS.personalizado[service] || 0;
            }
        });
        
        // Agregar servicio de búsqueda y entrega si está seleccionado
        if (pickupDelivery) {
            message += `Servicios adicionales:\n• Servicio de búsqueda y entrega (+$6.000)\n\n`;
            subtotal += 6000;
        }
        
        message += `Subtotal: $${subtotal.toLocaleString('es-AR')}\n\n`;
    } else {
        let subtotal = PRECIOS[washType];
        
        // Agregar servicio de búsqueda y entrega si está seleccionado
        if (pickupDelivery) {
            message += `Servicios adicionales:\n• Servicio de búsqueda y entrega (+$6.000)\n\n`;
            subtotal += 6000;
        }
        
        message += `Subtotal: $${subtotal.toLocaleString('es-AR')}\n\n`;
    }
    
    message += `¡Muchas gracias!`;
    
    return message;
}

// Función para solicitar información sobre servicios
function solicitarInformacion() {
    // Obtener el contacto seleccionado o usar Fede por defecto
    const selectedContact = document.querySelector('input[name="contactChoice"]:checked');
    const contactChoice = selectedContact ? selectedContact.value : 'fede';
    
    const phoneNumbers = {
        'franco': '5491151772083',
        'walter': '5491171184502',
        'fede': '5491125958416'
    };
    
    const contactNames = {
        'franco': 'Franco',
        'walter': 'Walter',
        'fede': 'Fede'
    };
    
    const message = `¡Hola ${contactNames[contactChoice]}! Me gustaría recibir información detallada sobre sus servicios de lavado de autos.

¿Podrían contarme más sobre:
• Los diferentes tipos de lavado disponibles
• Precios actualizados de servicios personalizados
• Ubicaciones y horarios de atención
• Cualquier promoción vigente

¡Muchas gracias!`;
    
    const whatsappNumber = phoneNumbers[contactChoice];
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
}

// Funciones de utilidad
function formatPrice(price) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0
    }).format(price);
}

// Animaciones y efectos visuales
function animateElement(element, animation = 'fadeIn') {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = `${animation} 0.5s ease forwards`;
}

// Validación en tiempo real
function validateForm() {
    const washType = document.querySelector('input[name="washType"]:checked');
    const contactChoice = document.querySelector('input[name="contactChoice"]:checked');
    
    const isValid = washType && contactChoice;
    
    const submitBtn = document.querySelector('.submit-btn');
    if (isValid) {
        submitBtn.style.opacity = '1';
        submitBtn.style.pointerEvents = 'auto';
    } else {
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';
    }
    
    return isValid;
}

// Agregar validación en tiempo real
washTypeInputs.forEach(input => {
    input.addEventListener('change', validateForm);
});
contactChoiceInputs.forEach(input => {
    input.addEventListener('change', validateForm);
});

// Efectos visuales adicionales
document.addEventListener('DOMContentLoaded', function() {
    // Animar elementos al cargar
    const sections = document.querySelectorAll('.form-section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100 * index);
    });
    
    // Validación inicial
    validateForm();
});

// Smooth scroll para navegación
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}
