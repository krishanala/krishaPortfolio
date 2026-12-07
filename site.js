/*
  Shared behaviour for index.html and case-study-internship.html.

  - Day / Night switch (#themeToggle): sets data-theme on <html> and remembers
    it in localStorage under "theme". sky.js watches data-theme and crossfades.
  - Scenes: every element with data-scene="Name" is a scene. The bottom slate
    (#slateName) names the scene you're in, the gold playhead (#playhead)
    shows how far through the page you are, and the matching link in the top
    band (#navLinks) is marked as the current one.
  - Menu button (#navToggle) for narrow screens.
  - Scene cuts: section titles (.sec-title) cut in as they arrive. Skipped
    when the visitor has asked for reduced motion.

  Include it at the end of <body>, before sky.js.
*/
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Year in the footer ----
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ---- Day / Night switch ----
  var themeToggle = document.getElementById('themeToggle');

  function syncToggle() {
    themeToggle.setAttribute('aria-checked', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* won't persist, that's fine */ }
      syncToggle();
    });
    syncToggle();
  }

  // ---- Menu button (narrow screens) ----
  var bar = document.getElementById('bar');
  var navToggle = document.getElementById('navToggle');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#navLinks a[href^="#"]'));

  function setMenu(open) {
    if (!bar || !navToggle) return;
    bar.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (bar && navToggle) {
    navToggle.addEventListener('click', function () { setMenu(!bar.classList.contains('open')); });
    navLinks.forEach(function (link) { link.addEventListener('click', function () { setMenu(false); }); });

    document.addEventListener('click', function (event) {
      if (!bar.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && bar.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  // ---- Scenes: slate, playhead and the current section in the nav ----
  var scenes = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
  var slateName = document.getElementById('slateName');
  var playhead = document.getElementById('playhead');
  var current = null;
  var pinned = null;   // set when a link takes the visitor to a scene; cleared when they scroll themselves
  var ticking = false;

  function setCurrent(scene) {
    if (scene === current) return;
    current = scene;
    var id = scene ? scene.id : '';
    navLinks.forEach(function (link) {
      var on = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (slateName && scene) slateName.textContent = scene.getAttribute('data-scene');
  }

  function measure() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY;
    if (playhead) playhead.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4) + ')';
    if (!scenes.length) return;

    if (pinned) { setCurrent(pinned); return; }

    // The scene whose top (its title) has passed 55% of the way down the screen,
    // so the slate changes soon after the title cuts in, not a screen later…
    var line = window.innerHeight * 0.55;
    var pick = scenes[0];
    for (var i = 0; i < scenes.length; i++) {
      if (scenes[i].getBoundingClientRect().top <= line) pick = scenes[i];
    }
    // …or the last one once the page can't scroll any further.
    if (max > 0 && y >= max - 2) pick = scenes[scenes.length - 1];
    setCurrent(pick);
  }

  function requestMeasure() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(measure);
    }
  }

  function sceneFor(hash) {
    if (!hash || hash.length < 2) return null;
    var target = document.getElementById(decodeURIComponent(hash.slice(1)));
    return target ? (target.closest('[data-scene]') || null) : null;
  }

  // A link to a scene pins it, so a short section near the end stays marked
  // even though the page can't scroll its title up to the 40% line.
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var scene = sceneFor(link.getAttribute('href'));
    if (scene) {
      pinned = scene;
      setCurrent(scene);
    }
  });

  function unpin() {
    if (pinned) {
      pinned = null;
      requestMeasure();
    }
  }

  var scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
  window.addEventListener('wheel', unpin, { passive: true });
  window.addEventListener('touchstart', unpin, { passive: true });
  window.addEventListener('keydown', function (event) {
    if (scrollKeys.indexOf(event.key) !== -1 && !/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(event.target.tagName)) unpin();
  });

  window.addEventListener('scroll', requestMeasure, { passive: true });
  window.addEventListener('resize', requestMeasure);
  pinned = sceneFor(window.location.hash);
  measure();

  // ---- Scene cuts ----
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    var titles = Array.prototype.slice.call(document.querySelectorAll('.sec-title'));
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    titles.forEach(function (title) {
      // Titles already on screen (or above it) are shown straight away.
      if (title.getBoundingClientRect().top < window.innerHeight * 0.92) title.classList.add('in');
      else observer.observe(title);
    });
    root.classList.add('cuts');
  }
})();
