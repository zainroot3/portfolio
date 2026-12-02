(function () {
  var root = document.documentElement;
  root.classList.add('loading');

  var dismissed = false;
  var readyToEnter = false;

  window.__dismissIntro = function () {
    if (dismissed) return;
    dismissed = true;
    root.classList.remove('loading');
    var loader = document.getElementById('loader');
    if (loader) {
      loader.style.transition = 'opacity 0.65s cubic-bezier(.4,0,.2,1), transform 0.65s cubic-bezier(.4,0,.2,1)';
      loader.style.opacity = '0';
      loader.style.transform = 'translateY(-14px)';
      loader.style.pointerEvents = 'none';
      setTimeout(function () { loader.style.display = 'none'; }, 680);
    }
    window.dispatchEvent(new Event('intro:done'));
  };

  // Scroll ya click par intro dismiss (bar complete hone ke baad ya kisi bhi waqt click par)
  window.addEventListener('wheel', function () {
    if (readyToEnter) window.__dismissIntro();
  }, { passive: true });
  window.addEventListener('touchmove', function () {
    if (readyToEnter) window.__dismissIntro();
  }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'ArrowDown') window.__dismissIntro();
  });

  function startIntro() {
    var loader = document.getElementById('loader');
    var typedEl = document.getElementById('l-typed');
    var barEl = document.getElementById('lbar');
    var enterBtn = document.getElementById('l-enter');
    if (!loader) {
      root.classList.remove('loading');
      return;
    }

    loader.addEventListener('click', window.__dismissIntro);

    // Typewriter (portfolio_2.html jaisi smooth speed)
    var roles = ['Penetration Tester', 'Bug Bounty Hunter', 'Security Researcher', 'Developer', 'Tool Builder'];
    var ri = 0, ci = 0, del = false;
    function typeLoop() {
      if (dismissed || !typedEl) return;
      var cur = roles[ri];
      if (!del) {
        typedEl.textContent = cur.slice(0, ++ci);
        if (ci === cur.length) { del = true; setTimeout(typeLoop, 1300); return; }
      } else {
        typedEl.textContent = cur.slice(0, --ci);
        if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
      }
      setTimeout(typeLoop, del ? 38 : 62);
    }
    setTimeout(typeLoop, 300);

    // Stepped loader bar (portfolio_2.html jaisi: 30% -> 65% -> 90% -> 100%)
    var pct = 0, si = 0;
    var steps = [
      { t: 30, s: 14 },
      { t: 65, s: 12 },
      { t: 90, s: 18 },
      { t: 100, s: 10 }
    ];
    function tick() {
      if (dismissed) return;
      if (si >= steps.length) {
        readyToEnter = true;
        if (enterBtn) enterBtn.hidden = false;
        // Arrow dikhne ke 1.1s baad khud enter ho jaye agar user scroll na kare
        setTimeout(window.__dismissIntro, 1100);
        return;
      }
      var st = steps[si];
      if (pct < st.t) {
        pct = Math.min(st.t, pct + 1.1);
        if (barEl) barEl.style.transform = 'scaleX(' + (pct / 100) + ')';
        setTimeout(tick, st.s);
      } else {
        si++;
        setTimeout(tick, 90);
      }
    }
    setTimeout(tick, 350);

    // Failsafe: max 4.5s
    setTimeout(window.__dismissIntro, 4500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startIntro);
  } else {
    startIntro();
  }
})();