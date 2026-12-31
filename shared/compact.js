/* ═══════════════════════════════════════════════════════════════════════════
   Look Toward Heaven — compact (smartphone) mode
   https://github.com/astroganti/lookTowardHeaven · CC BY-NC 4.0

   One screen, no scrolling: title bar · [tabs] · stage · readout · dock.
   Held sideways, the stage takes the left of the screen at full height and
   everything else becomes a column beside it; pages whose picture is wide
   (<body data-c-landscape>) get a ⛶ button that goes fullscreen + landscape.
   Everything else on the page stays reachable behind ℹ️ (explanations) and
   ⋯ (secondary controls, language, theme, back to the full layout).

   A page opts in with markup only (see docs/COMPACT_MODE.md):
     data-c="stage|readout|dock|more|sys"   where a block goes
     data-c="keep"                          a top-level overlay that must stay in <body>
     data-c-tab="id" data-label-he data-label-en   a section that becomes a tab
   and loads this file with a plain blocking <script src> placed after the
   page markup and BEFORE the page's own <script>, so the shell already exists
   when the page measures its canvases.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* 'auto' — compact whenever the viewport is phone-narrow; the full ("advanced")
              layout is one tap away in the ⋯ sheet and the choice is remembered
     'off'  — compact only when asked for (📱 button / ?compact=1)            */
  var DEFAULT = 'auto';
  var NARROW = 720;              // same width as the repo's mobile breakpoint
  var KEY = 'lth-compact';

  var doc = document, root = doc.documentElement;

  function stored(v) {
    try {
      if (v === undefined) return localStorage.getItem(KEY);
      localStorage.setItem(KEY, v);
    } catch (e) { /* private window / blocked storage — fall through to DEFAULT */ }
    return null;
  }

  var q = /[?&]compact=([01])/.exec(location.search);
  if (q) stored(q[1] === '1' ? 'on' : 'off');
  var pref = q ? (q[1] === '1' ? 'on' : 'off') : (stored() || DEFAULT);
  /* a phone held sideways is wider than NARROW but very short; no desktop window is */
  var sideways = window.innerHeight <= 500 && window.innerWidth <= 1000;
  var narrow = window.innerWidth <= NARROW || sideways;
  var tagged = !!doc.querySelector('[data-c="stage"]');
  var active = tagged && (pref === 'on' || (pref === 'auto' && narrow));

  var STR = {
    he: { info: 'הסבר ומידע נוסף', more: 'פקדים נוספים', full: '🖥 תצוגה מתקדמת',
          compact: '📱 תצוגה פשוטה', close: 'סגירה', infoBtn: 'הסבר', moreBtn: 'עוד',
          wide: 'מסך מלא לרוחב' },
    en: { info: 'Explanation & more', more: 'More controls', full: '🖥 Advanced view',
          compact: '📱 Simple view', close: 'Close', infoBtn: 'Explanation', moreBtn: 'More',
          wide: 'Fullscreen, landscape' }
  };
  function lang() { return root.lang === 'en' ? 'en' : 'he'; }

  function setMode(v) {
    stored(v);
    var u = location.href.replace(/([?&])compact=[01]&?/, '$1').replace(/[?&]$/, '');
    if (u === location.href) location.reload(); else location.replace(u);
  }

  function el(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ── full layout: only offer the way in ───────────────────────────────── */
  if (!active) {
    if (tagged && narrow) {
      var fab = el('button', 'lthc-fab');
      fab.type = 'button';
      fab.onclick = function () { setMode('on'); };
      var fabText = function () { fab.textContent = STR[lang()].compact; };
      fabText();
      new MutationObserver(fabText).observe(root, { attributes: true, attributeFilter: ['lang'] });
      doc.body.appendChild(fab);
    }
    return;
  }

  /* ── build the shell ──────────────────────────────────────────────────── */
  root.classList.add('compact');
  var body = doc.body;

  var shell = el('div', 'lthc-shell');
  var bar = el('div', 'lthc-bar');
  var title = el('div', 'lthc-title');
  var infoBtn = el('button', 'lthc-ib', 'ℹ️');
  var moreBtn = el('button', 'lthc-ib', '⋯');
  infoBtn.type = moreBtn.type = 'button';
  var wideBtn = null;
  bar.appendChild(title);
  if (doc.body.hasAttribute('data-c-landscape')) {
    wideBtn = el('button', 'lthc-ib lthc-wide', '⛶');
    wideBtn.type = 'button';
    bar.appendChild(wideBtn);
  }
  bar.appendChild(infoBtn); bar.appendChild(moreBtn);
  var tabStrip = el('div', 'lthc-tabs');
  var stage = el('div', 'lthc-stage');
  var readout = el('div', 'lthc-readout');
  var dock = el('div', 'lthc-dock');
  /* .lthc-side is display:contents upright (its rows interleave with the stage by
     `order`) and a real column beside the stage when the phone is sideways */
  var side = el('div', 'lthc-side');
  [bar, tabStrip, readout, dock].forEach(function (n) { side.appendChild(n); });
  shell.appendChild(stage); shell.appendChild(side);

  function sheet(cls) {
    var s = el('div', 'lthc-sheet ' + cls);
    var head = el('div', 'lthc-sheet-head');
    var cap = el('span', 'lthc-sheet-cap');
    var x = el('button', 'lthc-ib', '✕');
    x.type = 'button';
    x.onclick = function () { closeSheets(); };
    head.appendChild(cap); head.appendChild(x);
    var bd = el('div', 'lthc-sheet-body');
    s.appendChild(head); s.appendChild(bd);
    s.setAttribute('role', 'dialog');
    return { root: s, cap: cap, body: bd, x: x };
  }
  var info = sheet('lthc-info'), more = sheet('lthc-more');
  var sys = el('div', 'lthc-sys');
  var fullBtn = el('button', 'lthc-full');
  fullBtn.type = 'button';
  fullBtn.onclick = function () { setMode('off'); };

  /* collect before anything moves */
  var tabs = [].slice.call(doc.querySelectorAll('[data-c-tab]'));
  var parts = [].slice.call(doc.querySelectorAll('[data-c]'));
  var h1 = doc.querySelector('h1');
  var langBtn = doc.getElementById('langBtn');
  var themeBtn = doc.getElementById('themeBtn') || doc.getElementById('modeBtn');

  /* the whole original page becomes the body of the ℹ️ sheet — ancestor-based
     page CSS keeps matching for everything that is not pulled out below */
  [].slice.call(body.childNodes).forEach(function (n) {
    if (n.nodeType === 1 && (n.tagName === 'SCRIPT' || n.getAttribute('data-c') === 'keep')) return;
    info.body.appendChild(n);
  });

  var SLOT = { stage: stage, readout: readout, dock: dock, more: more.body, sys: sys };
  parts.forEach(function (p) {
    var slot = SLOT[p.getAttribute('data-c')];
    if (!slot) return;
    var t = p.closest('[data-c-tab]');          // before any wrapping: the canvas may itself be the tab
    if (slot === stage && p.tagName === 'CANVAS') {
      /* a bare canvas gets a holder: fit() sizes a canvas through its parent */
      var w = el('div', 'lthc-cw');
      p.parentNode.insertBefore(w, p);
      w.appendChild(p);
      w.setAttribute('data-c', 'stage');
      p.removeAttribute('data-c');
      p = w;
    }
    if (t) p.setAttribute('data-lthc-tab', t.getAttribute('data-c-tab'));
    slot.appendChild(p);
  });
  if (h1) title.appendChild(h1);
  if (langBtn) sys.appendChild(langBtn);
  if (themeBtn) sys.appendChild(themeBtn);
  sys.appendChild(fullBtn);
  more.root.appendChild(sys);

  body.insertBefore(more.root, body.firstChild);
  body.insertBefore(info.root, body.firstChild);
  body.insertBefore(shell, body.firstChild);

  /* ── tabs ─────────────────────────────────────────────────────────────── */
  var current = tabs.length ? tabs[0].getAttribute('data-c-tab') : null;
  var tabBtns = tabs.map(function (t) {
    var b = el('button', 'lthc-tab');
    b.type = 'button';
    b.onclick = function () { showTab(t.getAttribute('data-c-tab')); };
    tabStrip.appendChild(b);
    if (t.tagName === 'DETAILS') t.open = true;
    return b;
  });
  if (!tabs.length) tabStrip.hidden = true;

  function showTab(id) {
    current = id;
    tabs.forEach(function (t, i) {
      var on = t.getAttribute('data-c-tab') === id;
      t.classList.toggle('lthc-off', !on);
      tabBtns[i].classList.toggle('lthc-on', on);
      if (on && t.tagName === 'DETAILS') t.open = true;
    });
    [].forEach.call(shell.querySelectorAll('[data-lthc-tab]'), offIfOtherTab);
    [].forEach.call(more.body.querySelectorAll('[data-lthc-tab]'), offIfOtherTab);
    markEmpty();
    /* a page with its own mode switch keeps it in step by listening for this */
    doc.dispatchEvent(new CustomEvent('lthc:tab', { detail: id }));
    queueFit();
  }
  function offIfOtherTab(n) {
    n.classList.toggle('lthc-off', n.getAttribute('data-lthc-tab') !== current);
  }
  function markEmpty() {
    [readout, dock, more.body].forEach(function (slot) {
      var any = [].some.call(slot.children, function (c) { return !c.classList.contains('lthc-off'); });
      slot.classList.toggle('lthc-empty', !any);
    });
  }

  /* ── sheets ───────────────────────────────────────────────────────────── */
  function closeSheets() {
    var was = info.root.classList.contains('lthc-open') ? infoBtn : more.root.classList.contains('lthc-open') ? moreBtn : null;
    info.root.classList.remove('lthc-open');
    more.root.classList.remove('lthc-open');
    infoBtn.setAttribute('aria-expanded', 'false'); moreBtn.setAttribute('aria-expanded', 'false');
    if (was && doc.activeElement && doc.activeElement.closest('.lthc-sheet')) was.focus();   // the keyboard returns to where it was
    queueFit();
  }
  function toggleSheet(s) {
    var open = !s.root.classList.contains('lthc-open');
    closeSheets();
    if (open) {
      s.root.classList.add('lthc-open');
      s.root.scrollTop = 0;
      (s === info ? infoBtn : moreBtn).setAttribute('aria-expanded', 'true');
      s.x.focus({ preventScroll: true });
      fire();                       // canvases inside a sheet were display:none until now
    }
  }
  infoBtn.onclick = function () { toggleSheet(info); };
  moreBtn.onclick = function () { toggleSheet(more); };
  infoBtn.setAttribute('aria-expanded', 'false'); moreBtn.setAttribute('aria-expanded', 'false');
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && doc.querySelector('.lthc-sheet.lthc-open')) { closeSheets(); e.stopPropagation(); }
  }, true);

  /* ── shell strings follow the page language ───────────────────────────── */
  function texts() {
    var s = STR[lang()];
    info.cap.textContent = s.info;
    more.cap.textContent = s.more;
    info.root.setAttribute('aria-label', s.info); more.root.setAttribute('aria-label', s.more);
    fullBtn.textContent = s.full;
    infoBtn.setAttribute('aria-label', s.infoBtn);
    if (wideBtn) wideBtn.setAttribute('aria-label', s.wide);
    moreBtn.setAttribute('aria-label', s.moreBtn);
    info.x.setAttribute('aria-label', s.close);
    more.x.setAttribute('aria-label', s.close);
    tabs.forEach(function (t, i) {
      tabBtns[i].textContent = t.getAttribute('data-label-' + lang()) ||
                               t.getAttribute('data-label-he') || t.getAttribute('data-c-tab');
    });
    queueFit();                     // a language switch re-wraps the dock → stage height changes
  }
  new MutationObserver(texts).observe(root, { attributes: true, attributeFilter: ['lang'] });

  /* ── stage sizing ─────────────────────────────────────────────────────────
     The repo's fitCanvasDPR is width-driven. Here the canvases must also fit
     the stage HEIGHT, so cap the width of each canvas's parent and let the
     page's own resize listener re-fit and redraw. Never touches the canvas's
     inline width/height. */
  var busy = false, queued = false;
  function fire() {
    var was = busy; busy = true;
    window.dispatchEvent(new Event('resize'));
    busy = was;
  }
  function shown(n) { return n.offsetParent !== null; }
  function stageCanvases() { return [].filter.call(stage.querySelectorAll('canvas'), shown); }
  /* the canvases fit() may scale: a strip chart whose CSS pins its height
     (data-c-strip) keeps that height at any width, so narrowing it gains nothing */
  function scalable() { return stageCanvases().filter(function (c) { return !c.hasAttribute('data-c-strip'); }); }
  /* height the stage's content needs, and how much of it is canvas. Projecting the
     canvases on the vertical axis makes this work for any arrangement: stacked
     canvases add up, canvases side by side count once. */
  function measure(cvs) {
    var kids = [].filter.call(stage.children, shown), top = Infinity, bottom = -Infinity;
    kids.forEach(function (k) { var r = k.getBoundingClientRect(); top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom); });
    var spans = cvs.map(function (c) { var r = c.getBoundingClientRect(); return [r.top, r.bottom]; })
                   .sort(function (p, q) { return p[0] - q[0]; });
    var canv = 0, end = -Infinity;
    spans.forEach(function (sp) {
      if (sp[0] >= end) { canv += sp[1] - sp[0]; end = sp[1]; }
      else if (sp[1] > end) { canv += sp[1] - end; end = sp[1]; }
    });
    return { need: kids.length ? bottom - top : 0, canv: canv };
  }
  function fit() {
    queued = false;
    if (busy) return;
    busy = true;
    var cvs = scalable();
    cvs.forEach(function (c) { c.parentElement.style.maxWidth = ''; });
    fire();
    var cs = getComputedStyle(stage);
    var room = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    for (var pass = 0; pass < 5; pass++) {
      cvs = scalable();
      var m = measure(cvs), avail = room - (m.need - m.canv);
      if (!cvs.length || m.need <= room + 0.5 || avail < 60) break;
      var f = avail / m.canv;
      cvs.forEach(function (c) {
        /* extra = the holder's own padding and border; NOT the slack beside a canvas
           that is narrower than its holder because of its design-width cap */
        var p = c.parentElement, w = c.getBoundingClientRect().width, ps = getComputedStyle(p);
        var extra = parseFloat(ps.paddingLeft) + parseFloat(ps.paddingRight) +
                    parseFloat(ps.borderLeftWidth) + parseFloat(ps.borderRightWidth);
        p.style.maxWidth = Math.floor(w * f + extra) + 'px';
        p.style.marginInline = 'auto';
      });
      fire();
    }
    busy = false;
  }
  function queueFit() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(fit);
  }
  window.addEventListener('resize', function () { if (!busy) queueFit(); });
  if (window.ResizeObserver) new ResizeObserver(queueFit).observe(stage);
  window.addEventListener('load', queueFit);
  doc.addEventListener('DOMContentLoaded', queueFit);

  /* ── ⛶ fullscreen + landscape, for pages whose picture is wide ───────────
     Fullscreen removes the browser bars (a third of a sideways phone screen);
     the orientation lock only works once fullscreen. Where either is refused
     (iPhone), turning the phone by hand still gets the sideways layout. */
  if (wideBtn) {
    wideBtn.onclick = function () {
      if (doc.fullscreenElement) {
        try { screen.orientation.unlock(); } catch (e) {}
        doc.exitFullscreen();
        return;
      }
      var go = root.requestFullscreen ? root.requestFullscreen() : null;
      if (go && go.then) go.then(function () {
        try { var l = screen.orientation.lock('landscape'); if (l && l.catch) l.catch(function () {}); } catch (e) {}
      }).catch(function () {});
    };
    doc.addEventListener('fullscreenchange', function () {
      wideBtn.classList.toggle('lthc-on', !!doc.fullscreenElement);
      queueFit();
    });
  }

  texts();
  if (tabs.length) showTab(current); else markEmpty();

  window.LTHCompact = { fit: queueFit, showTab: showTab };
})();
