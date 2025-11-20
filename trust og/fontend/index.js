

// Minimal interactivity: scroll to sections smoothly
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// suggestion form handling: client-side validation + save to localStorage (demo)
(function () {
  const form = document.getElementById('suggestionForm');
  const feedback = document.getElementById('formFeedback');
  const resetBtn = document.getElementById('formReset');

  function showMessage(msg, ok = true) {
    feedback.hidden = false;
    feedback.textContent = msg;
    feedback.className = 'form-feedback ' + (ok ? 'ok' : 'error');
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    feedback.hidden = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const category = form.category.value;
    const suggestion = form.suggestion.value.trim();

    if (!name || !category || !suggestion) {
      showMessage('Please fill name, category and suggestion.', false);
      return;
    }

    // read file name if provided (no upload in demo)
    const file = form.attachment.files[0];
    const attachmentName = file ? file.name : null;

    // build suggestion object
    const entry = {
      id: 's_' + Date.now(),
      name, email, category, suggestion,
      attachmentName,
      subscribed: !!form.subscribe.checked,
      createdAt: new Date().toISOString()
    };

    // store in localStorage (demo serverless storage)
    const key = 'ogtrust_suggestions';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.unshift(entry);
    localStorage.setItem(key, JSON.stringify(existing));

    showMessage('Thanks — your suggestion was saved locally. Community voting integration coming soon.');
    form.reset();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    feedback.hidden = true;
  });
})();


