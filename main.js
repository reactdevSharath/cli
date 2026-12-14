const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navHighlight = document.createElement('span');
navHighlight.className = 'nav-highlight';
navHighlight.setAttribute('aria-hidden', 'true');
nav.prepend(navHighlight);
const moveNavHighlight = target => {
  if (!target || target === navHighlight) return;
  const navRect = nav.getBoundingClientRect();
  const itemRect = target.getBoundingClientRect();
  navHighlight.style.width = `${itemRect.width}px`;
  navHighlight.style.height = `${itemRect.height}px`;
  navHighlight.style.transform = `translate(${itemRect.left - navRect.left}px,${itemRect.top - navRect.top}px)`;
  navHighlight.classList.add('is-visible');
};
const resetNavHighlight = () => navHighlight.classList.remove('is-visible');
nav.addEventListener('pointerover', event => moveNavHighlight(event.target.closest('.nav-item') || event.target.closest('a') || event.target.closest('.nav-label')));
nav.addEventListener('focusin', event => moveNavHighlight(event.target.closest('.nav-item') || event.target.closest('a') || event.target.closest('.nav-label')));
nav.addEventListener('pointerleave', resetNavHighlight);
nav.addEventListener('focusout', event => { if (!nav.contains(event.relatedTarget)) resetNavHighlight(); });
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
document.querySelectorAll('.nav-item > button').forEach(button => button.addEventListener('click', () => { const item = button.parentElement; const open = !item.classList.contains('is-open'); document.querySelectorAll('.nav-item').forEach(other => { other.classList.remove('is-open'); other.querySelector('button').setAttribute('aria-expanded','false'); }); item.classList.toggle('is-open',open); button.setAttribute('aria-expanded',String(open)); }));
document.addEventListener('click', event => { if (!event.target.closest('.nav-item')) document.querySelectorAll('.nav-item').forEach(item => { item.classList.remove('is-open'); item.querySelector('button').setAttribute('aria-expanded','false'); }); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded','false'); }));
const slides = [...document.querySelectorAll('.hero-slide')]; const thumbs = [...document.querySelectorAll('.hero-thumbs button')]; const dots = [...document.querySelectorAll('.hero-dots button')]; let active = 0; let timer;
function showSlide(index) { active = (index + slides.length) % slides.length; slides.forEach((slide,i) => slide.classList.toggle('is-active', i === active)); thumbs.forEach((button,i) => button.classList.toggle('is-active', i === active)); dots.forEach((button,i) => button.classList.toggle('is-active', i === active)); }
function play() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) timer = setInterval(() => showSlide(active+1), 6500); }
document.querySelector('.hero .previous').addEventListener('click', () => { showSlide(active-1); play(); }); document.querySelector('.hero .next').addEventListener('click', () => { showSlide(active+1); play(); }); thumbs.forEach((button,i) => button.addEventListener('click', () => { showSlide(i); play(); })); dots.forEach((button,i) => button.addEventListener('click', () => { showSlide(i); play(); })); document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(timer)); document.querySelector('.hero').addEventListener('mouseleave', play); document.querySelector('.hero').addEventListener('focusin', () => clearInterval(timer)); document.querySelector('.hero').addEventListener('focusout', event => { if (!event.currentTarget.contains(event.relatedTarget)) play(); }); document.addEventListener('visibilitychange', play); play();
document.querySelector('#year').textContent = new Date().getFullYear();

