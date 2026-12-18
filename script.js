const form = document.getElementById('appointmentForm');
const quoteDialog = document.getElementById('cotizar');
const summarySelection = document.getElementById('summarySelection');
const summaryTotal = document.getElementById('summaryTotal');
const formError = document.getElementById('formError');
const formatter = new Intl.NumberFormat('es-AR');

document.querySelectorAll('[data-open-quote]').forEach(button => {
    button.addEventListener('click', () => quoteDialog.showModal());
});
quoteDialog.querySelector('.dialog-close').addEventListener('click', () => quoteDialog.close());

const workCarousel = document.getElementById('workCarousel');
const workPrevious = document.getElementById('workPrevious');
const workNext = document.getElementById('workNext');

function updateCarouselControls() {
    workPrevious.disabled = workCarousel.scrollLeft <= 1;
    workNext.disabled = workCarousel.scrollLeft + workCarousel.clientWidth >= workCarousel.scrollWidth - 1;
}

function moveCarousel(direction) {
    const card = workCarousel.querySelector('.work-card');
    const gap = parseFloat(getComputedStyle(workCarousel).gap);
    workCarousel.scrollBy({ left: direction * (card.offsetWidth + gap) });
}

workPrevious.addEventListener('click', () => moveCarousel(-1));
workNext.addEventListener('click', () => moveCarousel(1));
workCarousel.addEventListener('scroll', updateCarouselControls);
window.addEventListener('resize', updateCarouselControls);
updateCarouselControls();

function getSelection() {
    return Array.from(form.querySelectorAll('input[name="services"]:checked'), input => ({
        name: input.dataset.name,
        price: Number(input.dataset.price)
    }));
}

function updateSummary() {
    const selection = getSelection();
    formError.hidden = true;

    summarySelection.textContent = selection.length
        ? selection.map(service => service.name).join(' · ')
        : 'Elegí al menos un servicio';
    const total = selection.reduce((sum, service) => sum + service.price, 0);
    summaryTotal.textContent = `$${formatter.format(total)}`;
}

form.addEventListener('change', updateSummary);

form.addEventListener('submit', event => {
    event.preventDefault();
    const selection = getSelection();
    if (!selection.length) {
        formError.hidden = false;
        form.querySelector('input[name="services"]').focus();
        return;
    }

    const total = selection.reduce((sum, service) => sum + service.price, 0);
    const services = selection.map(service => `• ${service.name}`).join('\n');
    const message = `¡Hola! Quiero consultar por un turno.\n\nServicios seleccionados:\n${services}\n\nSubtotal: $${formatter.format(total)}\n\n¡Muchas gracias!`;
    const url = `https://wa.me/5491171184502?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
});

updateSummary();

(function initReveals() {
    const targets = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.05 });

    document.documentElement.classList.add('has-reveal');
    targets.forEach(target => observer.observe(target));
    window.setTimeout(() => {
        targets.forEach(target => target.classList.add('is-visible'));
        observer.disconnect();
    }, 6000);
})();
