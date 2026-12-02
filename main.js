const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const header = document.querySelector('[data-header]');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
    document.body.classList.toggle('menu-open', !expanded);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    });
  });
}

window.addEventListener('scroll', () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 20);
}, { passive: true });

const tabs = [...document.querySelectorAll('[data-programme-tab]')];
const panels = [...document.querySelectorAll('[data-programme-panel]')];

function activateTab(tab) {
  const target = tab.dataset.programmeTab;

  tabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });

  panels.forEach((panel) => {
    const active = panel.dataset.programmePanel === target;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    tabs[nextIndex].focus();
    activateTab(tabs[nextIndex]);
  });
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const heroMessages = [...document.querySelectorAll('.hero__image-message')];

if (heroMessages.length > 1 && !prefersReducedMotion) {
  const transitionTime = 600;
  const readableTime = 4000;
  let activeMessage = Math.max(0, heroMessages.findIndex((message) => message.classList.contains('is-active')));

  const advanceHeroMessage = () => {
    const outgoingMessage = heroMessages[activeMessage];
    const nextMessage = (activeMessage + 1) % heroMessages.length;
    const incomingMessage = heroMessages[nextMessage];

    outgoingMessage.classList.remove('is-active');
    outgoingMessage.classList.add('is-leaving');
    incomingMessage.classList.remove('is-leaving');
    incomingMessage.classList.add('is-active');
    activeMessage = nextMessage;

    window.setTimeout(() => outgoingMessage.classList.remove('is-leaving'), transitionTime);
    window.setTimeout(advanceHeroMessage, readableTime + transitionTime);
  };

  window.setTimeout(advanceHeroMessage, readableTime + transitionTime);
}

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
