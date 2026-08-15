/* =========================================================
   Portofolio — Pandu Anugrah
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tema terang / gelap ---------- */
  var html = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');

  var saved = null;
  try { saved = localStorage.getItem('pa-theme'); } catch (e) { /* storage diblokir */ }

  if (saved) {
    html.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    html.setAttribute('data-theme', 'light');
  }

  themeToggle.addEventListener('click', function () {
    var next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('pa-theme', next); } catch (e) { /* abaikan */ }
  });

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById('burger');
  var navMenu = document.getElementById('navMenu');

  function closeMenu() {
    navMenu.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    var open = navMenu.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  navMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Navbar: shadow, progress bar, link aktif ---------- */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('scrollProgress');
  var toTop = document.getElementById('toTop');
  var links = Array.prototype.slice.call(navMenu.querySelectorAll('.nav__link'));
  var sections = links
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    nav.classList.toggle('is-scrolled', y > 10);
    toTop.classList.toggle('is-shown', y > 500);
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    var current = '';
    sections.forEach(function (sec) {
      if (y >= sec.offsetTop - 140) current = sec.id;
    });
    links.forEach(function (l) {
      l.classList.toggle('is-active', l.getAttribute('href') === '#' + current);
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Animasi reveal saat scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-shown');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealItems.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-shown'); });
  }

  /* ---------- Skill bar & angka statistik ---------- */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }

    var start = null;
    var duration = 1300;

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      // easeOutCubic
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var triggers = [];
  var skillsTop = document.querySelector('.skills__top');
  if (skillsTop) triggers.push({ el: skillsTop, run: function (el) { el.classList.add('is-shown'); } });
  document.querySelectorAll('.stat__num').forEach(function (el) {
    triggers.push({ el: el, run: animateCount });
  });

  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var t = triggers.find(function (x) { return x.el === entry.target; });
        if (t) t.run(t.el);
        io2.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    triggers.forEach(function (t) { io2.observe(t.el); });
  } else {
    triggers.forEach(function (t) { t.run(t.el); });
  }

  /* ---------- Efek mengetik pada hero ---------- */
  var typed = document.getElementById('typed');
  var words = [
    'Front-End Developer',
    'UI/UX Designer',
    'SketchUp Plugin Developer',
    'AI Engineer & Researcher'
  ];

  if (typed) {
    if (reduceMotion) {
      typed.textContent = words[0];
    } else {
      var wordIndex = 0;
      var charIndex = 0;
      var deleting = false;

      (function type() {
        var word = words[wordIndex];
        charIndex += deleting ? -1 : 1;
        typed.textContent = word.slice(0, charIndex);

        var delay = deleting ? 45 : 95;

        if (!deleting && charIndex === word.length) {
          delay = 1700;
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = 350;
        }
        setTimeout(type, delay);
      })();
    }
  }

  /* ---------- Form kontak (mailto) ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var EMAIL = 'pandupandusetiaanugrah0281@gmail.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var fields = ['name', 'email', 'subject', 'message'].map(function (id) {
      return document.getElementById(id);
    });

    var valid = true;
    fields.forEach(function (f) {
      var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle('is-invalid', bad);
      if (bad) valid = false;
    });

    if (!valid) {
      note.textContent = 'Mohon lengkapi semua kolom dengan benar.';
      note.className = 'form-note err';
      return;
    }

    var name = fields[0].value.trim();
    var from = fields[1].value.trim();
    var subject = fields[2].value.trim();
    var message = fields[3].value.trim();

    var body = 'Nama: ' + name + '\nEmail: ' + from + '\n\n' + message;
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    note.textContent = 'Aplikasi email Anda akan terbuka. Terima kasih!';
    note.className = 'form-note ok';
    form.reset();
  });

  /* ---------- Tahun di footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
