// Minimal JS: mobile nav toggle, smooth scroll, suggestion + donation form handlers, small toasts.

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');

  function setNavOpen(open) {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    // change button symbol
    menuBtn.textContent = open ? '✕' : '☰';
  }

  function toggleMenu() { setNavOpen(!mobileNav.classList.contains('open')); }
  // expose for inline onclick in HTML (you used toggleMenu() earlier)
  window.toggleMenu = toggleMenu;

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', toggleMenu);
    // close when clicking a nav link on small screens
    mobileNav.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a && window.innerWidth <= 900) setNavOpen(false);
    });
    // click outside to close
    document.addEventListener('click', (e) => {
      if (window.innerWidth > 900) return;
      if (!mobileNav.contains(e.target) && !menuBtn.contains(e.target)) setNavOpen(false);
    });
    // close on resize to larger screens
    window.addEventListener('resize', () => { if (window.innerWidth > 900) setNavOpen(false); });
  }

  // smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });

  // toast helper
  function showToast(msg, ok = true, ms = 2200) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style = "position:fixed;right:16px;bottom:20px;padding:10px 14px;border-radius:10px;color:#fff;font-weight:700;z-index:9999";
    t.style.background = ok ? "linear-gradient(90deg,#22c55e,#16a34a)" : "linear-gradient(90deg,#ef4444,#fb7185)";
    document.body.appendChild(t);
    requestAnimationFrame(()=>{ t.style.opacity = '1'; t.style.transition='opacity .25s, transform .25s';});
    setTimeout(()=> { t.style.opacity = '0'; setTimeout(()=> t.remove(),300); }, ms);
  }

  // suggestion form handling (stores in localStorage demo)
  const suggestionForm = document.getElementById('suggestionForm');
  const formFeedback = document.getElementById('formFeedback');
  if (suggestionForm) {
    suggestionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = suggestionForm.querySelector('[name="name"]').value.trim();
      const category = suggestionForm.querySelector('[name="category"]').value.trim();
      const text = suggestionForm.querySelector('[name="suggestion"]').value.trim();
      if (!name || !category || !text) {
        if (formFeedback) { formFeedback.hidden = false; formFeedback.textContent = 'Please fill required fields.'; }
        showToast('Please complete required fields', false);
        return;
      }
      const item = { name, category, text, date: new Date().toISOString() };
      const arr = JSON.parse(localStorage.getItem('suggestions') || '[]');
      arr.unshift(item);
      localStorage.setItem('suggestions', JSON.stringify(arr));
      suggestionForm.reset();
      if (formFeedback) { formFeedback.hidden = false; formFeedback.textContent = 'Suggestion submitted — thank you.'; }
      showToast('Suggestion saved', true);
    });
    const resetBtn = document.getElementById('formReset');
    if (resetBtn) resetBtn.addEventListener('click', () => { suggestionForm.reset(); if (formFeedback) { formFeedback.hidden = true; } });
  }

  // donation form feedback (demo)
  const donationForm = document.getElementById('donationForm');
  if (donationForm) {
    donationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = donationForm.querySelector('[name="name"]').value.trim();
      const amount = donationForm.querySelector('[name="amount"]').value;
      if (!name || !amount || Number(amount) <= 0) {
        showToast('Enter valid name and amount', false);
        return;
      }
      donationForm.reset();
      showToast(`Thanks ${name}! Donation of $${Number(amount).toFixed(2)} received (demo)`);
    });
  }
});

function randomPrice(base){ return (base + Math.random()*50 - 25).toFixed(2); }
setInterval(()=>{
  document.getElementById("prices").innerHTML = `
    BTC: $${randomPrice(97200)}<br>
    ETH: $${randomPrice(4800)}<br>
    SOL: $${randomPrice(210)}<br>
  `;
}, 1500);