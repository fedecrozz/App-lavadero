const form = document.getElementById('appointmentForm');
const customServices = document.getElementById('customServices');
const summarySelection = document.getElementById('summarySelection');
const summaryTotal = document.getElementById('summaryTotal');
const formError = document.getElementById('formError');
const formatter = new Intl.NumberFormat('es-AR');

function getSelection() {
    const washType = form.querySelector('input[name="washType"]:checked');
    const selected = washType.value === 'personalizado'
        ? Array.from(form.querySelectorAll('input[name="customServices"]:checked'))
        : [washType];

    return {
        isCustom: washType.value === 'personalizado',
        services: selected.map(input => ({
            name: input.dataset.name,
            price: Number(input.dataset.price)
        }))
    };
}

function updateSummary() {
    const selection = getSelection();
    customServices.hidden = !selection.isCustom;
    formError.hidden = true;

    summarySelection.textContent = selection.services.length
        ? selection.services.map(service => service.name).join(' · ')
        : 'Elegí al menos un servicio';
    const total = selection.services.reduce((sum, service) => sum + service.price, 0);
    summaryTotal.textContent = `$${formatter.format(total)}`;
}

form.addEventListener('change', updateSummary);

form.addEventListener('submit', event => {
    event.preventDefault();
    const selection = getSelection();
    if (!selection.services.length) {
        formError.hidden = false;
        customServices.querySelector('input').focus();
        return;
    }

    const total = selection.services.reduce((sum, service) => sum + service.price, 0);
    const services = selection.services.map(service => `• ${service.name}`).join('\n');
    const message = `¡Hola! Quiero consultar por un turno.\n\nServicios seleccionados:\n${services}\n\nSubtotal: $${formatter.format(total)}\n\n¡Muchas gracias!`;
    const url = `https://wa.me/5491171184502?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
});

updateSummary();