// Minimal interactivity: scroll to sections smoothly
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// mobile navbar toggle
(function () {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('siteNav');

  function closeNav() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
  function openNav() {
    nav.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }

  btn.addEventListener('click', e => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // close when clicking a nav link (mobile)
  nav.addEventListener('click', e => {
    if (e.target.tagName === 'A' && window.innerWidth <= 900) closeNav();
  });

  // close when clicking outside
  document.addEventListener('click', e => {
    if (window.innerWidth > 900) return;
    if (!nav.contains(e.target) && !btn.contains(e.target)) closeNav();
  });

  // ensure nav resets on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

// suggestion form handling: client-side validation + save to localStorage (demo)
(function () {
  const form = document.getElementById('suggestionForm');
  const feedback = document.getElementById('formFeedback');
  const resetBtn = document.getElementById('formReset');

  function showMessage(msg, ok = true) {
    feedback.hidden = false;
    feedback.textContent = msg;
    feedback.className = 'form-feedback ' + (ok ? 'ok' : 'error');
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    feedback.hidden = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const category = form.category.value;
    const suggestion = form.suggestion.value.trim();

    if (!name || !category || !suggestion) {
      showMessage('Please fill name, category and suggestion.', false);
      return;
    }

    // read file name if provided (no upload in demo)
    const file = form.attachment.files[0];
    const attachmentName = file ? file.name : null;

    // build suggestion object
    const entry = {
      id: 's_' + Date.now(),
      name, email, category, suggestion,
      attachmentName,
      subscribed: !!form.subscribe.checked,
      createdAt: new Date().toISOString()
    };

    // store in localStorage (demo serverless storage)
    const key = 'ogtrust_suggestions';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.unshift(entry);
    localStorage.setItem(key, JSON.stringify(existing));

    showMessage('Thanks — your suggestion was saved locally. Community voting integration coming soon.');
    form.reset();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    feedback.hidden = true;
  });
})();




(() => {
// MOBILE MENU
const btn = document.getElementById("menuBtn");
const nav = document.getElementById("mobileNav");
btn.onclick = () => { nav.classList.toggle("open"); };

    // close when a link is clicked (mobile)
    siteNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && window.innerWidth <= 900) {
        siteNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // click outside to close
    document.addEventListener('click', (e) => {
      if (window.innerWidth > 900) return;
      if (!siteNav.contains(e.target) && !mobileBtn.contains(e.target)) {
        siteNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Simple ticker simulation */
  const tickerEl = document.querySelector('.ticker');
  let currentPrice = 0;
  if (tickerEl) {
    const priceEl = tickerEl.querySelector('.price');
    const changeEl = tickerEl.querySelector('.change');

    // seed price from data-price attribute if present
    const seed = parseFloat(tickerEl.dataset.price || '12.34');
    currentPrice = isFinite(seed) ? seed : 12.34;
    const updateTicker = (delta) => {
      const prev = currentPrice;
      currentPrice = Math.max(0.0001, +(currentPrice + delta).toFixed(6));
      if (priceEl) priceEl.textContent = currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 });
      if (changeEl) {
        const diff = currentPrice - prev;
        changeEl.textContent = (diff >= 0 ? '+' : '') + diff.toFixed(6);
        changeEl.classList.toggle('up', diff >= 0);
        changeEl.classList.toggle('down', diff < 0);
      }
    };

    // live-ish updates
    setInterval(() => {
      const vol = (Math.random() - 0.48) * (currentPrice * 0.008);
      updateTicker(vol);
    }, 1500);
  }

  /* Orderbook: mock data and rendering */
  const orderbookList = document.querySelector('.orderbook-list');
  const makePrice = (base, step, i) => +(base + step * i).toFixed(6);

  if (orderbookList) {
    // initial mock book
    const seed = currentPrice || 12.345678;
    let bids = new Array(12).fill(0).map((_, i) => ({
      price: makePrice(seed * 0.995, -0.00002, i),
      amount: +(Math.random() * 120 + 0.01).toFixed(4)
    })).reverse();
    let asks = new Array(12).fill(0).map((_, i) => ({
      price: makePrice(seed * 1.005, 0.00002, i),
      amount: +(Math.random() * 120 + 0.01).toFixed(4)
    }));

    function renderBook() {
      orderbookList.innerHTML = '';
      // show asks (sell) first (highest to lowest)
      asks.slice().reverse().forEach(a => {
        const el = document.createElement('div');
        el.className = 'orderbook-item sell';
        el.innerHTML = `<span>${a.price.toFixed(6)}</span><span>${a.amount}</span>`;
        orderbookList.appendChild(el);
      });
      // separator
      const mid = document.createElement('div');
      mid.className = 'orderbook-item small';
      mid.style.opacity = '0.6';
      mid.innerHTML = `<span>--</span><span>Order Book</span>`;
      orderbookList.appendChild(mid);
      // bids (buy)
      bids.forEach(b => {
        const el = document.createElement('div');
        el.className = 'orderbook-item buy';
        el.innerHTML = `<span>${b.price.toFixed(6)}</span><span>${b.amount}</span>`;
        orderbookList.appendChild(el);
      });
    }

    // small periodic shuffle to simulate live book
    setInterval(() => {
      // random tiny drift
      const drift = (Math.random() - 0.5) * 0.0001;
      bids = bids.map((b, i) => ({ price: +(b.price + drift).toFixed(6), amount: +(Math.max(0.0001, b.amount + (Math.random() - 0.5) * 6)).toFixed(4) }));
      asks = asks.map((a) => ({ price: +(a.price + drift).toFixed(6), amount: +(Math.max(0.0001, a.amount + (Math.random() - 0.5) * 6)).toFixed(4) }));
      renderBook();
    }, 2200);

    renderBook();
  }

  /* Simple mini-chart drawn on canvas (auto-updating) */
  function initMiniChart(selector) {
    const container = document.querySelector(selector);
    if (!container) return;
    // create canvas
    const canvas = document.createElement('canvas');
    canvas.width = container.clientWidth || 600;
    canvas.height = 220;
    canvas.style.width = '100%';
    canvas.style.height = '220px';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // data buffer
    const points = new Array(60).fill(0).map((_, i) => 0.5 + Math.sin(i / 6) * 0.07 + Math.random() * 0.02);

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // bg gradient
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(41,182,246,0.08)');
      g.addColorStop(1, 'rgba(255,184,107,0.02)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // line
      ctx.beginPath();
      const max = Math.max(...points);
      const min = Math.min(...points);
      points.forEach((p, i) => {
        const x = (i / (points.length - 1)) * w;
        const y = h - ((p - min) / (max - min || 1)) * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#1de9b6';
      ctx.lineWidth = 2;
      ctx.stroke();

      // last price dot
      const lastX = w;
      const lastY = h - ((points[points.length - 1] - min) / (max - min || 1)) * h;
      ctx.beginPath();
      ctx.fillStyle = '#fff';
      ctx.arc(lastX - 2, lastY, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // update data periodically
    setInterval(() => {
      points.shift();
      const last = points[points.length - 1] || 0.5;
      const next = Math.max(0.01, last + (Math.random() - 0.48) * 0.035);
      points.push(next);
      // resize canvas to devicePixelRatio for crispness
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(container.clientWidth * dpr);
      canvas.height = Math.floor(220 * dpr);
      canvas.style.width = `${container.clientWidth}px`;
      canvas.style.height = `220px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }, 1200);

    // initial draw
    draw();
    // redraw on resize
    window.addEventListener('resize', () => {
      canvas.width = Math.floor(container.clientWidth * (window.devicePixelRatio || 1));
      canvas.style.width = `${container.clientWidth}px`;
      draw();
    });
  }

  // initialize chart placeholder if there's a .chart element
  initMiniChart('.chart');

  /* Trade form handling (buy/sell) */
  const tradeForm = document.querySelector('.trade-actions');
  if (tradeForm) {
    tradeForm.addEventListener('click', (e) => {
      // quick segment toggle
      if (e.target.classList.contains('segment')) {
        e.target.parentElement.querySelectorAll('.segment').forEach(s => s.classList.remove('active'));
        e.target.classList.add('active');
      }
    });

    tradeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // find inputs
      const priceInput = tradeForm.querySelector('input[name="price"]') || tradeForm.querySelector('input[type="number"]');
      const amountInput = tradeForm.querySelector('input[name="amount"]');
      const activeSide = tradeForm.querySelector('.segment.active');
      const side = activeSide && activeSide.classList.contains('buy') ? 'BUY' : 'SELL';
      const price = priceInput ? priceInput.value : null;
      const amount = amountInput ? amountInput.value : null;

      if (!amount || Number(amount) <= 0) {
        showToast('Enter a valid amount', 'error');
        return;
      }

      // show simple confirmation and push to local orderbook (if present)
      showToast(`${side} order submitted • ${amount} @ ${price || 'market'}`, 'ok');

      // optionally update mock orderbook with new order at top
      if (orderbookList) {
        const node = document.createElement('div');
        node.className = `orderbook-item ${side === 'BUY' ? 'buy' : 'sell'}`;
        const displayPrice = price ? parseFloat(price).toFixed(6) : (currentPrice || 0).toFixed(6);
        node.innerHTML = `<span>${displayPrice}</span><span>${(+amount).toFixed(4)}</span>`;
        // insert near top for visibility
        orderbookList.insertBefore(node, orderbookList.firstChild);
        // trim list length
        const extras = orderbookList.querySelectorAll('.orderbook-item');
        if (extras.length > 60) extras[extras.length - 1].remove();
      }

      // reset inputs
      if (priceInput) priceInput.value = '';
      if (amountInput) amountInput.value = '';
    });
  }

  /* simple toast utility */
  function showToast(message, type = 'ok', ms = 2500) {
    const t = document.createElement('div');
    t.className = `site-toast ${type === 'ok' ? 'ok' : 'error'}`;
    t.textContent = message;
    Object.assign(t.style, {
      position: 'fixed',
      right: '16px',
      bottom: '20px',
      zIndex: 9999,
      background: type === 'ok' ? 'linear-gradient(90deg,#22c55e,#16a34a)' : 'linear-gradient(90deg,#ef4444,#fb7185)',
      color: '#fff',
      padding: '10px 14px',
      borderRadius: '10px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
      fontWeight: 800,
      fontSize: '0.95rem',
      opacity: '0',
      transform: 'translateY(6px)'
    });
    document.body.appendChild(t);
    requestAnimationFrame(() => {
      t.style.transition = 'opacity .25s, transform .25s';
      t.style.opacity = '1';
      t.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateY(6px)';
      setTimeout(() => t.remove(), 300);
    }, ms);
  }

  /* small accessibility helpers: keyboard navigable segments */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'm') { // quick toggle mobile menu for testing
      if (mobileBtn) mobileBtn.click();
    }
  });
