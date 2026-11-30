import './style.css';

// Número de WhatsApp (código de país + número, sin espacios ni signos).
const phone = '51990073634';

// Cada botón con data-wa abre WhatsApp con su propio mensaje.
document.querySelectorAll<HTMLAnchorElement>('a[data-wa]').forEach((link) => {
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(link.dataset.wa ?? '')}`;
});

// Testimonios: agrega aquí solo frases REALES que tus clientes te hayan dado.
// La sección aparece sola en la página cuando hay al menos uno. Ejemplo:
// { quote: 'Desde que tenemos la web nos escriben más clientes.', author: 'Nombre Apellido', business: 'Bellísima Salón & Spa' },
const testimonials: { quote: string; author: string; business: string }[] = [];

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const testimonialSection = document.querySelector<HTMLElement>('#testimonios');
const testimonialGrid = testimonialSection?.querySelector<HTMLElement>('.testimonial-grid');
if (testimonialSection && testimonialGrid && testimonials.length > 0) {
  testimonialGrid.innerHTML = testimonials.map((t) => `
    <figure class="testimonial-card">
      <blockquote>“${escapeHtml(t.quote)}”</blockquote>
      <figcaption><strong>${escapeHtml(t.author)}</strong><span>${escapeHtml(t.business)}</span></figcaption>
    </figure>
  `).join('');
  testimonialSection.hidden = false;
}

const year = document.querySelector('.year');
if (year) year.textContent = String(new Date().getFullYear());

const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('.desktop-nav');
menuButton?.addEventListener('click', () => {
  const opened = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!opened));
  nav?.classList.toggle('nav-open', !opened);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('nav-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
