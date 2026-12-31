/* 把 js/content.js 的数据渲染进页面（数据的消费者，不含数据）
   加载顺序必须是：js/i18n.js → js/content.js → 本文件 → js/config.js → js/winxp.js …
   本文件在解析期同步跑完；例图会按原图比例包成等高行，图片加载完成后自动重算。 */
(function () {
  var C = window.CONTENT;
  if (!C) return;

  function lang() { return (window.getLang && window.getLang()) || 'zh'; }
  /* 三语字段取值：当前语言 → zh → 空 */
  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang()] || v.zh || v.en || v.ja || '';
  }
  /* 允许写中文文件名：百分号编码交给这里，编错不了 */
  function enc(u) { return encodeURI(String(u == null ? '' : u)); }

  /* ── 1. 文案覆盖：只覆盖 content.js 里写了的 key ── */
  if (C.i18n && window.I18N) {
    Object.keys(C.i18n).forEach(function (k) {
      var v = C.i18n[k];
      if (!v || typeof v !== 'object') return;
      var base = window.I18N[k] || (window.I18N[k] = {});
      ['zh', 'ja', 'en'].forEach(function (l) {
        if (typeof v[l] === 'string' && v[l] !== '') base[l] = v[l];
      });
    });
  }

  /* ── 2. 受理状态：换 data-i18n 指向的 key + 换配色 class（文案交给 i18n 写） ── */
  var cm = C.commission || {};
  var st = document.querySelector('.cm-lead .cm-open');
  if (st && (cm.status === 'paused' || cm.status === 'closed')) {
    st.setAttribute('data-i18n', cm.status === 'paused' ? 'cmStatusPaused' : 'cmStatusClosed');
    st.classList.add(cm.status === 'paused' ? 'cm-paused' : 'cm-closed');
  }

  /* ── 3. 例图：按数据重建（空数组 = 保留 HTML 里写死的图）
        一项可以是 "路径"，也可以是 {src, r, zoom, cx, cy}
        r = 槽位比例 '1:1' | '3:4' | '4:3'（不写 = 按原图自动判定）
        zoom/cx/cy = 只记「看哪一块」，原图像素不动 ── */
  /* 槽位比例：和 js/winxp.js 的判定必须一致 */
  function shotRatio(w, h) {
    var r = w / h;
    if (r > 0.9 && r < 1.15) return '1 / 1';
    if (r >= 1.15) return '4 / 3';
    return '3 / 4';
  }
  /* content.js 允许手改，所以写死的比例也过滤一遍 */
  function fixedRatio(r) {
    return (r === '1:1' || r === '3:4' || r === '4:3') ? r.replace(':', ' / ') : '';
  }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  /* '3 / 4' → 0.75（cropRatio 和固定比例都写成这种带空格的 CSS 值） */
  function ratioOf(css) {
    var p = String(css || '').split('/');
    return p.length === 2 ? num(p[0], 0) / num(p[1], 1) : 0;
  }
  /* 图片要放大多少才铺满槽位框（再乘缩放）：框比图窄 → 按宽铺满（kx>1），反之按高铺满 */
  function coverK(rF, rI) {
    if (!rF || !rI) return { kx: 1, ky: 1 };
    return { kx: Math.max(1, rI / rF), ky: Math.max(1, rF / rI) };
  }
  /* 裁剪窗口中心不能跑出图外：cx ∈ [0.5/k, 1-0.5/k]，k = 该方向的铺满倍数 × 缩放（k=1 时只能取 0.5） */
  function pan(v, k) {
    var lo = 0.5 / k, hi = 1 - 0.5 / k;
    return Math.min(hi, Math.max(lo, num(v, 0.5)));
  }

  var cards = document.querySelectorAll('.cm-cards .cm-card');
  (cm.cards || []).forEach(function (card, i) {
    var box = cards[i] && cards[i].querySelector('.cm-card-shots');
    if (!box || !card || !card.shots || !card.shots.length) return;
    box.innerHTML = '';
    card.shots.forEach(function (it) {
      var o = (typeof it === 'string') ? { src: it } : (it || {});
      if (!o.src) return;
      var z = num(o.zoom, 1);
      var fx = fixedRatio(o.r);
      var a = document.createElement('a');
      a.href = enc(o.src);
      a.target = '_blank';
      a.rel = 'noopener';
      var im = document.createElement('img');
      im.src = enc(o.src);
      im.loading = 'lazy';
      im.alt = '';
      if (fx || z > 1.001) {
        /* 指定了比例或裁剪过：a 当裁剪框（overflow:hidden），img 按「原图比例 × 铺满倍数 × 缩放」放大再偏移。
           注意宽高不能都写 z：那样会把框拉成槽位比例、图被 cover 定死，缩放和拖动就不起作用了 */
        a.className = 'crop';
        a.style.aspectRatio = fx || '3 / 4';
        var paint = function () {
          var w = im.naturalWidth, h = im.naturalHeight;
          if (!w || !h) return;
          var rF = ratioOf(fx) || ratioOf(shotRatio(w, h));
          a.style.aspectRatio = fx || shotRatio(w, h);
          var k = coverK(rF, w / h), kx = k.kx * z, ky = k.ky * z;
          var cx = pan(o.cx, kx), cy = pan(o.cy, ky);
          im.style.width = (kx * 100) + '%';
          im.style.height = (ky * 100) + '%';
          im.style.left = ((0.5 - cx * kx) * 100) + '%';
          im.style.top = ((0.5 - cy * ky) * 100) + '%';
        };
        if (im.complete && im.naturalWidth) paint();
        else im.addEventListener('load', paint);
      }
      a.appendChild(im);
      box.appendChild(a);
    });
  });

  /* ── 3b. 例图排布：同一档例图按原图比例自适应排成等高行（完整展示，不裁切）
       桌面端一行最多 4 张，窄屏（≤700px，同 CSS 断点）一行最多 2 张。
       张数超出一行时按行数均衡拆分（如 5 张 → 3+2，6 张 → 3+3）。
       行高 = (容器宽 - 间距) / 该行宽高比之和，每张图 flex-grow = 自身宽高比，
       因此同一行等高、宽度按原图比例分配；懒加载图片加载后再重算。
       裁剪项（a.crop，后台存了 r/zoom/cx/cy）以裁剪槽位比例参与排布。 ── */
  var SHOT_GAP = 10;
  var SHOT_COLS_DESKTOP = 4;
  var SHOT_COLS_MOBILE = 2;
  var SHOT_MAX_ROW_H = 560;
  var SHOT_FALLBACK_AR = 0.75;

  function splitRows(n, cols) {
    if (!(n > 0)) return [];
    cols = Math.max(1, cols | 0);
    var rowCount = Math.ceil(n / cols);
    var base = Math.floor(n / rowCount), extra = n % rowCount;
    var out = [];
    for (var i = 0; i < rowCount; i++) out.push(base + (i < extra ? 1 : 0));
    return out;
  }
  function shotColumns() {
    try {
      if (window.matchMedia) {
        return window.matchMedia('(max-width: 700px)').matches ? SHOT_COLS_MOBILE : SHOT_COLS_DESKTOP;
      }
    } catch (e) {}
    return (window.innerWidth || 1024) <= 700 ? SHOT_COLS_MOBILE : SHOT_COLS_DESKTOP;
  }
  function ratioFromCss(v) {
    var p = String(v == null ? '' : v).split('/');
    if (p.length !== 2) return 0;
    var a = parseFloat(p[0]), b = parseFloat(p[1]);
    return (a > 0 && b > 0 && isFinite(a) && isFinite(b)) ? a / b : 0;
  }
  function shotAspect(a) {
    if (a.classList && a.classList.contains('crop')) {
      var slot = ratioFromCss(a.style.aspectRatio);
      if (slot) return slot;
    }
    var im = a.querySelector('img');
    if (im && im.naturalWidth && im.naturalHeight) return im.naturalWidth / im.naturalHeight;
    return SHOT_FALLBACK_AR;
  }
  function groupShots(box, cols) {
    var anchors = Array.prototype.slice.call(box.querySelectorAll('a'));
    if (!anchors.length) return;
    if (box.getAttribute('data-cm-cols') === String(cols) && box.querySelector('.cm-shot-row')) return;
    var counts = splitRows(anchors.length, cols), k = 0;
    box.innerHTML = '';
    counts.forEach(function (cnt) {
      var row = document.createElement('div');
      row.className = 'cm-shot-row';
      for (var j = 0; j < cnt; j++) row.appendChild(anchors[k++]);
      box.appendChild(row);
    });
    box.setAttribute('data-cm-cols', String(cols));
  }
  function layoutBox(box) {
    var W = box.clientWidth || 0;
    if (!(W > 0)) return;
    var rows = box.querySelectorAll('.cm-shot-row');
    Array.prototype.forEach.call(rows, function (row) {
      var items = Array.prototype.slice.call(row.querySelectorAll('a'));
      if (!items.length) return;
      var sum = 0;
      items.forEach(function (a) {
        var ar = shotAspect(a);
        if (!(ar > 0)) ar = SHOT_FALLBACK_AR;
        a.style.flexGrow = String(ar);
        sum += ar;
      });
      var gaps = SHOT_GAP * (items.length - 1);
      var h = (W - gaps) / sum;
      if (!(h > 0)) return;
      var capped = false;
      if (h > SHOT_MAX_ROW_H) { h = SHOT_MAX_ROW_H; capped = true; }
      row.style.height = h.toFixed(3) + 'px';
      if (capped) {
        /* 单张/很少几张时限制行高，行宽按比例收窄并居中，避免整屏巨图 */
        row.style.width = (h * sum + gaps).toFixed(3) + 'px';
        row.style.marginLeft = 'auto';
        row.style.marginRight = 'auto';
      } else {
        row.style.width = '100%';
        row.style.marginLeft = '';
        row.style.marginRight = '';
      }
    });
  }
  function layoutAllShots() {
    var cols = shotColumns();
    var boxes = document.querySelectorAll('.cm-card-shots');
    Array.prototype.forEach.call(boxes, function (box) {
      groupShots(box, cols);
      layoutBox(box);
    });
  }
  var shotRaf = 0, shotTimer = 0;
  function scheduleShotLayout() {
    if (typeof window.requestAnimationFrame === 'function') {
      if (shotRaf) return;
      shotRaf = window.requestAnimationFrame(function () { shotRaf = 0; layoutAllShots(); });
    } else {
      if (shotTimer) return;
      shotTimer = setTimeout(function () { shotTimer = 0; layoutAllShots(); }, 60);
    }
  }
  function initShotLayout() {
    var boxes = document.querySelectorAll('.cm-card-shots');
    if (!boxes.length) return;
    Array.prototype.forEach.call(boxes, function (box) {
      Array.prototype.forEach.call(box.querySelectorAll('img'), function (im) {
        if (im.complete && im.naturalWidth) return;
        im.addEventListener('load', scheduleShotLayout);
        im.addEventListener('error', scheduleShotLayout);
      });
      if (typeof window.ResizeObserver === 'function' && !box.__cmRO) {
        box.__cmRO = new window.ResizeObserver(scheduleShotLayout);
        box.__cmRO.observe(box);
      }
    });
    layoutAllShots();
    if (!window.__cmShotResizeBound) {
      window.__cmShotResizeBound = true;
      window.addEventListener('resize', scheduleShotLayout);
    }
    if (!window.__cmShotLangBound) {
      window.__cmShotLangBound = true;
      document.addEventListener('langchange', scheduleShotLayout);
    }
  }
  window.CMShotLayout = {
    splitRows: splitRows,
    shotColumns: shotColumns,
    groupShots: groupShots,
    layoutBox: layoutBox,
    layoutAll: layoutAllShots
  };
  initShotLayout();

  /* ── 4. 资源页下载项（items 为空 = 保留 HTML 里写死的那条） ── */
  var rs = C.resources || {};
  function renderRes() {
    var first = document.querySelector('.rs-item');
    if (!first || !rs.items || !rs.items.length) return;
    var host = first.parentNode;
    Array.prototype.slice.call(host.querySelectorAll('.rs-item')).forEach(function (n) {
      host.removeChild(n);
    });
    rs.items.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'rs-item';

      var ic = document.createElement('img');
      ic.src = it.icon || 'assets/winxp/windowsIcons/846(32x32).png';
      ic.alt = '';
      /* 素材原生尺寸够大（海报/头像类）就放大显示，32px 的 XP 图标维持原尺寸不糊 */
      var bump = function () { if (ic.naturalWidth >= 96) ic.className = 'lg'; };
      if (ic.complete && ic.naturalWidth) bump(); else ic.addEventListener('load', bump);
      row.appendChild(ic);

      var info = document.createElement('div');
      info.className = 'rs-info';
      var nm = document.createElement('div');
      nm.className = 'rs-name';
      nm.textContent = pick(it.name);
      var sz = document.createElement('div');
      sz.className = 'rs-size';
      sz.textContent = pick(it.size);
      info.appendChild(nm);
      info.appendChild(sz);
      row.appendChild(info);

      var a = document.createElement('a');
      a.className = 'rs-dl';
      a.href = enc(it.href);
      if (/^https?:/i.test(it.href)) { a.target = '_blank'; a.rel = 'noopener'; }
      else a.setAttribute('download', '');
      a.textContent = (window.t ? window.t('voiceDownload') : '↓ 下载');
      row.appendChild(a);

      host.appendChild(row);
    });
  }
  renderRes();
  /* 自己生成的节点没有 data-i18n，语言切换后要自己重画一遍 */
  document.addEventListener('langchange', renderRes);
})();
