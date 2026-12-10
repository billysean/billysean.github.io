(() => {
  'use strict';

  const RING_1_RADIUS = 195;
  const RING_2_RADIUS = 355;

  const CENTER_DATA = {
    id: 'center',
    x: 0,
    y: 0,
    color: '#8b5cf6',
    badge: 'PROFILE',
    title: 'Billy Sean TJ',
    subtitle: 'Senior Data Analyst – Marketing & Growth Analytics',
    body:
      'Marketing and growth data analyst with 8 years of experience turning large-scale customer and behavioural data into decisions. I build KPI frameworks, dashboards and QA processes on SQL and BigQuery, trace metric changes back to their root causes, and use AI-assisted workflows to speed up analysis and QA.',
    bullets: [
      'Location: Subang Jaya, Malaysia',
      'Education: Bachelor of Computer Science — BINUS International, BINUS University (2017)',
      'Certification: Google Analytics Certification'
    ],
    tags: ['8 Years Experience', 'SQL & BigQuery', 'GA4 & GTM', 'Customer 360', 'AI & MCP'],
    links: [
      { label: '⬇ Download CV (PDF)', href: 'Billy-Sean-TJ-CV.pdf', download: 'Billy-Sean-TJ-CV.pdf', primary: true },
      { label: 'LinkedIn ↗', href: 'https://linkedin.com/in/billy-sean-tj-718363121', external: true },
      { label: 'Email Me', href: 'mailto:billysean.tj@gmail.com', external: false }
    ]
  };

  const CATEGORIES = [
    {
      id: 'workplace',
      label: 'Workplace',
      icon: '💼',
      sub: '4 Companies',
      angleDeg: -32,
      color: '#3b82f6',
      badge: 'WORKPLACE • 2017 – 2026',
      title: 'Workplace Experience',
      subtitle: '8 Years Across Agency, CDP, F&B Tech & EdTech',
      body:
        'From leading agency IT & analytics deliverables in Indonesia to architecting global marketing measurement, Customer 360, and AI-powered QA workflows at Mindvalley.',
      bullets: [
        'Mindvalley (2023–2026): +20% ROAS, -40% event volume, -80% QA time via AI & MCP servers',
        'Jiwa Group (2022–2023): Mobile GA4/Firebase tracking & NestJS/RabbitMQ microservices',
        'Treasure Data (2021–2022): CDP integrations with Google Analytics & Meta Business Manager',
        'iProspect Valuklik / Dentsu (2017–2020): Lead Developer for Toyota Astra & Traveloka'
      ],
      tags: ['Mindvalley', 'Janji Jiwa', 'Treasure Data', 'Dentsu / iProspect'],
      links: [
        { label: '⬇ Download Full CV', href: 'Billy-Sean-TJ-CV.pdf', download: 'Billy-Sean-TJ-CV.pdf', primary: true }
      ],
      children: [
        {
          id: 'mindvalley',
          label: 'Mindvalley',
          icon: '🎓',
          sub: '2023–2026',
          offsetDeg: -26,
          badge: 'WORKPLACE • APR 2023 – DEC 2026',
          title: 'Mindvalley',
          subtitle: 'Senior Marketing Data & AI Operations • Remote',
          body:
            'Rebuilt conversion tracking, Customer 360, GDPR/CCPA governance, and AI-powered QA automation across Marketing, Advertising, Engineering, and Data teams.',
          bullets: [
            'Rebuilt conversion tracking contributing to ~20% ROAS growth and 100% consent-signal reliability.',
            'Reduced tracked event volume by 40% (125M to 75M events/month) by fixing taxonomy at the source.',
            'Built Customer 360 & consent management from zero to full coverage.',
            'Developed AI-powered workflows & custom MCP servers, cutting QA & deploy time by ~80%.'
          ],
          tags: ['BigQuery', 'GA4', 'GTM Server-Side', 'Segment', 'Customer 360', 'Custom MCP Servers'],
          links: [
            { label: 'Open Mindvalley Quest ↗', href: 'https://billysean.github.io/bsean-mv', external: false, primary: true }
          ]
        },
        {
          id: 'jiwa',
          label: 'Janji Jiwa',
          icon: '☕',
          sub: '2022–2023',
          offsetDeg: -6,
          badge: 'WORKPLACE • MAY 2022 – MAY 2023',
          title: 'Jiwa Group (Janji Jiwa)',
          subtitle: 'Senior Backend Developer • Indonesia (Hybrid)',
          body:
            'Bridged mobile product analytics and backend engineering for consumer F&B applications.',
          bullets: [
            'Implemented GA4 and Firebase Analytics for consumer mobile apps, capturing customer journeys.',
            'Wrote analytics implementation guides and integrated tracking with the app team.',
            'Trained teams on campaign analytics and built backend microservices with NestJS and RabbitMQ.'
          ],
          tags: ['GA4', 'Firebase Analytics', 'NestJS', 'RabbitMQ', 'Tracking Plans'],
          links: []
        },
        {
          id: 'treasure-data',
          label: 'Treasure Data',
          icon: '💎',
          sub: '2021–2022',
          offsetDeg: 14,
          badge: 'WORKPLACE • APR 2021 – OCT 2022',
          title: 'Treasure Data',
          subtitle: 'Sales Representative (Contract) • Indonesia',
          body:
            'Delivered enterprise Customer Data Platform (CDP) integrations and technical pre-sales across Indonesia.',
          bullets: [
            'Integrated Treasure Data CDP data with Google Analytics and Meta Business Manager for client use cases.',
            'Provided technical support to existing clients and presented CDP solutions to prospective clients.'
          ],
          tags: ['Treasure Data CDP', 'Google Analytics', 'Meta Business Manager', 'Client Advisory'],
          links: []
        },
        {
          id: 'dentsu',
          label: 'Dentsu / iProspect',
          icon: '🏢',
          sub: '2017–2020',
          offsetDeg: 34,
          badge: 'WORKPLACE • OCT 2017 – MAY 2020',
          title: 'iProspect Valuklik (Dentsu Aegis Network)',
          subtitle: 'Lead Developer • Indonesia',
          body:
            'Led IT deliverables, infrastructure, and cross-company analytics collaborations for major enterprise clients.',
          bullets: [
            'Led IT deliverables & technical decisions for clients including Toyota Astra as Project Lead Developer.',
            'Coordinated an analytics collaboration between Traveloka, Google, and Treasure Data.',
            'Spoke at Google Indonesia (2019); won Best Analytics 2018 & Most On Time 2018 agency awards.'
          ],
          tags: ['Google Analytics', 'Treasure Data', 'Automated Reporting', 'Google ID Speaker 2019'],
          links: []
        }
      ]
    },
    {
      id: 'skills',
      label: 'Skills',
      icon: '🛠️',
      sub: '5 Core Areas',
      angleDeg: 88,
      color: '#a855f7',
      badge: 'SKILLS • TECH LOADOUT',
      title: 'Core Skills & Stack',
      subtitle: 'Analytics, Tracking Infrastructure, CDP, Governance & AI',
      body:
        'Full-stack marketing & growth data capabilities spanning SQL/BigQuery modeling, server-side collection, Customer 360 activation, and AI-assisted QA.',
      bullets: [
        'Analytics & Reporting: SQL, BigQuery, GCP, KPI frameworks, customer journey analytics',
        'Marketing & Product: GA4, Firebase, Mixpanel, Amplitude, event taxonomy, measurement QA',
        'Data Collection & CDP: GTM, server-side tracking, Segment, Hightouch, Treasure Data, Braze',
        'Governance & AI: GDPR, CCPA, Python, NestJS, AI-powered workflows, custom MCP servers'
      ],
      tags: ['SQL', 'BigQuery', 'GA4', 'GTM', 'Segment', 'Customer 360', 'Python', 'MCP'],
      links: [
        { label: '⬇ Download Full CV', href: 'Billy-Sean-TJ-CV.pdf', download: 'Billy-Sean-TJ-CV.pdf', primary: true }
      ],
      children: [
        {
          id: 'skills-analytics',
          label: 'Analytics & BI',
          icon: '📊',
          sub: 'SQL • BQ',
          offsetDeg: -36,
          badge: 'SKILLS • ANALYTICS & REPORTING',
          title: 'Analytics & Reporting',
          subtitle: 'Turning Behavioural Data into Decisions',
          body:
            'Designing KPI frameworks, consolidated stakeholder dashboards, and root-cause analyses on large-scale datasets.',
          bullets: [
            'SQL, BigQuery, and Google Cloud Platform (GCP)',
            'KPI & metric frameworks, statistical data analysis, and data quality',
            'Customer journey analytics and multi-touchpoint dashboards'
          ],
          tags: ['SQL', 'BigQuery', 'GCP', 'KPI Frameworks', 'Data Visualisation'],
          links: []
        },
        {
          id: 'skills-marketing',
          label: 'Marketing & Product',
          icon: '🎯',
          sub: 'GA4 • QA',
          offsetDeg: -18,
          badge: 'SKILLS • MARKETING & PRODUCT ANALYTICS',
          title: 'Marketing & Product Analytics',
          subtitle: 'Conversion Tracking & Event Taxonomy',
          body:
            'End-to-end measurement design, tracking plans, and rigorous QA across web and mobile.',
          bullets: [
            'Google Analytics 4 (Certified), Firebase Analytics, Mixpanel, Amplitude',
            'Conversion tracking, standardised event taxonomy, and tracking plans',
            'Measurement QA processes to catch tracking regressions at the source'
          ],
          tags: ['GA4', 'Firebase', 'Mixpanel', 'Amplitude', 'Measurement QA'],
          links: []
        },
        {
          id: 'skills-cdp',
          label: 'Data & CDP',
          icon: '🔄',
          sub: 'GTM • C360',
          offsetDeg: 0,
          badge: 'SKILLS • DATA COLLECTION & CUSTOMER DATA',
          title: 'Data Collection & Customer Data',
          subtitle: 'Server-Side & Customer 360 Pipelines',
          body:
            'Low-latency server-side tracking and unified customer profile activation across ad & lifecycle tools.',
          bullets: [
            'Google Tag Manager (web & custom server-side tracking)',
            'Segment, Hightouch, Treasure Data CDP, Braze, Meta Business Manager',
            'Customer 360 unification and consent management'
          ],
          tags: ['GTM Server-Side', 'Segment', 'Hightouch', 'Treasure Data', 'Braze', 'Customer 360'],
          links: []
        },
        {
          id: 'skills-governance',
          label: 'Governance',
          icon: '🛡️',
          sub: 'GDPR • Docs',
          offsetDeg: 18,
          badge: 'SKILLS • GOVERNANCE & ENABLEMENT',
          title: 'Governance & Enablement',
          subtitle: 'Compliant Data Flows & Cross-Team Clarity',
          body:
            'Aligning legal, marketing, and engineering teams around privacy-compliant tracking and clear documentation.',
          bullets: [
            'GDPR- and CCPA-aligned data governance and 100% consent-signal reliability',
            'Technical documentation and standardised cross-team Jira workflows (-50% cycle time)',
            'Stakeholder training on analytics and campaign measurement'
          ],
          tags: ['GDPR', 'CCPA', 'Data Governance', 'Documentation', 'Stakeholder Training'],
          links: []
        },
        {
          id: 'skills-ai',
          label: 'AI & Code',
          icon: '🤖',
          sub: 'Python • MCP',
          offsetDeg: 36,
          badge: 'SKILLS • SUPPORTING & AI WORKFLOWS',
          title: 'AI & Engineering',
          subtitle: 'Automating QA, Implementation & Deployment',
          body:
            'Using code and custom AI tooling to eliminate repetitive tracking QA and accelerate engineering delivery.',
          bullets: [
            'Custom MCP servers and AI-powered workflows (-80% QA & deploy time)',
            'Python for data & automation scripts',
            'NestJS & RabbitMQ backend microservices experience'
          ],
          tags: ['AI Workflows', 'Custom MCP Servers', 'Python', 'NestJS', 'RabbitMQ'],
          links: []
        }
      ]
    },
    {
      id: 'principles',
      label: 'Principles',
      icon: '🧭',
      sub: '4 Beliefs',
      angleDeg: -165,
      color: '#f59e0b',
      badge: 'PRINCIPLES • HOW I LIVE & WORK',
      title: 'Core Principles',
      subtitle: 'What Grounds My Character & Work',
      body:
        'Strong execution starts with strong character — keeping faith at the center, valuing everyone’s time, learning fast through iteration, and always being there to help.',
      bullets: [
        'God is My Priority — trust, integrity, and humility in all things',
        'Time is Valuable — punctuality, responsiveness, and respect for deadlines',
        'Learn, Fix, Improve — fast validated iterations over waiting for perfection',
        'Be There for Others — approachable support because we grow faster together'
      ],
      tags: ['Faith', 'Respect', 'Iteration', 'Helpfulness'],
      links: [],
      children: [
        {
          id: 'principle-god',
          label: 'God Priority',
          sub: 'Faith First',
          icon: '✝️',
          offsetDeg: -24,
          badge: 'PRINCIPLE 1 • FAITH & INTEGRITY',
          title: 'God is My Priority',
          subtitle: 'Trust, Humility & Purpose',
          body:
            'I bring my faith into every aspect of my life, including my work. I recognise that I am far from perfect and only human, but I trust that God is greater than my limitations. I strive to work with integrity, humility, and purpose.',
          bullets: [],
          tags: ['Faith', 'Humility', 'Integrity', 'Purpose'],
          links: []
        },
        {
          id: 'principle-time',
          label: 'Time Value',
          sub: 'Respect',
          icon: '⏳',
          offsetDeg: -8,
          badge: 'PRINCIPLE 2 • RESPECT & COMMITMENT',
          title: 'Time is Valuable',
          subtitle: 'Punctuality, Preparedness & Respect',
          body:
            'I respect my own time and, more importantly, other people\'s time. I believe time is one of our most valuable resources, so I aim to be punctual, prepared, responsive, and mindful of deadlines.',
          bullets: [],
          tags: ['Respect', 'Punctuality', 'Responsiveness', 'Deadlines'],
          links: []
        },
        {
          id: 'principle-improve',
          label: 'Learn, Fix',
          sub: 'Improve',
          icon: '⚡',
          offsetDeg: 8,
          badge: 'PRINCIPLE 3 • ITERATION & EXCELLENCE',
          title: 'Learn, Fix, Improve',
          subtitle: 'Fast Action & Continuous Improvement',
          body:
            'I believe in thinking quickly, acting quickly, and implementing solutions without unnecessary delays. I would rather iterate, identify issues, fix them, and improve continuously than wait for perfection. However, every iteration must be tested and validated.',
          bullets: [],
          tags: ['Fast Iteration', 'Continuous Improvement', 'Testing & QA', 'Bias for Action'],
          links: []
        },
        {
          id: 'principle-help',
          label: 'Be There',
          sub: 'For Others',
          icon: '🤝',
          offsetDeg: 24,
          badge: 'PRINCIPLE 4 • EMPATHY & SUPPORT',
          title: 'Be There for Others',
          subtitle: 'Approachable Support & Collective Growth',
          body:
            'I believe in being approachable and willing to help whenever I can. If someone needs support and I have the capacity to contribute, I will do my best to make myself available. I believe we grow faster when we help one another.',
          bullets: [],
          tags: ['Mentorship', 'Approachability', 'Collaboration', 'Community'],
          links: []
        }
      ]
    }
  ];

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
      const catBtn = createNodeButton(cat.id, cat.label, cat.sub, cat.icon, cat.color, pos1.x, pos1.y, true);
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

        const childBtn = createNodeButton(child.id, child.label, child.sub, child.icon, cat.color, pos2.x, pos2.y, false);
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

  function createNodeButton(id, label, sub, icon, color, x, y, isCategory) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `constellation-node ${isCategory ? 'is-category' : 'is-subnode'}`;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.setProperty('--node-color', color);
    btn.setAttribute('aria-label', `${label}${sub ? ` (${sub})` : ''}`);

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

  function init() {
    buildConstellation();
    setupEvents();
    updateCamera();
  }

  init();
})();
