const menuToggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('primary-menu');

const leaveNotice = document.querySelector('.leave-notice');
leaveNotice?.querySelector('button').addEventListener('click', () => leaveNotice.remove());

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target)) closeMenu();
});

document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== menuToggle) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 800px)').addEventListener('change', closeMenu);

const bookingLink = document.querySelector('[data-book-session]');
const booking = document.createElement('dialog');
if (bookingLink && booking.showModal) {
  bookingLink.setAttribute('aria-haspopup', 'dialog');
  booking.className = 'booking';
  booking.setAttribute('aria-labelledby', 'booking-title');
  booking.innerHTML = `
    <div class="booking__panel">
      <button class="booking__close" type="button" aria-label="Close">&times;</button>
      <p class="eyebrow">Book a Session</p>
      <h2 id="booking-title">How would you like to get in touch?</h2>
      <div class="booking__actions">
        <a class="btn btn--primary" href="tel:+17754506395">Call Seanna</a>
        <a class="btn booking__secondary" href="mailto:info@sjhorsemanship.com?subject=Session%20inquiry">Email Seanna</a>
      </div>
    </div>`;
  document.body.append(booking);

  bookingLink.addEventListener('click', event => {
    event.preventDefault();
    if (menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
    booking.showModal();
  });

  booking.addEventListener('click', event => {
    if (event.target === booking || event.target.closest('button, a')) booking.close();
  });
}

const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');

const backToTop = document.createElement('a');
backToTop.className = 'back-to-top';
backToTop.href = '#top';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 10L10 4L16 10M10 4V17"/></svg>';
document.body.append(progress, backToTop);

function updateScrollControls() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
  progress.style.transform = `scaleX(${fraction})`;
  backToTop.classList.toggle('is-visible', window.scrollY > 320);
}

window.addEventListener('scroll', updateScrollControls, { passive: true });
window.addEventListener('resize', updateScrollControls);
new ResizeObserver(updateScrollControls).observe(document.body);
updateScrollControls();
