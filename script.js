/* ============================================================
   Alumni NetLabs — script.js  (vanilla, no dependencies)
   ============================================================ */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar: shadow on scroll ---------- */
  var navbar = document.getElementById('navbar');
  function onScroll() {
    if (window.scrollY > 12) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu toggle ---------- */
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  function closeMenu() {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  function openMenu() {
    navLinks.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  }
  toggle.addEventListener('click', function () {
    if (navLinks.classList.contains('open')) closeMenu();
    else openMenu();
  });
  // Close menu when a link is tapped
  navLinks.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeMenu();
  });
  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Smooth scroll with sticky-nav offset ---------- */
  var NAV_H = 66;
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - NAV_H + 1;
      window.scrollTo({ top: top, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Animated stat counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (prefersReduced) { el.textContent = target + suffix; return; }

    var duration = 1600;
    var start = null;

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function frame(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var value = Math.round(easeOutCubic(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(frame);
  }

  var statNums = document.querySelectorAll('.stat-num');
  if ('IntersectionObserver' in window && statNums.length) {
    var statObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(function (n) { statObserver.observe(n); });
  } else {
    // Fallback: just show final numbers
    statNums.forEach(function (n) {
      n.textContent = n.getAttribute('data-target') + (n.getAttribute('data-suffix') || '');
    });
  }

  /* ---------- Scroll reveal for sections ---------- */
  var revealEls = document.querySelectorAll(
    '.course-card, .step, .testimonial, .section-head, .enroll-copy, .enroll-form'
  );
  revealEls.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window && !prefersReduced) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // small stagger based on position within its group
          var delay = (entry.target.dataset.delay || 0) * 1;
          setTimeout(function () { entry.target.classList.add('in'); }, delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    // stagger cards within each grid
    function stagger(selector) {
      document.querySelectorAll(selector).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, idx) {
          if (child.classList.contains('reveal')) child.dataset.delay = idx * 80;
        });
      });
    }
    stagger('.card-grid');
    stagger('.steps');
    stagger('.testimonial-grid');

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Enrollment form validation ---------- */
  var form = document.getElementById('enrollForm');
  var success = document.getElementById('formSuccess');

  function setError(input, msg) {
    var err = form.querySelector('.field-error[data-for="' + input.id + '"]');
    if (err) err.textContent = msg || '';
    if (msg) input.classList.add('invalid');
    else input.classList.remove('invalid');
  }

  // Accepts Kenyan formats: 07XXXXXXXX, 01XXXXXXXX, +2547XXXXXXXX, with spaces.
  function validPhone(raw) {
    var v = raw.replace(/[\s\-()]/g, '');
    return /^(?:\+254|0)(?:7|1)\d{8}$/.test(v);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements['name'];
      var phone = form.elements['phone'];
      var ok = true;

      if (!name.value.trim() || name.value.trim().length < 2) {
        setError(name, 'Please enter your full name.');
        ok = false;
      } else setError(name, '');

      if (!phone.value.trim()) {
        setError(phone, 'Phone number is required.');
        ok = false;
      } else if (!validPhone(phone.value)) {
        setError(phone, 'Enter a valid Kenyan number, e.g. 0712 345 678.');
        ok = false;
      } else setError(phone, '');

      if (!ok) {
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Success — in production this would POST to an SMS-onboarding endpoint.
      success.hidden = false;
      form.querySelector('button[type="submit"]').textContent = 'Welcome aboard ✓';
      name.value = '';
      phone.value = '';
      success.focus && success.focus();
      setTimeout(function () {
        try { success.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' }); } catch (_) {}
      }, 50);
    });

    // Clear errors as the user fixes them
    ['name', 'phone'].forEach(function (id) {
      var el = form.elements[id];
      if (el) el.addEventListener('input', function () { setError(el, ''); });
    });
  }
})();
