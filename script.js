// Mobile menu
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const header = document.getElementById('header');

function setMenuOpen(open) {
  toggle.classList.toggle('open', open);
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !header.contains(e.target)) setMenuOpen(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 960 && nav.classList.contains('open')) setMenuOpen(false);
});

// Header shadow on scroll
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Pre-select service when clicking "Book this service"
const serviceSelect = document.getElementById('serviceSelect');
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => { serviceSelect.value = link.dataset.service; });
});

// Forms (Formspree AJAX submission)
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
}

document.querySelectorAll('[data-form]').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    const formData = new FormData(form);
    const firstName = (formData.get('name') || '').toString().trim().split(' ')[0];

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        showToast(`Thank you${firstName ? ', ' + firstName : ''}! Your request has been sent. We'll call you shortly.`);
        form.reset();
      } else {
        const err = await res.json().catch(() => ({}));
        const msg = err.errors ? err.errors.map(x => x.message).join(', ') : 'Could not send request. Please call (214) 204-4050.';
        showToast(msg);
      }
    } catch {
      showToast('Network error. Please try again or call (214) 204-4050.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Reviews ----------
(function initReviews() {
  if (typeof REVIEWS === 'undefined') return;
  const grid = document.getElementById('reviewsGrid');
  const filtersEl = document.getElementById('reviewFilters');
  const loadMore = document.getElementById('loadMore');
  const notice = document.getElementById('sampleNotice');
  if (notice && !REVIEWS_ARE_SAMPLES) notice.remove();

  const starStr = r => '★'.repeat(r) + `<span class="off">${'★'.repeat(5 - r)}</span>`;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Summary
  const avg = REVIEWS.reduce((a, r) => a + r.rating, 0) / REVIEWS.length;
  document.getElementById('avgRating').textContent = avg.toFixed(1);
  document.getElementById('avgStars').innerHTML = starStr(Math.round(avg));
  document.getElementById('reviewCount').textContent = `Based on ${REVIEWS.length} reviews`;
  document.getElementById('ratingBars').innerHTML = [5, 4, 3, 2, 1].map(n => {
    const c = REVIEWS.filter(r => r.rating === n).length;
    return `<div class="bar-row"><span>${n} ★</span><div class="bar"><i style="width:${(c / REVIEWS.length) * 100}%"></i></div><span>${c}</span></div>`;
  }).join('');

  // Filters
  const services = ['All', ...new Set(REVIEWS.map(r => r.service))];
  let active = 'All', shown = 6;
  filtersEl.innerHTML = services.map(s => `<button class="filter-btn${s === 'All' ? ' active' : ''}" data-filter="${s}">${s}</button>`).join('');
  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('.filter-btn'); if (!b) return;
    filtersEl.querySelectorAll('.filter-btn').forEach(x => x.classList.toggle('active', x === b));
    active = b.dataset.filter; shown = 6; render();
  });

  function render() {
    const list = REVIEWS.filter(r => active === 'All' || r.service === active);
    grid.innerHTML = list.slice(0, shown).map(r => `
      <figure class="review-card">
        <div class="review-top"><div class="stars">${starStr(r.rating)}</div><span class="review-service">${esc(r.service)}</span></div>
        <blockquote>"${esc(r.text)}"</blockquote>
        <figcaption><span class="avatar">${esc(r.name[0])}</span><div><strong>${esc(r.name)}</strong><span>${esc(r.location)} • ${esc(r.date)}</span></div></figcaption>
      </figure>`).join('');
    loadMore.style.display = list.length > shown ? '' : 'none';
  }
  loadMore.addEventListener('click', () => { shown += 6; render(); });
  render();
})();
