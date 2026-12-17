/* DEVELAX 클론 — 움직임 */
(function () {
  'use strict';

  /* ---------- 히어로 배너 ---------- */
  var mh = document.querySelector('.mh');
  if (mh) {
    var slides = mh.querySelectorAll('.mh-s');
    var pageEl = mh.querySelector('.mh-page');
    var pauseBtn = mh.querySelector('.mh-pause');
    var cur = 0, playing = true, timer = null;
    var DELAY = 5000;

    function show(i) {
      cur = (i + slides.length) % slides.length;
      for (var k = 0; k < slides.length; k++) slides[k].classList.toggle('is-on', k === cur);
      mh.dataset.cur = cur;
      pageEl.textContent = ('0' + (cur + 1)).slice(-2) + ' / 0' + slides.length;
    }
    function start() { stop(); timer = setInterval(function () { show(cur + 1); }, DELAY); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function setPlaying(v) {
      playing = v;
      pauseBtn.textContent = v ? '❙❙' : '▶';
      pauseBtn.setAttribute('aria-label', v ? '자동 넘김 멈춤' : '자동 넘김 재생');
      if (v) start(); else stop();
    }

    mh.querySelector('.mh-prev').addEventListener('click', function () { show(cur - 1); if (playing) start(); });
    mh.querySelector('.mh-next').addEventListener('click', function () { show(cur + 1); if (playing) start(); });
    pauseBtn.addEventListener('click', function () { setPlaying(!playing); });

    var dx = 0, down = false, sx = 0;
    mh.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.mh-ctl')) return;
      down = true; sx = e.clientX; dx = 0;
    });
    mh.addEventListener('pointermove', function (e) { if (down) dx = e.clientX - sx; });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      if (Math.abs(dx) > 50) { show(cur + (dx < 0 ? 1 : -1)); if (playing) start(); }
    });

    show(0);
    start();
  }

  /* ---------- 인사이트 가로 스크롤 ---------- */
  var sc = document.querySelector('.ins-scroll');
  if (sc) {
    var prev = document.querySelector('.ins-prev');
    var next = document.querySelector('.ins-next');
    var STEP = 810; // 카드 250 + 간격 20, 3장

    function sync() {
      var max = sc.scrollWidth - sc.clientWidth - 1;
      prev.disabled = sc.scrollLeft <= 0;
      next.disabled = sc.scrollLeft >= max;
    }
    prev.addEventListener('click', function () { sc.scrollLeft -= STEP; });
    next.addEventListener('click', function () { sc.scrollLeft += STEP; });
    sc.addEventListener('scroll', sync);

    var dragging = false, startX = 0, startL = 0, moved = 0;
    sc.addEventListener('pointerdown', function (e) {
      dragging = true; moved = 0; startX = e.clientX; startL = sc.scrollLeft;
      sc.classList.add('drag');
    });
    sc.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      moved = e.clientX - startX;
      sc.scrollLeft = startL - moved;
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false; sc.classList.remove('drag');
    });
    sc.addEventListener('click', function (e) { if (Math.abs(moved) > 5) e.preventDefault(); }, true);

    sync();
  }

  /* ---------- 숫자 굴리기 (화면에 들어오면 한 번) ---------- */
  var stats = document.querySelector('.stats');
  if (stats) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { stats.classList.add('on'); io.disconnect(); }
        });
      }, { threshold: .4 });
      io.observe(stats);
    } else {
      stats.classList.add('on');
    }
  }
})();
