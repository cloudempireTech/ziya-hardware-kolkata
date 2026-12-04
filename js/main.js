/**
 * ZIYA HARDWARE — INTERACTIVITY ENGINE
 * Chandni Chowk / 159A Lenin Sarani, Kolkata
 */

document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  document.querySelectorAll('.drawer-link').forEach(l => l.addEventListener('click', () => {
    mobileDrawer?.classList.remove('active');
    hamburgerBtn?.setAttribute('aria-expanded', 'false');
  }));
  hamburgerBtn?.addEventListener('click', () => {
    const exp = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    hamburgerBtn.setAttribute('aria-expanded', String(!exp));
    mobileDrawer?.classList.toggle('active');
  });

  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 36) siteHeader?.classList.add('scrolled');
    else siteHeader?.classList.remove('scrolled');
  }, { passive: true });

  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); o.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    glideEls.forEach(el => obs.observe(el));
  } else glideEls.forEach(el => el.classList.add('in-view'));

  const counters = document.querySelectorAll('.stat-counter');
  let started = false;
  function runCounters() {
    counters.forEach(el => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const t0 = performance.now();
      function step(now) {
        const p = Math.min((now - t0) / 1500, 1);
        const v = target * (1 - Math.pow(1 - p, 3));
        el.textContent = dec > 0 ? v.toFixed(dec) : Math.floor(v).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = dec > 0 ? target.toFixed(dec) : target.toLocaleString();
      }
      requestAnimationFrame(step);
    });
  }
  const tel = document.querySelector('.hero-telemetry-grid');
  if (tel && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => { if (entries[0].isIntersecting && !started) { started = true; runCounters(); } }, { threshold: 0.2 }).observe(tel);
  } else if (counters.length) runCounters();

  const twEl = document.querySelector('.dynamic-typewriter');
  if (twEl) {
    const words = ['Cabinet & Wardrobe Handles', 'Ozone & Godrej Locks', 'Soft-Close Hinges & Channels', 'Modular Kitchen Fittings'];
    let wi = 0, ci = 0, del = false;
    (function loop() {
      const w = words[wi];
      twEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
      let d = del ? 42 : 78;
      if (!del && ci === w.length) { del = true; d = 1600; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; d = 350; }
      setTimeout(loop, d);
    })();
  }

  const vid = document.querySelector('.hero-video');
  const vbtn = document.querySelector('.video-control-btn');
  if (vid && vbtn) {
    vbtn.addEventListener('click', () => {
      if (vid.paused) { vid.play().catch(() => {}); vbtn.innerHTML = '&#10074;&#10074;'; }
      else { vid.pause(); vbtn.innerHTML = '&#9654;'; }
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      const cat = btn.getAttribute('data-filter');
      filterItems.forEach(item => {
        item.style.display = (cat === 'all' || (item.getAttribute('data-category') || '').includes(cat)) ? '' : 'none';
      });
    });
  });

  const estWrap = document.getElementById('hardware-estimator');
  if (estWrap) {
    let cat = 'Door & Cabinet Handles', fin = 'Brushed Brass / Gold', qty = 'Home Renovation Set';
    const oC = document.getElementById('est-cat-out');
    const oF = document.getElementById('est-fin-out');
    const oQ = document.getElementById('est-qty-out');
    const oBtn = document.getElementById('est-wa-btn');
    function sync() {
      if (oC) oC.textContent = cat;
      if (oF) oF.textContent = fin;
      if (oQ) oQ.textContent = qty;
      if (oBtn) {
        const msg = `Namaste Ziya Hardware! I need a product & trade quote.\n• Category: ${cat}\n• Finish: ${fin}\n• Order Scope: ${qty}`;
        oBtn.href = `https://wa.me/918961133670?text=${encodeURIComponent(msg)}`;
      }
    }
    estWrap.querySelectorAll('.choice-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const g = btn.getAttribute('data-group');
        estWrap.querySelectorAll(`.choice-pill[data-group="${g}"]`).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const v = btn.getAttribute('data-value');
        if (g === 'cat') cat = v;
        if (g === 'fin') fin = v;
        if (g === 'qty') qty = v;
        sync();
      });
    });
    sync();
  }

  const waForm = document.getElementById('wa-trade-form');
  if (waForm) {
    waForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('lead-name')?.value || '').trim();
      const purpose = (document.getElementById('lead-purpose')?.value || 'Architectural Hardware').trim();
      const msg = (document.getElementById('lead-message')?.value || '').trim();
      const full = `Namaste Ziya Hardware (159A Lenin Sarani)!\nName / Firm: ${name}\nRequirement: ${purpose}\nSizes & Quantities: ${msg || 'Please share catalogue availability and trade quote.'}`;
      window.open(`https://wa.me/918961133670?text=${encodeURIComponent(full)}`, '_blank', 'noopener,noreferrer');
    });
  }
});
