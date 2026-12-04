/* Scroll stories: real app screenshots, a camera that moves across them,
   and yellow rings and traces drawn as you scroll. No libraries. */
(function () {
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  // canvas image sits exactly on top of the small canvas inside the builder screenshot
  var CV = { x: 622, y: 204.6, k: 0.277 };

  var STORIES = {
    auto: {
      layers: {
        app: { src: 'img/story/bld-app.jpg', w: 1480, h: 815 },
        cv: { src: 'img/story/bld-canvas.jpg', w: 1217, h: 1660, x: CV.x, y: CV.y, k: CV.k,
          paths: {
            s1: 'M631 105V193', s2: 'M631 265V353', s3: 'M631 425V445H1097V593',
            s4: 'M631 445H477V593', s5: 'M477 665V752', s6: 'M477 823V912',
            s7: 'M477 983V1072', s8: 'M477 1143V1232', s9: 'M477 1303V1323H163V1470',
            s10: 'M477 1323V1470', route: 'M631 105V445H477V1323H163V1470'
          } }
      },
      steps: [
        { show: ['app'], in: 'app', r: [0, 0, 1480, 815], rings: [[515, 212, 560, 573]] },
        { show: ['app', 'cv'], in: 'cv', r: [0, 0, 1217, 1660], rings: [[498, 33, 268, 72]] },
        { show: ['cv'], in: 'cv', r: [250, 10, 760, 470], m: [330, 10, 600, 300], rings: [[498, 193, 268, 72]], tr: ['s1'] },
        { show: ['cv'], in: 'cv', r: [250, 10, 760, 470], m: [330, 170, 600, 300], rings: [[498, 353, 268, 72]], tr: ['s2'] },
        { show: ['cv'], in: 'cv', r: [430, 320, 787, 420], m: [600, 400, 617, 300], rings: [[963, 593, 254, 72]], tr: ['s3'] },
        { show: ['cv'], in: 'cv', r: [200, 400, 820, 500], m: [300, 420, 640, 440], rings: [[342, 593, 268, 72], [342, 752, 268, 72]], tr: ['s4', 's5'] },
        { show: ['cv'], in: 'cv', r: [200, 820, 820, 420], m: [300, 860, 640, 380], rings: [[342, 912, 268, 72], [342, 1072, 268, 72]], tr: ['s6', 's7'] },
        { show: ['cv'], in: 'cv', r: [0, 1180, 940, 440], m: [0, 1200, 760, 400], rings: [[342, 1232, 268, 72], [30, 1470, 268, 72], [342, 1470, 268, 72]], tr: ['s8', 's9', 's10'] },
        { show: ['app', 'cv'], in: 'app', r: [515, 200, 560, 480], loop: 'route' }
      ]
    },
    crm: {
      layers: {
        inbox: { src: 'img/story/crm-inbox.jpg', w: 1600, h: 951 },
        pipe: { src: 'img/story/crm-pipeline.jpg', w: 1600, h: 951 },
        rep: { src: 'img/story/crm-reports.jpg', w: 1600, h: 951 }
      },
      steps: [
        { show: ['inbox'], in: 'inbox', r: [0, 0, 1600, 951], rings: [[300, 387, 312, 98], [300, 490, 312, 98]] },
        { show: ['inbox'], in: 'inbox', r: [640, 200, 850, 420], m: [640, 240, 840, 370], rings: [[652, 427, 493, 75], [1197, 262, 270, 330]], tr: ['ilink'] },
        { show: ['pipe'], in: 'pipe', r: [160, 120, 1440, 831], rings: [[300, 287, 1267, 105]] },
        { show: ['pipe'], in: 'pipe', r: [280, 470, 1320, 481], m: [280, 470, 640, 481], rings: [[300, 480, 1267, 178], [300, 733, 283, 218]] },
        { show: ['rep'], in: 'rep', r: [160, 120, 1440, 831], rings: [[300, 308, 1267, 155]] },
        { show: ['rep'], in: 'rep', r: [290, 480, 1310, 471], m: [290, 600, 820, 200], rings: [[300, 630, 783, 67], [300, 703, 783, 62]] }
      ]
    },
    aud: {
      layers: {
        dash: { src: 'img/story/aud-dashboard.jpg', w: 1600, h: 1001 },
        scan: { src: 'img/story/aud-scan.jpg', w: 1600, h: 1001, paths: { bar: 'M270 308H660' } },
        items: { src: 'img/story/aud-items.jpg', w: 1600, h: 1001 },
        page: { src: 'img/story/aud-onpage.jpg', w: 1600, h: 1001 }
      },
      steps: [
        { show: ['dash'], in: 'dash', r: [0, 0, 1600, 1001], rings: [[250, 228, 1337, 125]] },
        { show: ['dash'], in: 'dash', r: [360, 160, 900, 420], m: [560, 180, 500, 220], rings: [[700, 228, 213, 125]] },
        { show: ['scan'], in: 'scan', r: [240, 110, 1360, 520], m: [240, 240, 780, 200], rings: [[250, 262, 1337, 146]], tr: ['bar'] },
        { show: ['scan'], in: 'scan', r: [240, 640, 1360, 260], m: [240, 740, 760, 70], rings: [[270, 757, 1140, 33]] },
        { show: ['items'], in: 'items', r: [250, 230, 1350, 520], m: [380, 320, 600, 140], rings: [[400, 335, 260, 48], [400, 386, 550, 52]] },
        { show: ['items'], in: 'items', r: [250, 470, 1350, 300], m: [380, 480, 600, 120], rings: [[400, 538, 380, 48]] },
        { show: ['page'], in: 'page', r: [0, 0, 1600, 1001], rings: [[230, 470, 603, 197]] },
        { show: ['page'], in: 'page', r: [180, 420, 720, 300], m: [380, 560, 420, 120], rings: [[598, 606, 120, 34]] }
      ]
    }
  };
  // inbox: link from the form card to "How they found you"
  STORIES.crm.layers.inbox.paths = { ilink: 'M1145 452H1171V300H1197' };

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rr(x, y, w, h, r) {
    return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) +
      'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) +
      'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) +
      'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z';
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var test = /^#t(\d)-(\d+)$/.exec(location.hash);
  var all = [];

  document.querySelectorAll('.story[data-story]').forEach(function (root, idx) {
    var cfg = STORIES[root.getAttribute('data-story')];
    if (!cfg) return;
    var frame = root.querySelector('.frame');
    var box = root.querySelector('.layers');
    var lis = root.querySelectorAll('.steps li');
    var count = root.querySelector('.count');
    var bar = root.querySelector('.bar i');
    var n = cfg.steps.length;
    var L = {};

    Object.keys(cfg.layers).forEach(function (id) {
      var c = cfg.layers[id];
      c.x = c.x || 0; c.y = c.y || 0; c.k = c.k || 1;
      var d = box.querySelector('[data-l="' + id + '"]');
      if (!d) {
        d = document.createElement('div'); d.className = 'layer'; d.setAttribute('data-l', id);
        var im = new Image(); im.setAttribute('data-src', c.src); im.alt = ''; im.decoding = 'async';
        d.appendChild(im); box.appendChild(d);
      }
      d.style.width = c.w + 'px'; d.style.height = c.h + 'px';
      var svg = el('svg', { viewBox: '0 0 ' + c.w + ' ' + c.h, 'aria-hidden': 'true' }, d);
      var P = {};
      Object.keys(c.paths || {}).forEach(function (pid) {
        if (pid === 'route') { P[pid] = el('path', { d: c.paths[pid], fill: 'none', stroke: 'none' }, svg); return; }
        var g = el('g', { 'class': 'tr' }, svg);
        el('path', { d: c.paths[pid], pathLength: 1, 'class': 'u' }, g);
        var top = el('path', { d: c.paths[pid], pathLength: 1, 'class': 'o' }, g);
        P[pid] = { g: g, top: top, len: 0, first: 99 };
      });
      L[id] = { c: c, d: d, svg: svg, P: P, dot: el('circle', { r: 6, 'class': 'dot' }, svg) };
    });

    // which step first draws each trace; ring elements per step
    cfg.steps.forEach(function (s, i) {
      var lay = L[s.in];
      (s.tr || []).forEach(function (pid) { var p = lay.P[pid]; if (p && p.first === 99) p.first = i; });
      s.ringEls = (s.rings || []).map(function (r) {
        var g = el('g', { 'class': 'ring' }, lay.svg);
        var d = rr(r[0] - 8, r[1] - 8, r[2] + 16, r[3] + 16, 12);
        el('path', { d: d, pathLength: 1, 'class': 'u' }, g);
        el('path', { d: d, pathLength: 1, 'class': 'o' }, g);
        return g;
      });
    });
    // keep the dot above rings and traces
    Object.keys(L).forEach(function (id) { L[id].svg.appendChild(L[id].dot); });

    var dim = el('svg', { 'class': 'dim', 'aria-hidden': 'true' }, frame);
    var dimPath = el('path', { 'fill-rule': 'evenodd' }, dim);

    all.push({ root: root, cfg: cfg, frame: frame, L: L, lis: lis, count: count, bar: bar, n: n, dimPath: dimPath, dim: dim, idx: idx, last: -1, vis: false });
    root.classList.add('on');
    setTimeout(function () { root.classList.add('ready'); }, 120);
  });

  // load the extra screenshots only when a story gets close
  function loadImgs(S) { S.root.querySelectorAll('img[data-src]').forEach(function (im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }); }
  if ('IntersectionObserver' in window && !test) {
    var pre = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) all.forEach(function (S) { if (S.root === en.target) { loadImgs(S); pre.unobserve(S.root); } }); });
    }, { rootMargin: '1500px 0px' });
    all.forEach(function (S) { pre.observe(S.root); });
  } else all.forEach(loadImgs);

  if (test) {
    document.body.classList.add('t');
    all.forEach(function (S) { if (S.idx === +test[1]) S.root.closest('section').classList.add('t-on'); });
  }

  function cam(S, s, fw, fh) {
    var lay = S.L[s.in].c;
    var mob = fw < 560;
    var r = (mob && s.m) || s.r;
    var pad = s.r[2] >= lay.w * .95 ? .03 : .05;
    var wx = lay.x + lay.k * r[0], wy = lay.y + lay.k * r[1], ww = lay.k * r[2], wh = lay.k * r[3];
    var sc = Math.min(fw / (ww * (1 + 2 * pad)), fh / (wh * (1 + 2 * pad)));
    var cx = wx + ww / 2, cy = wy + wh / 2;
    var bx = lay.x, by = lay.y, bw = lay.w * lay.k, bh = lay.h * lay.k;
    var vw = fw / sc, vh = fh / sc;
    cx = vw < bw ? clamp(cx, bx + vw / 2, bx + bw - vw / 2) : bx + bw / 2;
    cy = vh < bh ? clamp(cy, by + vh / 2, by + bh - vh / 2) : by + bh / 2;
    return { s: sc, x: cx, y: cy };
  }

  function progress(S) {
    if (test && S.idx === +test[1]) return +test[2] / 100;
    var r = S.root.getBoundingClientRect();
    var span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }

  function render(S, now) {
    var cfg = S.cfg, n = S.n;
    var p = progress(S);
    var f = p * n, i = Math.min(n - 1, Math.floor(f)), loc = clamp(f - i, 0, 1);
    if (p >= 1) loc = 1;
    var s = cfg.steps[i], ps = cfg.steps[i > 0 ? i - 1 : 0];
    var fw = S.frame.clientWidth, fh = S.frame.clientHeight;
    if (!fw || !fh) return;
    var A = cam(S, ps, fw, fh), B = cam(S, s, fw, fh);
    var e = (i === 0 || RM) ? 1 : ease(clamp(loc / .38, 0, 1));
    var sc = Math.exp(lerp(Math.log(A.s), Math.log(B.s), e));
    var cx = lerp(A.x, B.x, e), cy = lerp(A.y, B.y, e);
    var rp = RM ? 1 : ease(clamp((loc - .3) / .3, 0, 1));
    var fade = (i === n - 1 || RM) ? 1 : 1 - clamp((loc - .9) / .1, 0, 1);

    Object.keys(S.L).forEach(function (id) {
      var Ly = S.L[id], c = Ly.c;
      var on = s.show.indexOf(id) > -1 ? 1 : 0, was = ps.show.indexOf(id) > -1 ? 1 : 0;
      var op = i === 0 ? on : lerp(was, on, e);
      Ly.d.style.opacity = op;
      Ly.d.style.visibility = op > 0.001 ? 'visible' : 'hidden';
      var k = c.k * sc;
      Ly.d.style.transform = 'translate(' + ((c.x - cx) * sc + fw / 2) + 'px,' + ((c.y - cy) * sc + fh / 2) + 'px) scale(' + k + ')';
      Ly.svg.style.setProperty('--sw', 3.5 / k);
      Ly.svg.style.setProperty('--su', 7.5 / k);
      Ly.dot.setAttribute('r', 6.5 / k);
      Ly.dot.style.strokeWidth = 2.5 / k;
      Ly.dot.style.opacity = 0;
      // traces
      var list = s.in === id ? (s.tr || []) : [];
      Object.keys(Ly.P).forEach(function (pid) {
        var P = Ly.P[pid]; if (!P.g) return;
        var v;
        var j = list.indexOf(pid);
        if (j > -1) {
          var a = .18 + j * (.55 / list.length), b = a + .55 / list.length;
          v = RM ? 1 : clamp((loc - a) / (b - a), 0, 1);
          if (v > 0 && v < 1) {
            var len = P.top.getTotalLength(), pt = P.top.getPointAtLength(len * v);
            Ly.dot.setAttribute('cx', pt.x); Ly.dot.setAttribute('cy', pt.y); Ly.dot.style.opacity = 1;
          }
        } else v = P.first < i ? 1 : 0;
        P.g.style.strokeDashoffset = 1 - v;
        P.g.style.opacity = v > 0 ? 1 : 0;
      });
      if (s.loop && Ly.P[s.loop] && !RM && loc > .35) {
        var R = Ly.P[s.loop], L2 = R.getTotalLength(), q = (now / 4200) % 1, pt2 = R.getPointAtLength(L2 * q);
        Ly.dot.setAttribute('cx', pt2.x); Ly.dot.setAttribute('cy', pt2.y);
        Ly.dot.style.opacity = clamp((loc - .35) / .15, 0, 1);
      }
    });
    // rings for this step only
    cfg.steps.forEach(function (st, j) {
      st.ringEls.forEach(function (g) {
        if (j === i) { g.style.opacity = fade; g.style.strokeDashoffset = 1 - rp; }
        else { g.style.opacity = 0; }
      });
    });

    // spotlight: dim everything outside this step's rings
    var d = 'M0 0H' + fw + 'V' + fh + 'H0Z';
    var lay = S.L[s.in].c;
    (s.rings || []).forEach(function (r) {
      var x = (lay.x + lay.k * (r[0] - 8) - cx) * sc + fw / 2, y = (lay.y + lay.k * (r[1] - 8) - cy) * sc + fh / 2;
      var w = lay.k * (r[2] + 16) * sc + 9, h = lay.k * (r[3] + 16) * sc + 9; x -= 4.5; y -= 4.5;
      d += rr(x, y, w, h, Math.min(12 * lay.k * sc, w / 2, h / 2));
    });
    S.dim.setAttribute('viewBox', '0 0 ' + fw + ' ' + fh);
    S.dimPath.setAttribute('d', d);
    S.dimPath.style.opacity = (s.rings && s.rings.length ? .38 * rp * fade : 0);

    if (S.last !== i) {
      S.lis.forEach(function (li, j) { li.classList.toggle('now', j === i); li.classList.toggle('done', j < i); });
      if (S.count) S.count.textContent = (i + 1) + ' of ' + n;
      S.last = i;
    }
    if (S.bar) S.bar.style.transform = 'scaleX(' + p + ')';
  }

  var raf = 0;
  function tick(now) {
    raf = 0;
    var loop = false;
    all.forEach(function (S) {
      if (!S.vis && !test) return;
      render(S, now || performance.now());
      var i = S.last; if (i > -1 && S.cfg.steps[i].loop && !RM) loop = true;
    });
    if (loop) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { all.forEach(function (S) { if (S.root === en.target) S.vis = en.isIntersecting; }); });
      kick();
    }, { rootMargin: '200px 0px' });
    all.forEach(function (S) { io.observe(S.root); });
  } else all.forEach(function (S) { S.vis = true; });
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  window.addEventListener('load', kick);
  kick();
})();
