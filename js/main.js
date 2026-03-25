/* === Header scroll effect === */
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* === Mobile menu toggle === */
const toggle = document.querySelector('.header__toggle');
const nav = document.querySelector('.header__nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? '\u2715' : '\u2630';
  });
  // Close on link click
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '\u2630';
    });
  });
}

/* === Testimonial slider === */
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.testimonial-dot');
if (testimonials.length > 0) {
  let current = 0;
  const show = (i) => {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    testimonials[i].classList.add('active');
    if (dots[i]) dots[i].classList.add('active');
  };
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { current = i; show(current); });
  });
  setInterval(() => {
    current = (current + 1) % testimonials.length;
    show(current);
  }, 5000);
}

/* === Use Cases slider === */
const sliderTrack = document.querySelector('.slider__track');
const sliderDots = document.querySelectorAll('.slider__dot');
if (sliderTrack && sliderDots.length > 0) {
  let slideIndex = 0;
  const slideCount = sliderDots.length;
  const goTo = (i) => {
    slideIndex = i;
    sliderTrack.style.transform = `translateX(-${i * 100}%)`;
    sliderDots.forEach(d => d.classList.remove('active'));
    sliderDots[i].classList.add('active');
  };
  sliderDots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });
  setInterval(() => {
    goTo((slideIndex + 1) % slideCount);
  }, 5000);
}

/* === Lightbox === */
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
document.querySelectorAll('[data-lightbox]').forEach(el => {
  el.addEventListener('click', () => {
    if (lightbox && lightboxImg) {
      lightboxImg.src = el.dataset.lightbox || el.src;
      lightbox.classList.add('active');
    }
  });
});
if (lightbox) {
  lightbox.addEventListener('click', () => lightbox.classList.remove('active'));
}

/* === Preloader === */
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    preloader.classList.add('hide');
    setTimeout(() => preloader.remove(), 500);
  }
});

/* === Contact form === */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const msg = form.querySelector('.status-msg');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        if (msg) { msg.textContent = 'Thank you! We\'ll get back to you soon.'; msg.style.color = '#56cb7d'; }
        form.reset();
      } else {
        throw new Error();
      }
    } catch {
      if (msg) { msg.textContent = 'Something went wrong. Please try again or email us directly.'; msg.style.color = '#f8cb5f'; }
    }
    btn.disabled = false;
    btn.textContent = 'Send message';
  });
}