// Faculty profiles carousel with responsive page dots and looping arrow controls.
const facultyCarousel = document.querySelector('.faculty-carousel');
if (facultyCarousel) {
  const viewport = facultyCarousel.querySelector('.faculty-carousel__viewport');
  const track = facultyCarousel.querySelector('.faculty-grid');
  const previous = facultyCarousel.querySelector('.faculty-carousel__previous');
  const next = facultyCarousel.querySelector('.faculty-carousel__next');
  const dots = facultyCarousel.querySelector('.faculty-carousel__dots');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let facultyTimer;
  let pageButtons = [];
  const cards = () => [...track.querySelectorAll('article')];
  const stepSize = () => {
    const card = track.querySelector('article');
    if (!card) return viewport.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    return card.getBoundingClientRect().width + gap;
  };
  const pageCount = () => Math.max(1, Math.ceil((viewport.scrollWidth - viewport.clientWidth) / stepSize()) + 1);
  const activePage = () => Math.min(pageCount() - 1, Math.max(0, Math.round(viewport.scrollLeft / stepSize())));
  const updateDots = () => {
    const count = pageCount();
    if (pageButtons.length !== count) {
      dots.replaceChildren();
      pageButtons = Array.from({ length: count }, (_, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'faculty-carousel__dot';
        button.setAttribute('aria-label', `Show faculty group ${index + 1} of ${count}`);
        button.addEventListener('click', () => {
          viewport.scrollTo({ left: Math.min(index * stepSize(), viewport.scrollWidth - viewport.clientWidth), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
          startFacultyAuto();
        });
        dots.append(button);
        return button;
      });
    }
    const active = activePage();
    pageButtons.forEach((button, index) => {
      button.classList.toggle('is-active', index === active);
      if (index === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  };
  const scrollFaculty = direction => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    const atStart = viewport.scrollLeft <= 4;
    const atEnd = viewport.scrollLeft >= max - 4;
    if (direction < 0 && atStart) viewport.scrollTo({ left: max, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    else if (direction > 0 && atEnd) viewport.scrollTo({ left: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    else viewport.scrollBy({ left: direction * stepSize(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };
  const stopFacultyAuto = () => clearInterval(facultyTimer);
  const startFacultyAuto = () => {
    stopFacultyAuto();
    if (!reducedMotion.matches && !document.hidden) facultyTimer = setInterval(() => scrollFaculty(1), 3300);
  };
  previous.addEventListener('click', () => { scrollFaculty(-1); startFacultyAuto(); });
  next.addEventListener('click', () => { scrollFaculty(1); startFacultyAuto(); });
  viewport.addEventListener('scroll', () => requestAnimationFrame(updateDots), { passive: true });
  addEventListener('resize', updateDots, { passive: true });
  facultyCarousel.addEventListener('mouseenter', stopFacultyAuto);
  facultyCarousel.addEventListener('mouseleave', startFacultyAuto);
  facultyCarousel.addEventListener('focusin', stopFacultyAuto);
  facultyCarousel.addEventListener('focusout', event => { if (!facultyCarousel.contains(event.relatedTarget)) startFacultyAuto(); });
  document.addEventListener('visibilitychange', startFacultyAuto);
  updateDots();
  startFacultyAuto();
}
// Arrange individually cropped recruiter logos on a gently rotating 3D globe.
const industryGlobe = document.querySelector('.industry-globe');
if (industryGlobe) {
  const logoRotor = industryGlobe.querySelector('.industry-globe__rotor');
  const ticker = industryGlobe.querySelector('.industry-globe__ticker');
  const recruiterLogos = [
    ['Bayer','bayer'],['Syngenta','syngenta'],['Pioneer','pioneer'],['UPL','upl'],['Rallis India','rallis'],
    ['Corteva','corteva'],['Dhanuka','dhanuka'],['Advanta','advanta'],['Prabhat Seeds','prabhat-seeds'],
    ['Crystal','crystal'],['Adama','adama'],['Savannah','savannah'],['Shivashakti Bio Technologies','shivashakti'],['ICICI Bank','icici-bank'],
    ['PwC','pwc'],['Simply Fresh','simply-fresh'],['NCDEX','ncdex'],['Samunnati','samunnati'],['Vegrow','vegrow'],
    ['ICRISAT','icrisat'],['ADM','adm'],['Rijk Zwaan','rijk-zwaan'],['Cargill','cargill'],['WayCool','waycool'],
    ['BigBasket','bigbasket'],['Ninjacart','ninjacart'],['Dunzo','dunzo'],['Fraazo','fraazo'],['BASF','basf'],['Axis Bank','axis-bank']
  ];
  const marks = recruiterLogos.map(([name, file], index) => {
    const mark = document.createElement('span');
    mark.className = 'industry-globe__logo';
    mark.setAttribute('aria-hidden', 'true');
    const image = document.createElement('img');
    image.src = `assets/recruiter-logos/${file}.png`;
    image.alt = '';
    image.loading = 'lazy';
    mark.append(image);
    const vertical = 1 - 2 * (index + .5) / recruiterLogos.length;
    mark.dataset.lat = String(Math.asin(vertical));
    mark.dataset.lon = String(index * 2.399963229728653);
    logoRotor.append(mark);
    return mark;
  });
  let tickerIndex = 0;
  setInterval(() => {
    ticker.classList.remove('is-changing');
    void ticker.offsetWidth;
    tickerIndex = (tickerIndex + 1) % recruiterLogos.length;
    ticker.textContent = recruiterLogos[tickerIndex][0];
    ticker.classList.add('is-changing');
  }, 2400);
  let longitude = 0;
  let tilt = -.12;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let previousFrame = 0;
  const renderGlobe = now => {
    const bounds = logoRotor.getBoundingClientRect();
    const radius = Math.min(bounds.width, bounds.height) * .43;
    const frameTime = Math.min(50, now - previousFrame || 16);
    const smooth = 1 - Math.exp(-frameTime / 180);
    if (!dragging && !industryGlobe.matches(':hover')) longitude += Math.min(40, now - previousFrame) * .00022;
    previousFrame = now;
    const cosYaw = Math.cos(longitude), sinYaw = Math.sin(longitude);
    const cosTilt = Math.cos(tilt), sinTilt = Math.sin(tilt);
    marks.forEach(mark => {
      const lat = Number(mark.dataset.lat), lon = Number(mark.dataset.lon);
      const x = radius * Math.cos(lat) * Math.sin(lon);
      const y = radius * Math.sin(lat);
      const z = radius * Math.cos(lat) * Math.cos(lon);
      const turnedX = x * cosYaw + z * sinYaw;
      const turnedZ = -x * sinYaw + z * cosYaw;
      const screenY = y * cosTilt - turnedZ * sinTilt;
      const depth = y * sinTilt + turnedZ * cosTilt;
      const front = (depth / radius + 1) / 2;
      const targetScale = .66 + front * .38;
      const targetOpacity = .58 + .42 * Math.pow(front, 1.1);
      mark._smoothScale = (mark._smoothScale ?? targetScale) + (targetScale - (mark._smoothScale ?? targetScale)) * smooth;
      mark._smoothOpacity = (mark._smoothOpacity ?? targetOpacity) + (targetOpacity - (mark._smoothOpacity ?? targetOpacity)) * smooth;
      const scale = mark._smoothScale;
      mark.style.transform = `translate(-50%,-50%) translate3d(${turnedX}px,${screenY}px,${depth}px) scale(${scale})`;
      mark.style.opacity = String(mark._smoothOpacity);
      mark.style.zIndex = String(Math.round(front * 30));
    });
    requestAnimationFrame(renderGlobe);
  };
  requestAnimationFrame(renderGlobe);
  industryGlobe.addEventListener('pointerdown', event => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    industryGlobe.setPointerCapture(event.pointerId);
  });
  industryGlobe.addEventListener('pointermove', event => {
    if (!dragging) return;
    longitude += (event.clientX - lastX) * .009;
    tilt = Math.max(-.72, Math.min(.72, tilt + (event.clientY - lastY) * .006));
    lastX = event.clientX;
    lastY = event.clientY;
  });
  const stopDragging = () => { dragging = false; };
  industryGlobe.addEventListener('pointerup', stopDragging);
  industryGlobe.addEventListener('pointercancel', stopDragging);
  industryGlobe.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') longitude -= .18;
    else if (event.key === 'ArrowRight') longitude += .18;
    else if (event.key === 'ArrowUp') tilt = Math.max(-.72, tilt - .12);
    else if (event.key === 'ArrowDown') tilt = Math.min(.72, tilt + .12);
    else return;
    event.preventDefault();
  });
}

// Keep the career wave, traveling marker and milestone labels on one clock.
const careerTrack = document.querySelector('.career-path__track');
if (careerTrack) {
  const wave = careerTrack.querySelector('.career-path__wave-base');
  const accent = careerTrack.querySelector('.career-path__wave-accent');
  const traveler = careerTrack.querySelector('.career-path__traveller');
  const milestones = [...careerTrack.querySelectorAll('.career-path__milestone')];
  const roles = [...careerTrack.querySelectorAll('.career-path__steps li')];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (wave && accent && traveler && milestones.length === roles.length && !reduceMotion.matches) {
    const length = wave.getTotalLength();
    accent.style.strokeDasharray = `0 ${length}`;
    let milestoneDistances = [];
    const locateMilestones = () => {
      milestoneDistances = milestones.map(marker => {
        const circle = marker.querySelector('circle');
        const x = Number(circle.getAttribute('cx'));
        const y = Number(circle.getAttribute('cy'));
        let best = 0, bestDistance = Infinity;
        for (let i = 0; i <= 600; i++) {
          const d = length * i / 600;
          const point = wave.getPointAtLength(d);
          const dx = point.x - x, dy = point.y - y;
          const distance = dx * dx + dy * dy;
          if (distance < bestDistance) { bestDistance = distance; best = d; }
        }
        return best / length;
      });
    };
    locateMilestones();
    addEventListener('resize', locateMilestones, { passive: true });
    const duration = 8000;
    let startTime;
    let previousProgress = 0;
    const animateCareerPath = now => {
      if (document.hidden) { requestAnimationFrame(animateCareerPath); return; }
      if (startTime === undefined) startTime = now;
      const progress = ((now - startTime) % duration) / duration;
      const distance = progress * length;
      const point = wave.getPointAtLength(distance);
      accent.style.strokeDasharray = `${distance} ${length}`;
      accent.style.strokeDashoffset = '0';
      traveler.setAttribute('cx', point.x);
      traveler.setAttribute('cy', point.y);
      if (progress < previousProgress) roles.forEach(role => role.classList.remove('is-revealed'));
      milestoneDistances.forEach((milestone, index) => {
        const passed = progress >= milestone;
        if (passed) roles[index].classList.add('is-revealed');
      });
      previousProgress = progress;
      requestAnimationFrame(animateCareerPath);
    };
    requestAnimationFrame(animateCareerPath);
  } else {
    roles.forEach(role => role.classList.add('is-revealed'));
  }
}

const pillarDescriptions = {
  business: 'Build management capability across marketing, finance, strategy and organisations.',
  sector: 'Understand food and agriculture value chains, markets and the forces reshaping them.',
  field: 'Take learning into farms, enterprises and communities through practical exposure.'
};
const pillarDetail = document.querySelector('.programme-pillars__detail');
document.querySelectorAll('.programme-pillars__themes button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.programme-pillars__themes button').forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    pillarDetail.classList.remove('is-changing');
    void pillarDetail.offsetWidth;
    pillarDetail.textContent = pillarDescriptions[button.dataset.pillar];
    pillarDetail.classList.add('is-changing');
  });
});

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

// Reveal placement report panels as the section enters view.
const placementReport = document.querySelector('.placement-layout');
if (placementReport && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const placementObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in-view');
        placementObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  placementObserver.observe(placementReport);
}
