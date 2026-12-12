// Mocksville Barbershop — shared behavior across all pages
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var desktop = window.matchMedia('(min-width: 1061px)');

  // ---- Mobile menu ----
  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    desktop.addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }

  // ---- Header shadow once the page scrolls ----
  function onScroll() { header && header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Reveal-on-scroll ----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---- Homepage: highlight the nav link for the section in view ----
  if (document.body.classList.contains('page-home') && 'IntersectionObserver' in window) {
    var links = {
      home: document.querySelector('[data-nav="home"]'),
      barbers: document.querySelector('[data-nav="barbers"]'),
      about: document.querySelector('[data-nav="about"]'),
    };
    var current = 'home';
    function setActive(key) {
      if (key === current) return;
      current = key;
      Object.keys(links).forEach(function (k) {
        if (!links[k]) return;
        if (k === key) links[k].setAttribute('aria-current', k === 'home' ? 'page' : 'location');
        else links[k].removeAttribute('aria-current');
      });
    }
    var sections = ['barbers', 'about'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      setActive(visible.about ? 'about' : visible.barbers ? 'barbers' : 'home');
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
