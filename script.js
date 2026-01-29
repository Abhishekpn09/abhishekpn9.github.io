// Mobile nav
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navList.classList.remove('open')));
}

// Reveal on scroll
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Scroll progress
const progressBar = document.getElementById('progressBar');
function updateProgress(){
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const p = docH > 0 ? (scrollTop / docH) * 100 : 0;
  if (progressBar) progressBar.style.width = p.toFixed(2) + '%';
}
window.addEventListener('scroll', updateProgress, { passive:true });
updateProgress();

// Back to top
const toTop = document.getElementById('toTop');
function updateToTop(){
  if (!toTop) return;
  if (window.scrollY > 520) toTop.classList.add('show');
  else toTop.classList.remove('show');
}
window.addEventListener('scroll', updateToTop, { passive:true });
updateToTop();
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle (persist)
const toggle = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if(savedTheme){
  root.setAttribute('data-theme', savedTheme);
  toggle.textContent = savedTheme === 'light' ? '🌞' : '🌙';
} else {
  root.setAttribute('data-theme', 'dark');
}

toggle?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', current);
  localStorage.setItem('theme', current);
  toggle.textContent = current === 'light' ? '🌞' : '🌙';
});

// Count-up stats
function animateCount(el){
  const target = Number(el.getAttribute('data-count') || '0');
  const duration = 900;
  const start = performance.now();
  function tick(now){
    const t = Math.min(1, (now - start) / duration);
    const v = Math.round(target * (0.2 + 0.8*t));
    el.textContent = String(v);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = String(target);
  }
  requestAnimationFrame(tick);
}
const statNums = document.querySelectorAll('.stat__num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      statNums.forEach(animateCount);
      statObserver.disconnect();
    }
  });
}, { threshold: 0.35 });
const statsBlock = document.querySelector('.stats');
if(statsBlock) statObserver.observe(statsBlock);

// Certificate modal
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');

function openModal(src, title){
  modalImg.src = src;
  modalTitle.textContent = title || 'Certificate';
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.certCard').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.img, btn.dataset.title));
});
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  const close = e.target?.dataset?.close;
  if (close) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal?.classList.contains('show')) closeModal();
});
