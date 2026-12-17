const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');
if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  });
}

const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navlinks a').forEach((a) => {
  if (a.getAttribute('href') === here) a.classList.add('active');
});

const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Stagger reveal delays inside grids for a smoother cascade
document.querySelectorAll('.grid3, .project-grid').forEach((grid) => {
  grid.querySelectorAll('.reveal').forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx * 75, 300)}ms`;
  });
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Interactive 3D tilt + spotlight sheen (desktop pointers with motion enabled)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (!reducedMotion && finePointer) {
  const attachTilt = (el, maxDeg, liftPx) => {
    let rafId = null;
    el.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * maxDeg;
        const ry = (px - 0.5) * maxDeg;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-${liftPx}px)`;
      });
    });
    el.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = '';
    });
  };

  document.querySelectorAll('[data-tilt]').forEach((el) => {
    attachTilt(el, Number(el.dataset.tilt) || 10, 4);
  });
  document.querySelectorAll('.service, .project').forEach((el) => {
    attachTilt(el, 6, 5);
  });
}

document.querySelectorAll('[data-filter]').forEach((btn) =>
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('[data-category]').forEach((card) => {
      card.hidden = !(f === 'all' || card.dataset.category.split(' ').includes(f));
    });
  })
);

const form = document.querySelector('#project-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent('Freelance project enquiry — ' + d.get('service'));
    const body = encodeURIComponent(
      `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nBudget: ${d.get('budget')}\nTimeline: ${d.get('timeline')}\n\nProject details:\n${d.get('details')}`
    );
    location.href = `mailto:thumula.bhashana@gmail.com?subject=${subject}&body=${body}`;
  });
}
