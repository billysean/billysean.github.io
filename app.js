(() => {
  'use strict';

  const RING_1_RADIUS = 195;
  const RING_2_RADIUS = 355;

  let CENTER_DATA = null;
  let CATEGORIES = [];

  // DOM
  const stage = document.getElementById('stage');
  const world = document.getElementById('world');
  const linesSvg = document.getElementById('lines-svg');
  const nodesLayer = document.getElementById('nodes-layer');
  const centerNode = document.getElementById('center-node');
  const btnReset = document.getElementById('btn-reset');

  const detailCard = document.getElementById('detail-card');
  const cardBadge = document.getElementById('card-badge');
  const cardTitle = document.getElementById('card-title');
  const cardSubtitle = document.getElementById('card-subtitle');
  const cardBody = document.getElementById('card-body');
  const cardBullets = document.getElementById('card-bullets');
  const cardTags = document.getElementById('card-tags');
  const cardActions = document.getElementById('card-actions');
  const cardClose = document.getElementById('card-close');

  // Node Registry
  const allNodes = new Map(); // id -> { data, el, x, y, parentId, color }
  const lineEls = []; // { el, fromId, toId }
  let activeId = null;
  let hoveredId = null;

  function polarToXY(angleDeg, radius) {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: Math.round(Math.cos(rad) * radius),
      y: Math.round(Math.sin(rad) * radius)
    };
  }

  function getBaseScale() {
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    return Math.min(1, Math.max(0.46, minDim / 860));
  }

  function applyWorldTransform(tx, ty, scale) {
    world.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
  }

  function updateCamera() {
    const baseScale = getBaseScale();

    if (activeId) {
      const node = allNodes.get(activeId);
      if (!node) return;
      const isMobile = window.innerWidth <= 780;
      const zoomScale = isMobile ? Math.max(baseScale * 1.35, 0.95) : Math.max(baseScale * 1.55, 1.32);

      // Place clicked dot on the left side of the screen (27% width, 50% height) on desktop
      const targetScreenX = isMobile ? window.innerWidth * 0.5 : window.innerWidth * 0.27;
      const targetScreenY = isMobile ? window.innerHeight * 0.24 : window.innerHeight * 0.5;

      const tx = targetScreenX - window.innerWidth * 0.5 - node.x * zoomScale;
      const ty = targetScreenY - window.innerHeight * 0.5 - node.y * zoomScale;
      applyWorldTransform(tx, ty, zoomScale);
      return;
    }

    if (hoveredId) {
      const node = allNodes.get(hoveredId);
      if (node) {
        // Zoom in around the hovered dot while keeping it pinned under the cursor
        const hoverScale = baseScale * 1.18;
        const tx = -node.x * (hoverScale - baseScale);
        const ty = -node.y * (hoverScale - baseScale);
        applyWorldTransform(tx, ty, hoverScale);
        return;
      }
    }

    applyWorldTransform(0, 0, baseScale);
  }

  function buildConstellation() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const cx = 1200;
    const cy = 1200;

    // Concentric orbital rings
    [RING_1_RADIUS, RING_2_RADIUS, RING_2_RADIUS + 140].forEach((r) => {
      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('cx', String(cx));
      ring.setAttribute('cy', String(cy));
      ring.setAttribute('r', String(r));
      ring.setAttribute('class', 'orbital-ring');
      linesSvg.appendChild(ring);
    });

    // Register center node
    allNodes.set('center', {
      id: 'center',
      x: 0,
      y: 0,
      color: CENTER_DATA.color,
      data: CENTER_DATA,
      el: centerNode,
      parentId: null
    });

    centerNode.addEventListener('pointerenter', () => handleHover('center'));
    centerNode.addEventListener('pointerleave', () => handleHoverEnd('center'));
    centerNode.addEventListener('click', (e) => {
      e.stopPropagation();
      selectNode('center');
    });

    const nodesFrag = document.createDocumentFragment();

    CATEGORIES.forEach((cat) => {
      const pos1 = polarToXY(cat.angleDeg, RING_1_RADIUS);

      // Line from Center -> Category
      const line1 = document.createElementNS(svgNS, 'line');
      line1.setAttribute('x1', String(cx));
      line1.setAttribute('y1', String(cy));
      line1.setAttribute('x2', String(cx + pos1.x));
      line1.setAttribute('y2', String(cy + pos1.y));
      line1.setAttribute('stroke', cat.color);
      line1.setAttribute('class', 'connector-line');
      linesSvg.appendChild(line1);
      lineEls.push({ el: line1, fromId: 'center', toId: cat.id });

      // Category Button
      const catBtn = createNodeButton(cat, cat.color, pos1.x, pos1.y, true);
      nodesFrag.appendChild(catBtn);
      allNodes.set(cat.id, {
        id: cat.id,
        x: pos1.x,
        y: pos1.y,
        color: cat.color,
        data: cat,
        el: catBtn,
        parentId: 'center'
      });

      // Child Sub-Dots
      cat.children.forEach((child) => {
        const childAngle = cat.angleDeg + child.offsetDeg;
        const pos2 = polarToXY(childAngle, RING_2_RADIUS);

        const line2 = document.createElementNS(svgNS, 'line');
        line2.setAttribute('x1', String(cx + pos1.x));
        line2.setAttribute('y1', String(cy + pos1.y));
        line2.setAttribute('x2', String(cx + pos2.x));
        line2.setAttribute('y2', String(cy + pos2.y));
        line2.setAttribute('stroke', cat.color);
        line2.setAttribute('class', 'connector-line');
        linesSvg.appendChild(line2);
        lineEls.push({ el: line2, fromId: cat.id, toId: child.id });

        const childBtn = createNodeButton(child, cat.color, pos2.x, pos2.y, false);
        nodesFrag.appendChild(childBtn);
        allNodes.set(child.id, {
          id: child.id,
          x: pos2.x,
          y: pos2.y,
          color: cat.color,
          data: child,
          el: childBtn,
          parentId: cat.id
        });
      });
    });

    nodesLayer.appendChild(nodesFrag);
  }

  function createNodeButton(nodeData, color, x, y, isCategory) {
    const { id, label, sub, icon, logo, shape } = nodeData;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `constellation-node ${isCategory ? 'is-category' : 'is-subnode'}${shape === 'ellipse' ? ' is-ellipse' : ''}${logo ? ' has-logo' : ''}`;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.setProperty('--node-color', color);
    btn.setAttribute('aria-label', `${label}${sub ? ` (${sub})` : ''}`);

    if (logo) {
      const img = document.createElement('img');
      img.className = 'node-logo';
      img.src = logo;
      img.alt = '';
      img.draggable = false;
      img.addEventListener('load', () => {
        if (img.naturalHeight > 0 && img.naturalWidth / img.naturalHeight > 1.8) {
          btn.classList.add('is-ellipse');
        }
      });
      btn.appendChild(img);
    } else {
      if (icon) {
        const iconSpan = document.createElement('span');
        iconSpan.className = 'node-icon';
        iconSpan.textContent = icon;
        btn.appendChild(iconSpan);
      }

      const titleSpan = document.createElement('span');
      titleSpan.className = 'node-title';
      titleSpan.textContent = label;
      btn.appendChild(titleSpan);
    }

    if (sub) {
      const subSpan = document.createElement('span');
      subSpan.className = 'node-sub';
      subSpan.textContent = sub;
      btn.appendChild(subSpan);
    }

    btn.addEventListener('pointerenter', () => handleHover(id));
    btn.addEventListener('pointerleave', () => handleHoverEnd(id));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectNode(id);
    });

    return btn;
  }

  function handleHover(id) {
    if (activeId) return;
    hoveredId = id;
    highlightConnections(id);
    updateCamera();
  }

  function handleHoverEnd(id) {
    if (hoveredId === id) {
      hoveredId = null;
      if (!activeId) {
        highlightConnections(null);
        updateCamera();
      }
    }
  }

  function highlightConnections(targetId) {
    lineEls.forEach(({ el, fromId, toId }) => {
      const match = targetId && (fromId === targetId || toId === targetId);
      el.classList.toggle('is-highlighted', Boolean(match));
    });
  }

  function selectNode(id) {
    const node = allNodes.get(id);
    if (!node) return;

    activeId = id;
    hoveredId = null;
    stage.classList.add('has-selection');
    btnReset.classList.remove('hidden');

    allNodes.forEach((n, nid) => {
      const isSelf = nid === id;
      const isRelated = nid === node.parentId || n.parentId === id;
      n.el.classList.toggle('is-active', isSelf);
      n.el.classList.toggle('is-related', isRelated);
    });

    highlightConnections(id);
    renderCard(node);
    updateCamera();
  }

  function closeSelection() {
    if (!activeId) return;
    activeId = null;
    stage.classList.remove('has-selection');
    btnReset.classList.add('hidden');
    detailCard.classList.remove('is-open');
    detailCard.setAttribute('aria-hidden', 'true');

    allNodes.forEach((n) => {
      n.el.classList.remove('is-active', 'is-related');
    });

    highlightConnections(null);
    updateCamera();
  }

  function renderCard(node) {
    const d = node.data;
    detailCard.style.setProperty('--card-accent', node.color);
    cardBadge.textContent = d.badge || 'DETAIL';
    cardTitle.textContent = d.title;
    cardSubtitle.textContent = d.subtitle || '';
    cardBody.textContent = d.body || '';

    cardBullets.innerHTML = '';
    if (d.bullets && d.bullets.length > 0) {
      cardBullets.classList.remove('hidden');
      d.bullets.forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        cardBullets.appendChild(li);
      });
    } else {
      cardBullets.classList.add('hidden');
    }

    cardTags.innerHTML = '';
    if (d.tags && d.tags.length > 0) {
      d.tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'card-tag';
        span.textContent = t;
        cardTags.appendChild(span);
      });
    }

    cardActions.innerHTML = '';
    if (d.links && d.links.length > 0) {
      d.links.forEach((link) => {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.label;
        a.className = `card-link-btn${link.primary ? '' : ' card-secondary-btn'}`;
        if (link.download) a.setAttribute('download', link.download);
        if (link.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        cardActions.appendChild(a);
      });
    }

    detailCard.classList.add('is-open');
    detailCard.setAttribute('aria-hidden', 'false');
    detailCard.scrollTop = 0;
  }

  function setupEvents() {
    cardClose.addEventListener('click', closeSelection);
    btnReset.addEventListener('click', closeSelection);

    // Clicking empty background closes card and zooms out
    stage.addEventListener('click', (e) => {
      if (e.target === stage || e.target === world) {
        closeSelection();
      }
    });

    detailCard.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeId) {
        closeSelection();
      }
    });

    window.addEventListener('resize', updateCamera);
  }

  async function init() {
    try {
      const res = await fetch('content.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      CENTER_DATA = payload.center;
      CATEGORIES = payload.categories || [];
    } catch (err) {
      console.error('Failed to load content.json:', err);
      return;
    }

    const nameEl = centerNode.querySelector('.center-label strong');
    const roleEl = centerNode.querySelector('.center-label span');
    if (nameEl && CENTER_DATA.title) nameEl.textContent = CENTER_DATA.title;
    if (roleEl && CENTER_DATA.subtitle) {
      roleEl.textContent = CENTER_DATA.subtitle.split('–')[0].trim();
    }

    buildConstellation();
    setupEvents();
    updateCamera();
  }

  init();
})();
