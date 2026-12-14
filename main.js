const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
document.querySelectorAll('.nav-item > button').forEach(button => button.addEventListener('click', () => { const item = button.parentElement; const open = !item.classList.contains('is-open'); document.querySelectorAll('.nav-item').forEach(other => { other.classList.remove('is-open'); other.querySelector('button').setAttribute('aria-expanded','false'); }); item.classList.toggle('is-open',open); button.setAttribute('aria-expanded',String(open)); }));
document.addEventListener('click', event => { if (!event.target.closest('.nav-item')) document.querySelectorAll('.nav-item').forEach(item => { item.classList.remove('is-open'); item.querySelector('button').setAttribute('aria-expanded','false'); }); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded','false'); }));
const slides = [...document.querySelectorAll('.hero-slide')]; const thumbs = [...document.querySelectorAll('.hero-thumbs button')]; const dots = [...document.querySelectorAll('.hero-dots button')]; let active = 0; let timer;
function showSlide(index) { active = (index + slides.length) % slides.length; slides.forEach((slide,i) => slide.classList.toggle('is-active', i === active)); thumbs.forEach((button,i) => button.classList.toggle('is-active', i === active)); dots.forEach((button,i) => button.classList.toggle('is-active', i === active)); }
function play() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) timer = setInterval(() => showSlide(active+1), 6500); }
document.querySelector('.hero .previous').addEventListener('click', () => { showSlide(active-1); play(); }); document.querySelector('.hero .next').addEventListener('click', () => { showSlide(active+1); play(); }); thumbs.forEach((button,i) => button.addEventListener('click', () => { showSlide(i); play(); })); dots.forEach((button,i) => button.addEventListener('click', () => { showSlide(i); play(); })); document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(timer)); document.querySelector('.hero').addEventListener('mouseleave', play); document.querySelector('.hero').addEventListener('focusin', () => clearInterval(timer)); document.querySelector('.hero').addEventListener('focusout', event => { if (!event.currentTarget.contains(event.relatedTarget)) play(); }); document.addEventListener('visibilitychange', play); play();
document.querySelector('#year').textContent = new Date().getFullYear();

// Reveal content only when the browser supports it and motion is welcome.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.section:not(.director-message) .eyebrow, .section:not(.director-message) h2, .split figure, .reason-grid article, .pillar-grid article, .people-grid article, .faculty-grid article, .image-grid figure, .director-layout, .event-grid > div, .industry-evidence, .cta .wrap'
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  document.documentElement.classList.add('motion-ready');
  revealTargets.forEach((target, index) => {
    target.classList.add('reveal');
    target.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
    revealObserver.observe(target);
  });
}
