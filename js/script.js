document.addEventListener('DOMContentLoaded', () => {
  // reveal on scroll / on load
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const h = window.innerHeight;
    reveals.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < h - 80) el.classList.add('visible');
    });
  };
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // hamburger
  const ham = document.querySelector('.hamburger');
  const header = document.querySelector('header.navbar');
  ham && ham.addEventListener('click', () => {
    document.documentElement.classList.toggle('nav-open');
    ham.classList.toggle('is-active');
  });

  // close mobile menu when clicking a link
  document.querySelectorAll('.menu a').forEach(a => {
    a.addEventListener('click', () => {
      document.documentElement.classList.remove('nav-open');
      ham && ham.classList.remove('is-active');
    });
  });

  // set current year in all elements with data-year
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // simple contact form mock
  const form = document.querySelector('#contactForm');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Enviando...';
      setTimeout(()=>{ btn.textContent = 'Enviar'; form.reset(); alert('Mensagem simulada — conecte Formspree/Formsubmit para envio real.'); },800);
    });
  }
});
