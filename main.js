/* عيادات د. مهدي اسحق ود. حنين سعادة — Demo by ARO Solutions */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- scroll reveal ----
     IntersectionObserver drives the reveal. A rAF-throttled sweep backs it up:
     a missed callback would leave content permanently at opacity 0, so anything
     that has reached the viewport is revealed regardless. The sweep detaches
     itself once every element is shown, so it costs nothing afterwards. */
  var pending = [].slice.call(document.querySelectorAll('.reveal'));

  document.querySelectorAll('.svc__card, .doc').forEach(function (el, i) {
    el.style.setProperty('--i', i);
  });

  function show(el) {
    el.classList.add('in-view');
    var i = pending.indexOf(el);
    if (i > -1) pending.splice(i, 1);
  }

  var io = null;
  if (reduce || !('IntersectionObserver' in window)) {
    pending.slice().forEach(show);
  } else {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    pending.forEach(function (el) { io.observe(el); });
  }

  function sweep() {
    var limit = window.innerHeight * 0.94;
    pending.slice().forEach(function (el) {
      if (el.getBoundingClientRect().top < limit) {
        if (io) io.unobserve(el);
        show(el);
      }
    });
  }

  /* ---- sticky header condense + reveal sweep, one rAF tick ---- */
  var hdr = document.getElementById('hdr');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      hdr.classList.toggle('is-scrolled', window.scrollY > 16);
      if (pending.length) sweep();
      else window.removeEventListener('scroll', onScroll);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', function () { if (pending.length) sweep(); });
  onScroll();

  /* ---- open / closed, in Amman time ---- */
  // Sat–Thu 10:00–21:00 · Friday closed.
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function toArabicDigits(n) {
    return String(n).replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
  }

  function ammanNow() {
    try {
      var p = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Amman',
        weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      if (!(o.weekday in days)) return null;
      return { day: days[o.weekday], mins: (+o.hour) * 60 + (+o.minute) };
    } catch (err) {
      return null;
    }
  }

  var now = ammanNow();
  var elStatus = document.getElementById('status');
  var elTxt = document.getElementById('status-txt');

  if (now && elStatus && elTxt) {
    var OPEN = 10 * 60, CLOSE = 21 * 60;
    var isFriday = now.day === 5;
    var isOpen = !isFriday && now.mins >= OPEN && now.mins < CLOSE;

    var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
    if (row) row.classList.add('is-today');

    if (isOpen) {
      var left = CLOSE - now.mins;
      elStatus.classList.add('is-open');
      elTxt.textContent = left <= 60
        ? 'مفتوح الآن · يُغلق بعد ' + toArabicDigits(left) + ' دقيقة'
        : 'مفتوح الآن · حتى ٩:٠٠ مساءً';
    } else {
      elStatus.classList.add('is-shut');
      if (isFriday) {
        elTxt.textContent = 'مغلق اليوم (الجمعة) · نفتح السبت ١٠:٠٠ صباحًا';
      } else if (now.mins < OPEN) {
        elTxt.textContent = 'مغلق الآن · نفتح اليوم ١٠:٠٠ صباحًا';
      } else {
        elTxt.textContent = now.day === 4
          ? 'مغلق الآن · نفتح السبت ١٠:٠٠ صباحًا'
          : 'مغلق الآن · نفتح غدًا ١٠:٠٠ صباحًا';
      }
    }
    elStatus.hidden = false;
  }
})();
