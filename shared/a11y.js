/* Look Toward Heaven — accessibility rules shared by every page
   https://github.com/astroganti/lookTowardHeaven · CC BY-NC 4.0

   Load right after shared/compact.js and BEFORE the page's own <script>
   (pages may call LTHKeys, LTHLive, LTHPause). Markup a page can use:
     data-a-he / data-a-en   name of a picture, an icon button or a frame, read out by screen readers
     data-a-val="id"         element that shows a slider's value in words (found by itself in most cases)
     data-a-off              a switch that is ON unless it has the class "off"
     data-a-plain            a button that does something, standing in a row of on/off buttons
     data-a-desc-he / -en    one or two sentences that say what a picture shows (heard after its name, never seen)
     data-a-text-he / -en    a line of text that the shared script writes (class a-note: only for screen readers)
     data-a-still            the page's own pause button: pressed once for people who asked for less motion
     data-a-key              a clickable element that is not a button (table row): Enter / Space click it
   See docs/ACCESSIBILITY.md. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  function lang() { return root.lang === 'en' ? 'en' : 'he'; }
  function all(sel, from) { return [].slice.call((from || doc).querySelectorAll(sel)); }

  /* ── look: a clear frame on the focused control, links that are not marked by colour alone,
        and no sliding effects for people who asked their device for less motion ── */
  var st = doc.createElement('style');
  st.textContent =
    ':focus-visible{outline:3px solid var(--accent,#4da3ff)!important;outline-offset:2px}' +
    'footer a,.footer a,p a{text-decoration:underline!important;text-underline-offset:.15em}' +
    '.a-pause{position:absolute!important;z-index:3;width:44px!important;height:44px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;' +
    'border:0!important;background:none!important;box-shadow:none!important;transform:none!important;cursor:pointer;display:flex;align-items:center;justify-content:center;touch-action:manipulation}' +
    '.a-pause[hidden]{display:none}.a-pause span{width:30px;height:30px;border-radius:50%;background:rgba(10,16,28,.85);color:#fff;border:1px solid rgba(255,255,255,.55);' +
    'display:flex;align-items:center;justify-content:center}.a-pause:hover span{background:rgba(10,16,28,.95)}' +
    '.a-note{position:fixed;z-index:9999;top:0;inset-inline:0;margin:0;padding:10px 16px;background:#101828;color:#fff;font-size:1.1rem}.a-note a{color:#9fd4ff}' +
    '.a-note:not(:focus-within){width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);inset-inline-end:auto}' +
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;' +
    'animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}';
  doc.head.appendChild(st);

  /* ── names in the page's language ── */
  function name(e) {
    var t = e.getAttribute('data-a-' + lang());
    if (!t) return;
    if (e.tagName === 'IFRAME') { e.title = t; return; }
    if (e.tagName === 'CANVAS') {
      if (!e.hasAttribute('role')) e.setAttribute('role', 'img');
      var k = e.getAttribute('data-a-keys-' + lang());
      if (k) t += '. ' + k;
    }
    e.setAttribute('aria-label', t);
    describe(e);
  }

  /* ── what a picture shows: a fixed text from the markup, and after it what it shows NOW:
        LTHLive('canvasId', function (lang) { return 'First quarter, 50% lit'; })
        The text is refreshed twice a second, and read aloud by itself only after the person changed something. ── */
  var LIVE = {}, lastSaid = {};
  function describe(e) {
    var t = e.getAttribute('data-a-desc-' + lang()), fn = LIVE[e.id];
    if (!t && !fn) return;
    var d = doc.getElementById('a-d-' + e.id), now = '';
    if (!d) {
      d = doc.createElement('p'); d.id = 'a-d-' + e.id; d.hidden = true; doc.body.appendChild(d);
      e.setAttribute('aria-describedby', (d.id + ' ' + (e.getAttribute('aria-describedby') || '')).trim());
    }
    if (fn) { try { now = String(fn(lang())); } catch (x) { now = ''; } e._aNow = now; }
    t = ((t || '') + ' ' + now).trim();
    if (d.textContent !== t) d.textContent = t;
  }
  function seen(e) { return e && e.offsetWidth > 0; }
  window.LTHLive = function (id, fn) { LIVE[id] = fn; };
  function refreshLive() { Object.keys(LIVE).forEach(function (id) { var e = doc.getElementById(id); if (e) describe(e); }); }
  var sayT, mute = false;
  function tellLive(e) {
    if (mute || !Object.keys(LIVE).length || (e.target.closest && e.target.closest('#langBtn,#themeBtn,#modeBtn,#darkModeBtn,.lthc-bar,a'))) return;
    clearTimeout(sayT);
    sayT = setTimeout(function () {
      refreshLive();
      var t = Object.keys(LIVE).map(function (id) { var c = doc.getElementById(id); if (!seen(c) || !c._aNow || lastSaid[id] === c._aNow) return ''; lastSaid[id] = c._aNow; return c._aNow; })
        .filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(' ');
      if (t) window.LTHSay(t);
    }, 900);
  }

  /* ── less motion ── */
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var stopped = calm, pauses = [];
  /* Movement that has no play button of its own (waves, twinkling, a pulse): the page's loop asks LTHStopped()
     before it moves the time on, and LTHPause('canvasId') puts a small pause button on the picture. */
  window.LTHStopped = function () { return stopped; };
  /* a clock in milliseconds that stands still with them, for loops that draw from the time of day */
  var clk = 4000, clkAt = null;
  window.LTHClock = function () { var n = performance.now(); if (clkAt !== null && !stopped) clk += n - clkAt; clkAt = n; return clk; };
  window.LTHPause = function (id, low) { if (live) { var p = pauseBtn([id, low]); if (p) pauses.push(p); } else pauses.push([id, low]); };   // low: bottom corner
  function pauseBtn(a) {
    var c = doc.getElementById(a[0]), low = a[1], box = c && c.parentElement; if (!box) return;
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'a-pause'; b.setAttribute('data-a-plain', '');
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    c.insertAdjacentElement('afterend', b);
    function face() {
      b.innerHTML = '<span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">' +
        (stopped ? '<path d="M3 1v12l10-6z"/>' : '<path d="M2 1h4v12H2zM8 1h4v12H8z"/>') + '</svg></span>';
      b.setAttribute('data-a-he', stopped ? 'הפעלת התנועה בתמונה' : 'עצירת התנועה בתמונה');
      b.setAttribute('data-a-en', stopped ? 'Start the movement in the picture' : 'Stop the movement in the picture');
      name(b);
    }
    function place() { b.hidden = !c.offsetWidth; if (!b.hidden) { b.style.left = c.offsetLeft + 'px'; b.style.top = c.offsetTop + (low ? c.offsetHeight - 44 : 0) + 'px'; } }
    b.onclick = function () { stopped = !stopped; pauses.forEach(function (p) { p.face(); }); };
    face(); place();
    if (window.ResizeObserver) { var o = new ResizeObserver(place); o.observe(c); o.observe(box); } else window.addEventListener('resize', place);
    return { face: face };
  }
  function startStill() {
    if (calm) setTimeout(function () { mute = true; all('[data-a-still]').forEach(function (b) { b.click(); }); mute = false; }, 0);
  }
  /* a label that the phone layout hides still names its control */
  function hiddenLabels() {
    all('input[id],select[id]').forEach(function (e) {
      if (!e.labels || !e.labels.length || e.hasAttribute('aria-label') || e.hasAttribute('aria-labelledby')) return;
      var l = e.labels[0]; if ([].some.call(e.labels, function (x) { return /\S/.test(x.innerText) && x.offsetParent; }) || !e.offsetParent) return;
      if (l.offsetParent) l = l.querySelector('[id]') || l;
      if (!l.id) l.id = 'a-l-' + e.id; e.setAttribute('aria-labelledby', l.id);
    });
  }
  function names() { all('[data-a-he]').forEach(name); all('[data-a-text-he]').forEach(function (e) { e.textContent = e.getAttribute('data-a-text-' + lang()); }); }

  /* ── on/off buttons: the pages mark them with a class, screen readers need aria-pressed ── */
  var ON = /(^|\s)(on|active|sel|selected|lthc-on)(?=\s|$)/, OFF = /(^|\s)off(?=\s|$)/;
  function base(e) { return e.className.replace(/\b(on|off|active|sel|selected|na|lthc-on|(he|en)-btn)\b/g, '').trim(); }
  function plain(e) { return e.hasAttribute('data-a-plain') || /^(play|pause|reset|restart|today|now|prev|next|step|rec|reel|fs|lang|theme|zoom)/i.test(e.id); }
  function set(e, v) { v = String(v); e._aSet = 1; if (e.getAttribute('aria-pressed') !== v) e.setAttribute('aria-pressed', v); }
  function own(e) { return e.hasAttribute('aria-pressed') && !e._aSet; }      // the page looks after it itself
  function pressed(b) {
    if (typeof b.className !== 'string' || !b.parentNode || b.hasAttribute('aria-expanded') || plain(b) || own(b)) return;
    if (b.hasAttribute('data-a-off')) { set(b, !OFF.test(b.className)); return; }
    var bs = base(b), g = [].filter.call(b.parentNode.children, function (x) {
      return x.tagName === b.tagName && typeof x.className === 'string' && base(x) === bs && !plain(x) && !own(x) && !x.hasAttribute('data-a-off'); });
    var off = g.some(function (x) { return x._aOff || OFF.test(x.className); });
    if (!off && !g.some(function (x) { return ON.test(x.className) || x.hasAttribute('aria-pressed'); })) return;
    g.forEach(function (x) { if (off) x._aOff = 1; set(x, off ? !OFF.test(x.className) : ON.test(x.className)); });
  }
  var BTN = 'button,[role=button]';
  function isBtn(e) { return e.tagName === 'BUTTON' || e.getAttribute('role') === 'button'; }

  /* LTHValue('sliderId', function () { return '21:35'; }) when no element on the page shows the value */
  var SAY = {};
  window.LTHValue = function (id, fn) { SAY[id] = fn; };

  /* ── sliders: say "15 March", not "74" ── */
  var VAL = '.val,.ro,.value-display,.slider-value,.sval,output,b[id],span[id]';
  function valueText(r) {
    var o = r.getAttribute('data-a-val'), l, t;
    if (SAY[r.id]) { try { return String(SAY[r.id]()); } catch (e) { return ''; } }
    if (o && (o = doc.getElementById(o))) return o.textContent;
    l = (r.labels && r.labels[0]) || doc.getElementById(r.getAttribute('aria-labelledby') || '-');
    if (l) {
      t = l.textContent; var i = t.indexOf(':');
      if (i > 0 && t.slice(i + 1).trim()) return t.slice(i + 1);
      var inner = all('b,.val,output,span[id]', l).pop(); if (inner && /\S/.test(inner.textContent) && inner.textContent !== t && inner.textContent !== l.firstChild.textContent) return inner.textContent;
    }
    for (var n = r.parentElement, d = 0; n && d < 2; n = n.parentElement, d++) {
      if (d && n.querySelectorAll('input[type=range]').length > 1) break;
      var c = all(VAL, n).filter(function (e) { return e !== l && !e.contains(r) && !(l && (l.contains(e) && e.tagName === 'LABEL')) && !e.closest('button') && !/:\s*$/.test(e.textContent) && /\S/.test(e.textContent) && e.textContent.length < 70; });
      if (c.length) return c[0].textContent;
    }
    return '';
  }
  function speak(r) {
    var t = valueText(r).replace(/[\u200e\u200f\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();
    if (!t && +r.max - r.min >= 100 && !/lat/i.test(r.id)) t = Math.round((r.value - r.min) / (r.max - r.min) * 100) + '%';   // an inner scale means nothing: say how far along
    if (t) r.setAttribute('aria-valuetext', t); else r.removeAttribute('aria-valuetext');
  }
  function onSlider(e) { var r = e.target; if (r.type === 'range') { speak(r); setTimeout(function () { speak(r); }, 0); } }
  doc.addEventListener('input', onSlider);
  doc.addEventListener('focusin', onSlider);

  /* ── keyboard for clickable things that are not buttons ── */
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (t.tagName !== 'BUTTON' && t.matches && t.matches('[role=button],[data-a-key]')) { e.preventDefault(); t.click(); }
  });
  /* many pages rebuild a row of buttons when one is pressed; the keyboard must not lose its place */
  var FOC = 'button,[tabindex="0"]';
  doc.addEventListener('click', function (e) {
    var b = e.detail === 0 && e.target.closest && e.target.closest(FOC), h = b && b.parentElement;
    while (h && !h.id) h = h.parentElement;
    if (!h) return;
    var i = all(FOC, h).indexOf(b);
    setTimeout(function () {
      if (b.isConnected || !h.isConnected || (doc.activeElement && doc.activeElement !== doc.body)) return;
      var n = all(FOC, h)[i]; if (n) n.focus({ preventScroll: true });
    }, 0);
  }, true);

  /* A picture that the mouse can drag: LTHKeys(canvas, function (dx, dy, key) {…}, {he:…, en:…}).
     dx/dy are -1, 0 or 1 (right and up are positive), ×5 with Shift. The hint is added to the name. */
  window.LTHKeys = function (cv, move, hint) {
    var D = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    cv.tabIndex = 0;
    cv.setAttribute('role', 'application');
    if (hint) { cv.setAttribute('data-a-keys-he', hint.he); cv.setAttribute('data-a-keys-en', hint.en); }
    name(cv);
    cv.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var d = D[e.key] || [0, 0], k = e.shiftKey ? 5 : 1;
      if (move(d[0] * k, d[1] * k, e.key) !== false && (d[0] || d[1])) e.preventDefault();
    });
  };

  /* LTHSay('…') reads a short message aloud: a result that the page shows only by a colour */
  var live;
  window.LTHSay = function (t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 60); };

  /* ── page outline: main area, named regions, headings without skipped levels ── */
  function landmarks() {
    var shell = doc.querySelector('.lthc-shell'), mains = all('main,[role=main]').filter(function (m) { return m.offsetWidth; });
    if (shell) { if (!mains.length) shell.setAttribute('role', 'main'); return; }
    if (mains.length) return;
    var top = [].filter.call(doc.body.children, function (e) {
      return !/^(SCRIPT|STYLE|HEADER|FOOTER|NAV|LINK|BUTTON|H1)$/.test(e.tagName) && !/footer|reel|lthc/i.test(e.id + ' ' + e.className) && e.offsetHeight > 0; });
    if (!top.length) return;
    var big = top.reduce(function (a, b) { return b.querySelectorAll('canvas,svg,input,button').length > a.querySelectorAll('canvas,svg,input,button').length ? b : a; });
    big.setAttribute('role', 'main');
    all('header,footer', big).forEach(function (e) { if (!e.hasAttribute('role')) e.setAttribute('role', 'none'); });
    top.forEach(function (e) {
      if (e === big || e.hasAttribute('role')) return;
      var h = e.querySelector('h1,h2,h3');
      if (h) { if (!h.id) h.id = 'a-h' + top.indexOf(e); e.setAttribute('role', 'region'); e.setAttribute('aria-labelledby', h.id); }
    });
  }
  function headings() {
    var stack = [];
    all('h1,h2,h3,h4,h5,h6').forEach(function (h) {
      if (!h.offsetParent) return;
      var L = +h.tagName[1];
      while (stack.length && stack[stack.length - 1][0] >= L) stack.pop();
      var eff = stack.length ? stack[stack.length - 1][1] + 1 : Math.min(L, 2);
      stack.push([L, eff]);
      if (eff !== L) h.setAttribute('aria-level', eff); else h.removeAttribute('aria-level');
    });
  }

  /* the phone layout has text boxes and strips that scroll: the keyboard must be able to reach them */
  function strips() {
    if (!root.classList.contains('compact')) return;
    all('[data-c]').forEach(function (e) {
      if (/^(CANVAS|BUTTON|INPUT|SELECT)$/.test(e.tagName) || (e.hasAttribute('tabindex') && !e._aScroll) || !e.offsetWidth) return;
      var o = getComputedStyle(e), y = /auto|scroll/.test(o.overflowY) && e.scrollHeight > e.clientHeight + 1,
        x = /auto|scroll/.test(o.overflowX) && e.scrollWidth > e.clientWidth + 1;
      if ((x || y) && !e.querySelector('button,a,input,select,[role=button]')) { e.tabIndex = 0; e._aScroll = 1; }
      else if (e._aScroll) { e.removeAttribute('tabindex'); e._aScroll = 0; }
    });
  }

  function start() {
    live = doc.createElement('div'); live.setAttribute('role', 'status');
    live.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);bottom:0';
    doc.body.appendChild(live);
    setTimeout(function () { hiddenLabels(); strips(); }, 700); window.addEventListener('resize', function () { setTimeout(function () { hiddenLabels(); strips(); }, 300); });
    pauses = pauses.map(pauseBtn).filter(Boolean); if (doc.readyState === 'complete') startStill(); else window.addEventListener('load', startStill);
    setInterval(refreshLive, 500); doc.addEventListener('change', tellLive); doc.addEventListener('click', tellLive); doc.addEventListener('keyup', function (e) { if (/^Arrow|^\d$/.test(e.key)) tellLive(e); });
    names(); all(BTN).forEach(pressed); landmarks(); headings(); all('input[type=range]').forEach(speak);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'attributes') { if (isBtn(m.target)) pressed(m.target); return; }
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (isBtn(n)) pressed(n); else if (n.firstElementChild) all(BTN, n).forEach(pressed);
          if (n.hasAttribute('data-a-he')) name(n);
        });
      });
    }).observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function () { names(); setTimeout(function () { all('input[type=range]').forEach(speak); headings(); }, 50); })
      .observe(root, { attributes: true, attributeFilter: ['lang'] });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})();
