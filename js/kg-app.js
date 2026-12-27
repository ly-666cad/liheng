/* ==========================================================================
   力衡 · 理论力学知识图谱 — kg-app.js
   D3 force graph + theme solver + node explorer.
   Everything runs locally in the browser. No external requests.
   ========================================================================== */
(function () {
  'use strict';

  var KG = window.KG;
  if (!KG) { console.error('[kg] window.KG 数据未加载'); return; }

  var CHAPTERS = window.CHAPTERS || [];
  var CH = {};
  CHAPTERS.forEach(function (c) { CH[c.id] = c; });

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  var katex = window.katex || null;
  var d3 = window.d3 || null;
  var D3_OK = !!(d3 && d3.forceSimulation && d3.zoom);
  var prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var DOMAINS = KG.domains;
  var TYPES = KG.types || {};
  var THEMES = KG.themes || [];
  var themeById = {};
  THEMES.forEach(function (t) { themeById[t.id] = t; });

  var THEME_COLOR = { crane: '#4fd8c8', beam: '#4fd8c8', car: '#f7b45c', crank: '#8ea2ff', coaster: '#f7b45c' };
  var THEME_CHAPTER = { crane: 3, beam: 3, car: 13, crank: 9, coaster: 13 };
  var THEME_FORMULA = {
    crane: 'x_R = Σ(P_i·x_i) / ΣP_i  ∈ [ −d/2 , +d/2 ]',
    beam: 'R_A = F(L − a) / L ,   R_B = F·a / L',
    car: 's = v₀t_r + v₀²/(2μg) ,   v_max = √(μgR)',
    crank: 'x = r·cosθ + √(l² − r²sin²θ) ,   v = dx/dt',
    coaster: 'v_top = √(gR) ,   v_bot = √(5gR) ,   N = 6mg'
  };
  var SHORT_LABEL = {
    simplify: '主矢与主矩',
    'relative-abs': '三种运动',
    'force-trans': '力的平移',
    'moment-axis': '对轴之矩',
    'inertia-force': '惯性力',
    'virtual-disp': '虚位移与理想约束',
    'planar': '平面运动',
    'inertia-system': '惯性力系简化',
    'impact-eq': '碰撞速度公式',
    'general-eq': '平面任意力系平衡'
  };
  var LAB_ROUTE = {
    'lab-incline': 'incline',
    'lab-river': 'river',
    'lab-instant': 'instant',
    'lab-pendulum': 'pendulum',
    'lab-collision': 'collision'
  };

  /* ---------------- data indexes ---------------- */
  var nodes = KG.nodes.map(function (n) {
    var copy = {};
    Object.keys(n).forEach(function (k) { copy[k] = n[k]; });
    return copy;
  });
  var N = {};
  var deg = {};
  nodes.forEach(function (n) { N[n.id] = n; deg[n.id] = 0; });

  var links = KG.links.map(function (l, i) {
    var a = l[0], b = l[1], type = l[2];
    deg[a] = (deg[a] || 0) + 1;
    deg[b] = (deg[b] || 0) + 1;
    return { idx: i, a: a, b: b, type: type, source: a, target: b };
  });
  nodes.forEach(function (n) {
    n.deg = deg[n.id] || 0;
    n.r = n.type === 'app' ? 9.2 : n.type === 'lab' ? 7.4 : 4.4 + Math.min(n.deg, 7) * 0.68;
  });

  var appNodeTheme = {};
  THEMES.forEach(function (t) {
    t._vals = {};
    (t.params || []).forEach(function (p) { t._vals[p.key] = p.value; });
    var appId = null;
    (t.nodes || []).forEach(function (id) {
      if (!appId && N[id] && N[id].type === 'app') appId = id;
    });
    if (appId) appNodeTheme[appId] = t;
  });

  /* ---------------- state ---------------- */
  var state = {
    panel: 'solver',
    themeId: THEMES[0] ? THEMES[0].id : null,
    focusPath: false,
    selectedId: null,
    activeStepIdx: null,
    activeStepNode: null,
    hoverId: null,
    query: '',
    suggestions: [],
    sugIndex: -1,
    domains: {},
    userInteracted: false,
    animating: false,
    raf: 0
  };
  Object.keys(DOMAINS).forEach(function (k) { state.domains[k] = true; });

  var panel = $('#kgPanel');
  var canvas = $('#kgCanvas');
  var svgEl = $('#kgSvg');

  /* ---------------- math helpers ---------------- */
  function typeset(el, tex, display) {
    if (!el) return;
    if (!katex) { el.textContent = tex; return; }
    try {
      katex.render(tex, el, { displayMode: !!display, throwOnError: false, strict: 'ignore' });
    } catch (err) {
      el.textContent = tex;
    }
  }

  function fmt(v, d) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    var s = Number(v).toFixed(d == null ? 2 : d);
    if (Number(s) === 0) return (0).toFixed(d == null ? 2 : d);
    return s;
  }

  function toast(msg) {
    var el = $('#kgToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function scrollToWorkbench() {
    var el = $('#kgWorkbench');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------------- static sections ---------------- */
  function renderDomainButtons() {
    var host = $('#kgDomains');
    if (!host) return;
    var html = Object.keys(DOMAINS).map(function (key) {
      var d = DOMAINS[key];
      var count = nodes.filter(function (n) { return n.domain === key; }).length;
      return '<button type="button" class="kg-domain is-on" data-domain="' + key + '" aria-pressed="true" style="--c:' + d.color + '">' +
        '<span class="dot"></span>' +
        '<span class="name">' + d.name + '<small>' + d.en + '</small></span>' +
        '<span class="count">' + count + '</span>' +
      '</button>';
    }).join('');
    host.innerHTML = html;
  }

  function syncDomainButtons() {
    $$('.kg-domain').forEach(function (b) {
      var on = !!state.domains[b.dataset.domain];
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderThemeCards() {
    var host = $('#kgThemeCards');
    if (!host) return;
    host.innerHTML = THEMES.map(function (t, i) {
      var color = THEME_COLOR[t.id] || DOMAINS.app.color;
      return '<button type="button" class="kg-theme-card" data-theme-card="' + t.id + '" style="--c:' + color + '">' +
        '<span class="kg-tc-top"><span class="kg-tc-no">THEME ' + String(i + 1).padStart(2, '0') + '</span><span class="kg-tc-tag">' + t.tag + '</span></span>' +
        '<h3>' + t.title + '</h3>' +
        '<span class="kg-tc-formula">' + (THEME_FORMULA[t.id] || '') + '</span>' +
        '<span class="kg-tc-story">' + t.story + '</span>' +
        '<span class="kg-tc-foot"><span>在图谱中求解 · 点亮推理链</span><span class="go" aria-hidden="true">→</span></span>' +
      '</button>';
    }).join('');
  }

  function updateThemeCards() {
    $$('.kg-theme-card').forEach(function (c) {
      c.classList.toggle('is-active', state.focusPath && c.dataset.themeCard === state.themeId);
    });
  }

  function renderIndex() {
    var host = $('#kgIndexGrid');
    if (!host) return;
    host.innerHTML = Object.keys(DOMAINS).map(function (key) {
      var d = DOMAINS[key];
      var list = nodes.filter(function (n) { return n.domain === key; });
      return '<div class="kg-index-col" style="--c:' + d.color + '">' +
        '<div class="kg-index-head"><i></i><b>' + d.name + '</b><small>' + d.en + '</small><em>' + list.length + '</em></div>' +
        '<div class="kg-index-list">' +
          list.map(function (n) {
            return '<button type="button" class="kg-index-item" data-index-node="' + n.id + '">' +
              '<i class="dot"></i><span>' + n.label + '</span>' +
              (n.ch ? '<small>ch.' + String(n.ch).padStart(2, '0') + '</small>' : '') +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ==========================================================================
     D3 graph
     ========================================================================== */
  var sim = null;
  var svgSel = null;
  var gRoot = null;
  var zoomBehavior = null;
  var nodeSel = null;
  var linkSel = null;
  var graphW = 0;
  var graphH = 0;
  var currentK = 1;

  function graphLabel(n) { return SHORT_LABEL[n.id] || n.label; }

  function computeCenters() {
    var W = graphW, H = graphH;
    return {
      statics:    [W * 0.205, H * 0.415],
      kinematics: [W * 0.495, H * 0.235],
      dynamics:   [W * 0.79,  H * 0.415],
      app:        [W * 0.63,  H * 0.815],
      lab:        [W * 0.265, H * 0.815]
    };
  }

  function refreshCompact(k) {
    if (!canvas) return;
    var narrow = canvas.clientWidth < 530;
    canvas.classList.toggle('is-compact', narrow && k < 1.14);
    canvas.classList.toggle('is-far', k < 1.0);
    canvas.classList.toggle('has-focus', !!state.focusPath);
  }

  function applyZoom(transform, animate) {
    if (!svgSel || !zoomBehavior) return;
    if (animate && !prefersReduced) {
      svgSel.transition().duration(680).ease(d3.easeCubicOut).call(zoomBehavior.transform, transform);
    } else {
      svgSel.call(zoomBehavior.transform, transform);
    }
  }

  function fitTransform(ids, opts) {
    opts = opts || {};
    var pad = opts.pad != null ? opts.pad : 44;
    var maxK = opts.maxK != null ? opts.maxK : 1.1;
    var minK = opts.minK != null ? opts.minK : 0.38;
    var W = canvas.clientWidth, H = canvas.clientHeight;
    if (!W || !H) return d3.zoomIdentity;
    var list;
    if (ids) {
      list = ids.map(function (id) { return N[id]; }).filter(Boolean);
    } else {
      list = nodes.filter(function (n) { return state.domains[n.domain]; });
    }
    if (!list.length) list = nodes;
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    list.forEach(function (n) {
      var x = n.x || 0, y = n.y || 0;
      var halfLabel = Math.min(70, (graphLabel(n).length * 11) / 2);
      var half = Math.max(n.r, halfLabel);
      minX = Math.min(minX, x - half);
      maxX = Math.max(maxX, x + half);
      minY = Math.min(minY, y - n.r);
      maxY = Math.max(maxY, y + n.r + 17);
    });
    var bw = Math.max(1, maxX - minX);
    var bh = Math.max(1, maxY - minY);
    var k = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh);
    k = Math.max(minK, Math.min(maxK, k));
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    return d3.zoomIdentity.translate(W / 2 - k * cx, H / 2 - k * cy).scale(k);
  }

  function fitAll(animate) {
    applyZoom(fitTransform(null, { pad: 26, maxK: 0.92, minK: 0.38 }), animate);
  }

  function focusThemePath(animate) {
    var t = themeById[state.themeId];
    if (!t) return;
    applyZoom(fitTransform(t.nodes, { pad: 58, maxK: 1.3, minK: 0.48 }), animate);
  }

  function focusSingle(id, animate) {
    var n = N[id];
    if (!n || !svgSel) return;
    var W = canvas.clientWidth, H = canvas.clientHeight;
    var k = W < 530 ? 0.92 : 1.22;
    var transform = d3.zoomIdentity.translate(W / 2 - k * (n.x || 0), H / 2 - k * (n.y || 0)).scale(k);
    applyZoom(transform, animate);
  }

  function showTip(ev, d) {
    var tip = $('#kgTip');
    if (!tip || !canvas) return;
    var rect = canvas.getBoundingClientRect();
    var x = ev.clientX - rect.left, y = ev.clientY - rect.top;
    var typeLabel = (TYPES[d.type] && TYPES[d.type].label) || d.type;
    tip.innerHTML = esc(d.label) + '<small>' + esc(typeLabel) + (d.ch ? ' · 第' + d.ch + '章' : '') + '</small>';
    tip.classList.add('show');
    var w = tip.offsetWidth || 160;
    var left = Math.min(Math.max(x, w / 2 + 10), Math.max(w / 2 + 10, rect.width - w / 2 - 10));
    tip.style.left = left + 'px';
    tip.style.top = Math.max(58, y - 6) + 'px';
  }
  function hideTip() {
    var tip = $('#kgTip');
    if (tip) tip.classList.remove('show');
  }

  function setHover(id) {
    if (state.hoverId === id) return;
    state.hoverId = id;
    if (!id) hideTip();
    applyClasses();
  }

  function ticked() {
    if (linkSel) {
      linkSel
        .attr('x1', function (d) { return d.source.x; })
        .attr('y1', function (d) { return d.source.y; })
        .attr('x2', function (d) { return d.target.x; })
        .attr('y2', function (d) { return d.target.y; });
    }
    if (nodeSel) {
      nodeSel.attr('transform', function (d) {
        return 'translate(' + d.x.toFixed(2) + ',' + d.y.toFixed(2) + ')';
      });
    }
  }

  function initGraph() {
    if (!canvas || !svgEl) return;
    if (!D3_OK) {
      canvas.classList.add('is-compact');
      var hint = $('#kgModeLabel');
      if (hint) hint.textContent = '图谱引擎加载中 — 请刷新页面';
      console.error('[kg] D3 未加载，无法渲染图谱');
      return;
    }

    graphW = canvas.clientWidth || 640;
    graphH = canvas.clientHeight || 700;
    var centers = computeCenters();
    var seeds = {};

    nodes.forEach(function (n) {
      var c = centers[n.domain] || [graphW / 2, graphH / 2];
      seeds[n.domain] = (seeds[n.domain] || 0) + 1;
      var k = seeds[n.domain];
      var ang = k * 2.3999632297;
      var spread = (n.domain === 'app' || n.domain === 'lab') ? 13 : 17;
      var rad = 14 + Math.sqrt(k) * spread;
      n.x = c[0] + Math.cos(ang) * rad * (n.domain === 'app' ? 1.35 : 1);
      n.y = c[1] + Math.sin(ang) * rad * 0.86;
    });

    svgSel = d3.select(svgEl);
    svgEl.setAttribute('viewBox', '0 0 ' + graphW + ' ' + graphH);
    gRoot = svgSel.append('g').attr('class', 'kg-viewport');

    linkSel = gRoot.append('g').attr('class', 'kg-links').selectAll('line')
      .data(links)
      .join('line')
      .attr('class', function (d) { return 'kg-link type-' + d.type; });

    nodeSel = gRoot.append('g').attr('class', 'kg-nodes').selectAll('g')
      .data(nodes, function (d) { return d.id; })
      .join('g')
      .attr('class', function (d) { return 'kg-node dom-' + d.domain + ' type-' + d.type; })
      .attr('data-id', function (d) { return d.id; })
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr('aria-label', function (d) {
        var tl = (TYPES[d.type] && TYPES[d.type].label) || '';
        return d.label + '，' + DOMAINS[d.domain].name + '，' + tl + '，按回车查看详情';
      })
      .on('click', function (ev, d) { selectNode(d.id); })
      .on('keydown', function (ev, d) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectNode(d.id); }
      })
      .on('mouseenter', function (ev, d) { setHover(d.id); })
      .on('mousemove', function (ev, d) { showTip(ev, d); })
      .on('mouseleave', function () { setHover(null); })
      .call(
        d3.drag()
          .on('start', function (ev, d) {
            if (!ev.active && sim) sim.alphaTarget(0.16).restart();
            state.userInteracted = true;
            d.fx = d.x; d.fy = d.y;
          })
          .on('drag', function (ev, d) { d.fx = ev.x; d.fy = ev.y; })
          .on('end', function (ev, d) {
            if (!ev.active && sim) sim.alphaTarget(0);
            d.fx = null; d.fy = null;
          })
      );

    nodeSel.append('circle')
      .attr('class', 'node-halo')
      .attr('r', function (d) { return d.r * 2.35; })
      .attr('fill', function (d) { return DOMAINS[d.domain].color; });

    nodeSel.filter(function (d) { return d.type !== 'app'; })
      .append('circle')
      .attr('class', 'node-core')
      .attr('r', function (d) { return d.r; })
      .attr('fill', function (d) { return d.type === 'lab' ? '#131d37' : DOMAINS[d.domain].color; })
      .attr('stroke', function (d) { return d.type === 'lab' ? DOMAINS[d.domain].color : null; })
      .attr('stroke-width', function (d) { return d.type === 'lab' ? 1.8 : null; });

    nodeSel.filter(function (d) { return d.type === 'app'; })
      .append('rect')
      .attr('class', 'node-core')
      .attr('x', function (d) { return -d.r * 0.72; })
      .attr('y', function (d) { return -d.r * 0.72; })
      .attr('width', function (d) { return d.r * 1.44; })
      .attr('height', function (d) { return d.r * 1.44; })
      .attr('rx', 2)
      .attr('fill', function (d) { return DOMAINS[d.domain].color; })
      .attr('transform', 'rotate(45)');

    nodeSel.filter(function (d) { return d.type === 'lab'; })
      .append('circle')
      .attr('class', 'node-ring')
      .attr('r', function (d) { return d.r + 4.2; });

    nodeSel.append('text')
      .attr('class', 'node-label')
      .attr('text-anchor', 'middle')
      .attr('dy', function (d) { return d.type === 'lab' ? d.r + 17 : d.r + 15; })
      .text(function (d) { return graphLabel(d); });

    sim = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(function (d) { return d.id; })
        .distance(function (l) { return l.type === 'apply' ? 88 : l.type === 'verify' ? 78 : 62; })
        .strength(function (l) { return l.type === 'apply' ? 0.035 : l.type === 'verify' ? 0.06 : 0.10; }))
      .force('charge', d3.forceManyBody().strength(-210).distanceMax(480).theta(0.9))
      .force('collide', d3.forceCollide().radius(function (d) {
        // the application / lab labels stay visible in the panorama, so reserve room for them
        return d.r + (d.type === 'app' ? 36 : d.type === 'lab' ? 28 : 19);
      }).strength(0.9).iterations(2))
      .force('x', d3.forceX(function (d) { return centers[d.domain][0]; }).strength(function (d) { return (d.domain === 'app' || d.domain === 'lab') ? 0.12 : 0.08; }))
      .force('y', d3.forceY(function (d) { return centers[d.domain][1]; }).strength(function (d) { return (d.domain === 'app' || d.domain === 'lab') ? 0.12 : 0.08; }))
      .alphaDecay(0.024)
      .velocityDecay(0.37)
      .on('tick', ticked)
      .stop();

    // pre-settle synchronously so the first paint is already a readable layout
    for (var i = 0; i < 220; i++) sim.tick();
    sim.alpha(0.35).restart();
    ticked();

    zoomBehavior = d3.zoom()
      .scaleExtent([0.32, 3])
      .on('zoom', function (ev) {
        currentK = ev.transform.k;
        gRoot.attr('transform', ev.transform);
        if (ev.sourceEvent) state.userInteracted = true;
        refreshCompact(currentK);
      });
    svgSel.call(zoomBehavior).on('dblclick.zoom', null);

    fitAll(false);
    refreshCompact(currentK);
    applyClasses();

    // re-fit once the gentle initial simulation has mostly settled
    setTimeout(function () {
      if (!state.userInteracted && !state.focusPath && !state.selectedId) fitAll(true);
    }, 1500);

    if (window.ResizeObserver) {
      var rt = 0;
      var ro = new ResizeObserver(function () {
        clearTimeout(rt);
        rt = setTimeout(onCanvasResize, 160);
      });
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', onCanvasResize);
    }
  }

  function onCanvasResize() {
    if (!canvas || !sim) return;
    var W = canvas.clientWidth, H = canvas.clientHeight;
    if (!W || !H) return;
    if (Math.abs(W - graphW) < 3 && Math.abs(H - graphH) < 3) return;
    graphW = W; graphH = H;
    svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var centers = computeCenters();
    sim.force('x').x(function (d) { return centers[d.domain][0]; });
    sim.force('y').y(function (d) { return centers[d.domain][1]; });
    sim.alpha(0.2).restart();
    if (state.focusPath && themeById[state.themeId]) {
      applyZoom(fitTransform(themeById[state.themeId].nodes, { pad: 58, maxK: 1.3, minK: 0.42 }), false);
    } else {
      fitAll(false);
    }
    refreshCompact(currentK);
  }

  function applyClasses() {
    if (!nodeSel) return;
    if (canvas) canvas.classList.toggle('has-focus', !!state.focusPath);
    var t = themeById[state.themeId];
    var pathSet = (state.focusPath && t) ? {} : null;
    if (pathSet) t.nodes.forEach(function (id) { pathSet[id] = true; });
    var q = state.query.trim().toLowerCase();
    var matchSet = q ? {} : null;
    if (matchSet) getMatches(q).forEach(function (n) { matchSet[n.id] = true; });
    var hov = state.hoverId;
    var hovSet = null;
    if (hov) {
      hovSet = {}; hovSet[hov] = true;
      links.forEach(function (l) {
        if (l.a === hov) hovSet[l.b] = true;
        if (l.b === hov) hovSet[l.a] = true;
      });
    }
    var stepId = state.activeStepNode;

    nodeSel
      .classed('is-hidden', function (d) { return !state.domains[d.domain]; })
      .classed('is-path', function (d) { return !!(pathSet && pathSet[d.id]); })
      .classed('is-match', function (d) { return !!(matchSet && matchSet[d.id]); })
      .classed('is-search-dim', function (d) { return !!(matchSet && !matchSet[d.id] && state.domains[d.domain]); })
      .classed('is-hover', function (d) { return d.id === hov; })
      .classed('is-neighbor', function (d) { return !!(hovSet && hovSet[d.id] && d.id !== hov); })
      .classed('is-faded', function (d) {
        if (!state.domains[d.domain]) return false;
        if (pathSet && !pathSet[d.id]) return true;
        if (hovSet && !hovSet[d.id]) return true;
        return false;
      })
      .classed('is-selected', function (d) { return d.id === state.selectedId || d.id === stepId; });

    linkSel
      .classed('is-hidden', function (l) {
        var na = N[l.a], nb = N[l.b];
        return !na || !nb || !state.domains[na.domain] || !state.domains[nb.domain];
      })
      .classed('is-path', function (l) { return !!(pathSet && pathSet[l.a] && pathSet[l.b]); })
      .classed('is-hover', function (l) { return !!hov && (l.a === hov || l.b === hov); })
      .classed('is-faded', function (l) {
        var na = N[l.a], nb = N[l.b];
        if (!na || !nb || !state.domains[na.domain] || !state.domains[nb.domain]) return false;
        if (pathSet && !(pathSet[l.a] && pathSet[l.b])) return true;
        if (hov && l.a !== hov && l.b !== hov) return true;
        return false;
      })
      .classed('is-search-dim', function (l) {
        return !!(matchSet && !matchSet[l.a] && !matchSet[l.b]);
      });
  }

  /* ==========================================================================
     mode / path strip
     ========================================================================== */
  function updateMode() {
    var label = '全景图谱 · 点击任意节点开始';
    if (state.panel === 'node' && state.selectedId && N[state.selectedId]) {
      label = '节点检视 · ' + N[state.selectedId].label;
    } else if (state.focusPath && themeById[state.themeId]) {
      var t = themeById[state.themeId];
      if (state.activeStepNode && N[state.activeStepNode]) {
        label = '推理聚焦 · ' + t.chip + ' · 当前步骤「' + N[state.activeStepNode].label + '」';
      } else {
        label = '推理聚焦 · ' + t.chip + ' · 已点亮 ' + t.nodes.length + ' 个节点';
      }
    }
    var el = $('#kgModeLabel');
    if (el) el.textContent = label;
  }

  function renderPathStrip() {
    var strip = $('#kgPathStrip');
    if (!strip) return;
    var t = themeById[state.themeId];
    if (!(state.focusPath && t)) {
      strip.hidden = true;
      return;
    }
    strip.hidden = false;
    var title = $('#kgPathTitle');
    if (title) title.textContent = t.chip + ' · 实时推理链';
    var box = $('#kgPathNodes');
    if (box) {
      box.innerHTML = t.nodes.map(function (id, i) {
        var n = N[id];
        if (!n) return '';
        var color = DOMAINS[n.domain].color;
        return '<button type="button" class="kg-path-chip" data-path-node="' + id + '" style="--c:' + color + '" title="' + esc(n.label) + '">' +
          '<b>' + (i + 1) + '</b>' + n.label + '</button>';
      }).join('');
    }
  }

  /* ==========================================================================
     solver panel
     ========================================================================== */
  function renderSolver() {
    var t = themeById[state.themeId];
    if (!panel || !t) return;
    stopAnim();
    var tabs = THEMES.map(function (x, i) {
      var on = x.id === t.id;
      return '<button type="button" class="kg-theme-tab' + (on ? ' is-active' : '') + '" data-theme="' + x.id + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' +
        '<b>' + String(i + 1).padStart(2, '0') + '</b>' + x.chip +
      '</button>';
    }).join('');

    var inputs = t.params.map(function (q) {
      var val = t._vals[q.key];
      return '<div class="kg-param">' +
        '<div class="kg-param-top">' +
          '<span class="kg-param-label">' + q.label +
            (q.animate ? '<button type="button" class="kg-anim-btn" id="kgAnimBtn" aria-pressed="false">▶ 运转</button>' : '') +
          '</span>' +
          '<b data-pval="' + q.key + '">' + fmt(val, q.digits) + (q.unit ? ' ' + q.unit : '') + '</b>' +
        '</div>' +
        '<input type="range" data-param="' + q.key + '" min="' + q.min + '" max="' + q.max + '" step="' + q.step + '" value="' + val + '" aria-label="' + esc(q.label) + '">' +
      '</div>';
    }).join('');

    var kpis = t.outputs.map(function (o, i) {
      return '<div class="kg-kpi' + (i === 0 ? ' is-accent' : '') + '">' +
        '<span>' + o.label + '</span>' +
        '<strong data-out="' + o.key + '">—</strong>' +
        '<em>' + (o.unit || '') + '</em>' +
      '</div>';
    }).join('');

    var steps = t.steps.map(function (s, i) {
      var n = N[s.node];
      var active = state.activeStepIdx === i;
      return '<li class="kg-step' + (active ? ' is-active' : '') + '" data-step="' + i + '">' +
        '<span class="kg-step-no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div class="kg-step-main">' +
          '<h5>' + s.title + '</h5>' +
          '<p class="kg-step-body" data-step-body="' + i + '"></p>' +
          (s.tex ? '<div class="kg-step-tex" data-step-tex="' + i + '"></div>' : '') +
          '<button type="button" class="kg-step-link" data-step-node="' + s.node + '">定位「' + (n ? n.label : s.node) + '」→</button>' +
        '</div>' +
      '</li>';
    }).join('');

    panel.innerHTML =
      '<div class="kg-panel-inner">' +
        '<div class="kg-panel-top">' +
          '<div><div class="kg-kicker">THEME SOLVER · 主题求解</div><h3>在图谱上解决一个真实问题</h3></div>' +
          '<button type="button" class="kg-mini-btn" id="kgFocusBtn">' + (state.focusPath ? '全景视图' : '聚焦路径') + '</button>' +
        '</div>' +
        '<div class="kg-theme-tabs" role="tablist" aria-label="选择主题">' + tabs + '</div>' +
        '<div class="kg-solver" id="kgSolver">' +
          '<div class="kg-solver-head">' +
            '<span class="kg-tag">' + t.tag + '</span>' +
            '<h4>' + t.title + '</h4>' +
            '<p class="kg-story">' + t.story + '</p>' +
            '<p class="kg-notes">' + t.notes + '</p>' +
          '</div>' +
          '<div class="kg-viz" id="kgViz"></div>' +
          '<div class="kg-inputs">' + inputs + '</div>' +
          '<div class="kg-result-bar" id="kgStatus"><span class="kg-status-dot"></span><span id="kgStatusText"></span></div>' +
          '<div class="kg-kpis">' + kpis + '</div>' +
          '<div class="kg-chain-head"><span>推理链 · REASONING PATH</span><span class="kg-chain-sub">' + t.steps.length + ' 步 · 点击任一步定位节点</span></div>' +
          '<ol class="kg-steps" id="kgSteps">' + steps + '</ol>' +
          '<div class="kg-panel-foot"><span>调节参数，步骤、结果与路径实时更新</span>' +
            '<a href="study.html#/chapter/' + (THEME_CHAPTER[t.id] || 1) + '">打开讲义 →</a></div>' +
        '</div>' +
      '</div>';

    panel.scrollTop = 0;
    t.steps.forEach(function (s, i) {
      if (!s.tex) return;
      var host = panel.querySelector('[data-step-tex="' + i + '"]');
      if (host) typeset(host, s.tex, true);
    });
    updateSolverLive();
  }

  function updateSolverLive() {
    if (!panel) return;
    var t = themeById[state.themeId];
    if (!t || state.panel !== 'solver') return;
    if (!panel.querySelector('#kgSolver')) return;
    var p = t._vals;
    var r;
    try { r = t.calc(p); }
    catch (err) { console.error('[kg] theme calc failed', t.id, err); return; }

    var viz = panel.querySelector('#kgViz');
    if (viz) {
      try { viz.innerHTML = t.viz(p, r); }
      catch (err) { console.error('[kg] theme viz failed', t.id, err); }
    }
    t.params.forEach(function (q) {
      var el = panel.querySelector('[data-pval="' + q.key + '"]');
      if (el) el.textContent = fmt(p[q.key], q.digits) + (q.unit ? ' ' + q.unit : '');
    });
    t.outputs.forEach(function (o) {
      var el = panel.querySelector('[data-out="' + o.key + '"]');
      if (el) el.textContent = fmt(r.out[o.key], o.digits);
    });
    var bar = panel.querySelector('#kgStatus');
    if (bar) bar.className = 'kg-result-bar tone-' + (r.tone || 'info');
    var st = panel.querySelector('#kgStatusText');
    if (st) st.textContent = r.status || '';
    t.steps.forEach(function (s, i) {
      var b = panel.querySelector('[data-step-body="' + i + '"]');
      if (!b) return;
      try { b.innerHTML = s.body(p, r); }
      catch (err) { b.textContent = ''; console.error('[kg] step body failed', t.id, i, err); }
    });
  }

  function stopAnim() {
    state.animating = false;
    if (state.raf) { cancelAnimationFrame(state.raf); state.raf = 0; }
    var btn = panel && panel.querySelector('#kgAnimBtn');
    if (btn) {
      btn.classList.remove('is-on');
      btn.textContent = '▶ 运转';
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  function toggleAnim() {
    if (state.animating) { stopAnim(); return; }
    var t = themeById[state.themeId];
    if (!t) return;
    var q = null;
    t.params.forEach(function (x) { if (x.animate) q = x; });
    if (!q) return;
    state.animating = true;
    var btn = panel.querySelector('#kgAnimBtn');
    if (btn) { btn.classList.add('is-on'); btn.textContent = '⏸ 暂停'; btn.setAttribute('aria-pressed', 'true'); }
    var last = 0, acc = 0;
    var loop = function (ts) {
      if (!state.animating || state.panel !== 'solver') return;
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts; acc += dt;
      t._vals[q.key] = (((t._vals[q.key] + 46 * dt) % q.max) + q.max) % q.max;
      var inp = panel.querySelector('input[data-param="' + q.key + '"]');
      if (inp) inp.value = t._vals[q.key];
      if (acc >= 0.033) { acc = 0; updateSolverLive(); }
      state.raf = requestAnimationFrame(loop);
    };
    state.raf = requestAnimationFrame(loop);
  }

  function clearActiveStep() {
    state.activeStepIdx = null;
    state.activeStepNode = null;
    if (panel) $$('.kg-step', panel).forEach(function (li) { li.classList.remove('is-active'); });
  }

  function setActiveStep(idx) {
    var t = themeById[state.themeId];
    if (!t || !t.steps[idx]) return;
    state.activeStepIdx = idx;
    state.activeStepNode = t.steps[idx].node;
    $$('.kg-step', panel).forEach(function (li, i) { li.classList.toggle('is-active', i === idx); });
    applyClasses();
    updateMode();
  }

  function syncFocusBtn() {
    var btn = panel && panel.querySelector('#kgFocusBtn');
    if (btn) btn.textContent = state.focusPath ? '全景视图' : '聚焦路径';
  }

  function exitFocus() {
    state.focusPath = false;
    clearActiveStep();
    applyClasses();
    updateMode();
    renderPathStrip();
    updateThemeCards();
    syncFocusBtn();
    fitAll(true);
  }

  function toggleFocus() {
    if (state.focusPath) { exitFocus(); return; }
    var t = themeById[state.themeId];
    if (!t) return;
    syncDomainsFor(t);
    state.focusPath = true;
    applyClasses();
    updateMode();
    renderPathStrip();
    updateThemeCards();
    syncFocusBtn();
    requestAnimationFrame(function () { requestAnimationFrame(function () { focusThemePath(true); }); });
  }

  function syncDomainsFor(t) {
    var changed = false;
    (t.nodes || []).forEach(function (id) {
      var n = N[id];
      if (n && !state.domains[n.domain]) { state.domains[n.domain] = true; changed = true; }
    });
    if (changed) syncDomainButtons();
    return changed;
  }

  function selectTheme(id, opts) {
    opts = opts || {};
    var t = themeById[id];
    if (!t) return;
    stopAnim();
    state.themeId = id;
    state.panel = 'solver';
    state.selectedId = null;
    clearActiveStep();
    syncDomainsFor(t);
    state.focusPath = opts.focus !== false;
    hideTip();
    renderSolver();
    applyClasses();
    updateMode();
    renderPathStrip();
    updateThemeCards();
    if (opts.scroll) scrollToWorkbench();
    if (state.focusPath) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { focusThemePath(true); });
      });
    } else {
      fitAll(true);
    }
  }

  /* ==========================================================================
     node detail panel
     ========================================================================== */
  function renderNodePanel(id) {
    var n = N[id];
    if (!panel || !n) return;
    var dom = DOMAINS[n.domain];
    var ch = n.ch ? CH[n.ch] : null;
    var typeLabel = (TYPES[n.type] && TYPES[n.type].label) || '知识节点';
    var neighbors = [];
    links.forEach(function (l) {
      if (l.a === id && neighbors.indexOf(l.b) === -1) neighbors.push(l.b);
      else if (l.b === id && neighbors.indexOf(l.a) === -1) neighbors.push(l.a);
    });
    var formulas = (ch && Array.isArray(ch.formulas)) ? ch.formulas.slice(0, 4) : [];
    var theme = appNodeTheme[id] || null;
    var labRoute = LAB_ROUTE[id] || null;

    var html =
      '<div class="kg-panel-inner kg-node-panel">' +
        '<div class="kg-panel-top">' +
          '<button type="button" class="kg-back" id="kgBack">← 返回主题求解</button>' +
          '<span class="kg-kicker">KNOWLEDGE NODE · 知识节点</span>' +
        '</div>' +
        '<div class="kg-node-head">' +
          '<div class="kg-node-badges">' +
            '<span class="badge dom-badge" style="--c:' + dom.color + '"><i></i>' + dom.name + '</span>' +
            '<span class="badge">' + typeLabel + '</span>' +
            (n.ch ? '<span class="badge">第 ' + n.ch + ' 章</span>' : '') +
          '</div>' +
          '<h3>' + n.label + '</h3>' +
          '<div class="kg-node-en">' + esc(n.en || '') + '</div>' +
          '<p class="kg-node-desc">' + esc(n.desc || '') + '</p>' +
        '</div>' +
        (theme ? '<button type="button" class="kg-btn primary kg-node-solve" data-solve-theme="' + theme.id + '">▶ 在主题中求解：' + theme.title + '</button>' : '') +
        (labRoute ? '<a class="kg-btn primary kg-node-solve" href="study.html#/lab/' + labRoute + '">▶ 打开交互实验台</a>' : '') +
        (ch && formulas.length ? (
          '<div class="kg-sec">' +
            '<div class="kg-sec-title"><span>本章公式速查</span><small>第 ' + ch.id + ' 章 · ' + esc(ch.title) + '</small></div>' +
            '<div class="kg-formula-list">' +
              formulas.map(function (fm, i) {
                return '<div class="kg-formula"><div class="kg-formula-head">' + fm.name + '</div><div class="kg-formula-tex" data-formula="' + i + '"></div></div>';
              }).join('') +
            '</div>' +
            '<p class="kg-formula-note">' +
              (ch.formulas.length > formulas.length ? '仅展示前 ' + formulas.length + ' 条，共 ' + ch.formulas.length + ' 条公式 · ' : '') +
              '完整推导、例题与易错点请进入讲义。</p>' +
          '</div>'
        ) : '') +
        '<div class="kg-sec">' +
          '<div class="kg-sec-title"><span>直接关联的知识</span><small>' + neighbors.length + ' 个相邻节点</small></div>' +
          '<div class="kg-related">' +
            neighbors.map(function (mid) {
              var m = N[mid];
              if (!m) return '';
              var md = DOMAINS[m.domain];
              return '<button type="button" class="kg-related-chip" data-jump="' + m.id + '" style="--c:' + md.color + '">' +
                '<i style="background:' + md.color + '"></i>' + m.label + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        (ch ? '<a class="kg-btn ghost kg-node-chapter" href="study.html#/chapter/' + ch.id + '">打开第 ' + ch.id + ' 章讲义 · ' + esc(ch.title) + ' →</a>' : '') +
      '</div>';

    panel.innerHTML = html;
    panel.scrollTop = 0;
    formulas.forEach(function (fm, i) {
      var host = panel.querySelector('[data-formula="' + i + '"]');
      if (host) typeset(host, fm.tex, true);
    });
  }

  function selectNode(id, opts) {
    opts = opts || {};
    var n = N[id];
    if (!n) return;
    stopAnim();
    hideTip();
    state.selectedId = id;
    state.panel = 'node';
    clearActiveStep();
    if (!state.domains[n.domain]) {
      state.domains[n.domain] = true;
      syncDomainButtons();
    }
    renderNodePanel(id);
    state.hoverId = null;
    applyClasses();
    updateMode();
    if (opts.scroll) scrollToWorkbench();
    if (opts.focus) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { focusSingle(id, true); });
      });
    }
  }

  function backToSolver() {
    state.panel = 'solver';
    state.selectedId = null;
    renderSolver();
    applyClasses();
    updateMode();
    renderPathStrip();
  }

  /* ==========================================================================
     search & suggestions
     ========================================================================== */
  function getMatches(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return [];
    var scored = [];
    nodes.forEach(function (n) {
      var label = (n.label || '').toLowerCase();
      var en = (n.en || '').toLowerCase();
      var desc = (n.desc || '').toLowerCase();
      var id = (n.id || '').toLowerCase();
      var score = -1;
      if (label === q) score = 0;
      else if (label.indexOf(q) === 0) score = 1;
      else if (label.indexOf(q) !== -1) score = 2;
      else if (en.indexOf(q) !== -1) score = 3;
      else if (id.indexOf(q) !== -1) score = 4;
      else if (desc.indexOf(q) !== -1) score = 5;
      if (score >= 0) scored.push({ n: n, score: score });
    });
    scored.sort(function (a, b) { return a.score - b.score; });
    return scored.map(function (x) { return x.n; });
  }

  function renderSuggestions() {
    var inp = $('#kgSearch');
    var box = $('#kgSuggest');
    if (!inp || !box) return;
    var q = inp.value.trim();
    state.query = q;
    state.sugIndex = -1;
    if (!q) {
      state.suggestions = [];
      box.hidden = true;
      box.innerHTML = '';
      applyClasses();
      return;
    }
    var matches = getMatches(q);
    state.suggestions = matches.slice(0, 12);
    if (!matches.length) {
      box.innerHTML = '<div class="kg-sug-empty">没有找到匹配的知识点，试试「瞬心」「达朗贝尔」或「动能定理」。</div>';
    } else {
      box.innerHTML = state.suggestions.map(function (n, i) {
        var d = DOMAINS[n.domain];
        return '<button type="button" class="kg-sug" data-sug="' + i + '" data-id="' + n.id + '">' +
          '<i style="background:' + d.color + '"></i><span>' + n.label + '</span>' +
          '<small>' + d.name + (n.ch ? ' · 第' + n.ch + '章' : '') + '</small>' +
        '</button>';
      }).join('');
    }
    box.hidden = false;
    applyClasses();
  }

  function clearSearch(keepFocus) {
    var inp = $('#kgSearch');
    var box = $('#kgSuggest');
    state.query = '';
    state.suggestions = [];
    state.sugIndex = -1;
    if (inp) { inp.value = ''; if (!keepFocus) inp.blur(); }
    if (box) { box.hidden = true; box.innerHTML = ''; }
    applyClasses();
  }

  function chooseSuggestion(id) {
    clearSearch(false);
    selectNode(id, { focus: true });
  }

  function moveSug(dir) {
    var box = $('#kgSuggest');
    if (!box || box.hidden || !state.suggestions.length) return;
    var n = state.suggestions.length;
    state.sugIndex = (state.sugIndex + dir + n) % n;
    $$('.kg-sug', box).forEach(function (b, i) { b.classList.toggle('is-active', i === state.sugIndex); });
    var active = box.querySelector('.kg-sug.is-active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }

  /* ==========================================================================
     events
     ========================================================================== */
  function bindEvents() {
    // left rail: domains
    var domainsHost = $('#kgDomains');
    if (domainsHost) {
      domainsHost.addEventListener('click', function (ev) {
        var b = ev.target.closest('.kg-domain');
        if (!b) return;
        var key = b.dataset.domain;
        state.domains[key] = !state.domains[key];
        syncDomainButtons();
        applyClasses();
      });
    }
    var allBtn = $('#kgFilterAll');
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        Object.keys(DOMAINS).forEach(function (k) { state.domains[k] = true; });
        syncDomainButtons();
        applyClasses();
        toast('已显示全部知识域');
      });
    }

    // search
    var searchInput = $('#kgSearch');
    var sugBox = $('#kgSuggest');
    if (searchInput) {
      searchInput.addEventListener('input', renderSuggestions);
      searchInput.addEventListener('focus', function () {
        if (searchInput.value.trim()) renderSuggestions();
      });
      searchInput.addEventListener('blur', function () {
        setTimeout(function () { if (sugBox) sugBox.hidden = true; }, 170);
      });
      searchInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowDown') { ev.preventDefault(); moveSug(1); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); moveSug(-1); }
        else if (ev.key === 'Enter') {
          ev.preventDefault();
          if (state.sugIndex >= 0 && state.suggestions[state.sugIndex]) chooseSuggestion(state.suggestions[state.sugIndex].id);
          else if (state.suggestions[0]) chooseSuggestion(state.suggestions[0].id);
        } else if (ev.key === 'Escape') {
          clearSearch(false);
        }
      });
    }
    if (sugBox) {
      sugBox.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
      sugBox.addEventListener('click', function (ev) {
        var b = ev.target.closest('.kg-sug');
        if (b) chooseSuggestion(b.dataset.id);
      });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (ev.target && ev.target.isContentEditable)) return;
      if (!searchInput) return;
      ev.preventDefault();
      searchInput.focus();
      searchInput.select();
    });

    // theme cards
    var cards = $('#kgThemeCards');
    if (cards) {
      cards.addEventListener('click', function (ev) {
        var c = ev.target.closest('[data-theme-card]');
        if (!c) return;
        selectTheme(c.dataset.themeCard, { focus: true, scroll: true });
      });
    }

    // index
    var indexGrid = $('#kgIndexGrid');
    if (indexGrid) {
      indexGrid.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-index-node]');
        if (!b) return;
        clearSearch(false);
        selectNode(b.dataset.indexNode, { focus: true, scroll: true });
      });
    }

    // graph controls
    var zoomIn = $('#kgZoomIn'), zoomOut = $('#kgZoomOut'), fit = $('#kgFit');
    if (zoomIn) {
      zoomIn.addEventListener('click', function () {
        if (!svgSel) return;
        state.userInteracted = true;
        svgSel.transition().duration(220).call(zoomBehavior.scaleBy, 1.3);
      });
    }
    if (zoomOut) {
      zoomOut.addEventListener('click', function () {
        if (!svgSel) return;
        state.userInteracted = true;
        svgSel.transition().duration(220).call(zoomBehavior.scaleBy, 1 / 1.3);
      });
    }
    if (fit) {
      fit.addEventListener('click', function () {
        state.userInteracted = true;
        if (state.focusPath) exitFocus();
        else fitAll(true);
      });
    }
    var clearPathBtn = $('#kgClearPath');
    if (clearPathBtn) clearPathBtn.addEventListener('click', function () { state.userInteracted = true; exitFocus(); });

    var pathNodes = $('#kgPathNodes');
    if (pathNodes) {
      pathNodes.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-path-node]');
        if (!b) return;
        selectNode(b.dataset.pathNode);
      });
    }

    // panel delegation
    if (panel) {
      panel.addEventListener('input', function (ev) {
        var inp = ev.target.closest ? ev.target.closest('input[type="range"][data-param]') : null;
        if (!inp) return;
        var t = themeById[state.themeId];
        if (!t) return;
        var key = inp.dataset.param;
        var val = parseFloat(inp.value);
        if (!isFinite(val)) return;
        t._vals[key] = val;
        if (t.id === 'beam') {
          if (t._vals.a > t._vals.L) {
            t._vals.a = t._vals.L;
            var aInp = panel.querySelector('input[data-param="a"]');
            if (aInp) aInp.value = t._vals.a;
          }
        }
        if (!state.focusPath) {
          syncDomainsFor(t);
          state.focusPath = true;
          applyClasses();
          renderPathStrip();
          updateThemeCards();
          syncFocusBtn();
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { focusThemePath(true); });
          });
        }
        updateSolverLive();
        updateMode();
      });

      panel.addEventListener('click', function (ev) {
        var target = ev.target;
        if (!target.closest) return;
        var t = themeById[state.themeId];

        var tab = target.closest('[data-theme]');
        if (tab) { selectTheme(tab.dataset.theme, { focus: true }); return; }

        if (target.closest('#kgFocusBtn')) { toggleFocus(); return; }
        if (target.closest('#kgAnimBtn')) { toggleAnim(); return; }

        var stepLink = target.closest('[data-step-node]');
        if (stepLink) { selectNode(stepLink.dataset.stepNode); return; }

        var stepLi = target.closest('.kg-step');
        if (stepLi) { setActiveStep(parseInt(stepLi.dataset.step, 10)); return; }

        if (target.closest('#kgBack')) { backToSolver(); return; }

        var solve = target.closest('[data-solve-theme]');
        if (solve) { selectTheme(solve.dataset.solveTheme, { focus: true, scroll: true }); return; }

        var jump = target.closest('[data-jump]');
        if (jump) { selectNode(jump.dataset.jump, { focus: true }); return; }
      });
    }

    window.addEventListener('resize', function () {
      if (!svgSel) return;
      if (!window.ResizeObserver) onCanvasResize();
    });
  }

  /* ---------------- scroll spy for header nav ---------------- */
  function initScrollSpy() {
    var ids = ['kgWorkbench', 'kgThemes', 'kgHow', 'kgIndex'];
    var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!sections.length) return;
    var navLinks = $$('.kg-nav a');
    var ticking = false;
    function update() {
      var y = window.scrollY + 130;
      var current = sections[0].id;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= y) current = sec.id;
      });
      navLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + current;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    update();
  }

  /* ==========================================================================
     init
     ========================================================================== */
  function init() {
    renderDomainButtons();
    renderThemeCards();
    renderIndex();
    initGraph();
    renderSolver();
    renderPathStrip();
    applyClasses();
    updateMode();
    bindEvents();
    initScrollSpy();

    // Deep link: index.html?theme=crane
    try {
      var params = new URLSearchParams(window.location.search);
      var themeParam = params.get('theme');
      if (themeParam && themeById[themeParam]) {
        selectTheme(themeParam, { focus: true, scroll: false });
      }
    } catch (err) { /* ignore */ }

    document.documentElement.classList.add('kg-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
