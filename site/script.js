/* ===== Footer year ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Mobile nav toggle ===== */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle?.addEventListener('click', ()=>{
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Close menu on link click / outside / Esc
navLinks?.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click', ()=> navLinks.classList.remove('open'));
});
document.addEventListener('click', (e)=>{
  if(!navLinks || !navToggle) return;
  const inside = navLinks.contains(e.target) || navToggle.contains(e.target);
  if(!inside) navLinks.classList.remove('open');
});
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape') navLinks?.classList.remove('open');
});

/* ===== Theme toggle (system-aware + persistence) ===== */
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(mode){ // 'dark' | 'light'
  root.classList.remove('dark','light');
  root.classList.add(mode);
  document.documentElement.style.colorScheme = mode;
  if(themeBtn){
    themeBtn.textContent = mode === 'dark' ? 'Light Mode' : 'Dark Mode';
    themeBtn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
  }
}

const saved = localStorage.getItem('theme');
if(saved){
  applyTheme(saved);
}else{
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(sysDark ? 'dark' : 'light');
}

themeBtn?.addEventListener('click', ()=>{
  const next = root.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

/* ===== Smooth scroll with sticky header offset ===== */
const OFFSET = 70;
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    const id = link.getAttribute('href');
    const el = document.querySelector(id);
    if(!el) return;
    e.preventDefault();
    const y = el.getBoundingClientRect().top + window.scrollY - OFFSET;
    window.scrollTo({ top: y, behavior: 'smooth' });
    history.pushState(null, '', id);
  });
});

/* ===== Scrollspy (active nav link) ===== */
const sections = document.querySelectorAll('main .section[id]');
const navItems = Array.from(document.querySelectorAll('.nav-links a'));

const spy = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    const id = entry.target.getAttribute('id');
    const link = navItems.find(a => a.getAttribute('href') === `#${id}`);
    if(!link) return;
    if(entry.isIntersecting){
      navItems.forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
},{
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0.01
});

sections.forEach(sec => spy.observe(sec));

/* ===== Reveal-on-scroll (fixed) ===== */
document.querySelectorAll('.section, .card').forEach(el => el.classList.add('reveal'));

const revObs = new IntersectionObserver((entries, obs)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      obs.unobserve(entry.target);
    }
  });
},{
  rootMargin: '0px 0px -10% 0px',
  threshold: 0.05
});

document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ===== Contact form (demo) ===== */
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  console.log('Form submit', data);
  form.querySelector('.form-msg').textContent = 'Thanks! I will get back to you soon.';
  form.reset();
});
