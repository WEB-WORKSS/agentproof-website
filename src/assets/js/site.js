(function () {
  'use strict';

  // Header shadow on scroll
  var header = document.querySelector('[data-header]');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1120) setMenu(false); });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var endpoint = form.getAttribute('data-endpoint');
  var to = form.getAttribute('data-email');

  // ?plan= preselect
  try {
    var plan = new URLSearchParams(window.location.search).get('plan');
    var sel = form.querySelector('[name="plan"]');
    if (plan && sel && sel.querySelector('option[value="' + plan.replace(/[^a-z-]/g, '') + '"]')) sel.value = plan;
  } catch (e) { /* ignore */ }

  function show(kind, msg) {
    status.className = 'form-status show ' + kind;
    status.textContent = msg;
    status.focus();
  }

  function validate() {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (el) {
      var err = document.getElementById(el.id + '-err');
      var valid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (err) err.textContent = valid ? '' : (el.getAttribute('data-err') || 'This field is required.');
      if (!valid && ok) { el.focus(); ok = false; }
    });
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('[name="company_website"]').value) return; // honeypot
    if (!validate()) return;
    var data = {};
    new FormData(form).forEach(function (v, k) { if (k !== 'company_website') data[k] = String(v).trim(); });
    var btn = form.querySelector('[type="submit"]');

    if (endpoint) {
      btn.disabled = true; btn.textContent = 'Sending...';
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); show('ok', 'Thank you. Your request has reached our team and we will reply by email.'); form.reset(); })
        .catch(function () { show('bad', 'Sorry, the form could not be sent. Please email us at ' + to + '.'); })
        .finally(function () { btn.disabled = false; btn.textContent = 'Send request'; });
      return;
    }

    // No endpoint configured: open a pre-filled email instead.
    var planSel = form.querySelector('[name="plan"]');
    var lines = [
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Institution: ' + data.company,
      'Role: ' + (data.role || '-'),
      'Institution type: ' + (data.segment || '-'),
      'Interested in: ' + (planSel ? planSel.options[planSel.selectedIndex].text : (data.plan || '-')),
      'Active agents: ' + (data.sites || '-'),
      '',
      data.message || ''
    ];
    var subject = 'Pilot enquiry from ' + data.company;
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    show('ok', 'Your email app should open with your request filled in. Press send there to reach us. If nothing opened, email ' + to + ' directly.');
  });
})();
