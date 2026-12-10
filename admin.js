(() => {
  'use strict';

  const STORAGE_KEY = 'billysean_admin_gh_config';

  let data = null;
  let selection = { type: 'center', catIndex: -1, childIndex: -1 };

  // DOM
  const nodeTree = document.getElementById('node-tree');
  const editorKind = document.getElementById('editor-kind');
  const editorHeading = document.getElementById('editor-heading');
  const btnDeleteNode = document.getElementById('btn-delete-node');

  const orbitFields = document.getElementById('orbit-fields');
  const geometryFields = document.getElementById('geometry-fields');
  const colorField = document.getElementById('color-field');
  const angleField = document.getElementById('angle-field');
  const angleLabel = document.getElementById('f-angle-label');

  const fLabel = document.getElementById('f-label');
  const fSub = document.getElementById('f-sub');
  const fIcon = document.getElementById('f-icon');
  const fColor = document.getElementById('f-color');
  const fAngle = document.getElementById('f-angle');
  const fBadge = document.getElementById('f-badge');
  const fTitle = document.getElementById('f-title');
  const fSubtitle = document.getElementById('f-subtitle');
  const fBody = document.getElementById('f-body');
  const fBullets = document.getElementById('f-bullets');
  const fTags = document.getElementById('f-tags');
  const linksList = document.getElementById('links-list');
  const btnAddLink = document.getElementById('btn-add-link');

  const ghOwner = document.getElementById('gh-owner');
  const ghRepo = document.getElementById('gh-repo');
  const ghBranch = document.getElementById('gh-branch');
  const ghToken = document.getElementById('gh-token');
  const ghMessage = document.getElementById('gh-message');
  const btnPublish = document.getElementById('btn-publish');
  const btnClearToken = document.getElementById('btn-clear-token');
  const publishStatus = document.getElementById('publish-status');

  const btnDownload = document.getElementById('btn-download');
  const fileImport = document.getElementById('file-import');

  // =========================================================
  // HELPERS
  // =========================================================
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function setStatus(message, kind = 'info') {
    publishStatus.textContent = message;
    publishStatus.className = `status-banner is-${kind}`;
  }

  function loadGitHubConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved.owner) ghOwner.value = saved.owner;
      if (saved.repo) ghRepo.value = saved.repo;
      if (saved.branch) ghBranch.value = saved.branch;
      if (saved.token) ghToken.value = saved.token;
    } catch {
      // ignore storage errors
    }
  }

  function saveGitHubConfig() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          owner: ghOwner.value.trim(),
          repo: ghRepo.value.trim(),
          branch: ghBranch.value.trim(),
          token: ghToken.value.trim()
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  function getSelectedNode() {
    if (!data) return null;
    if (selection.type === 'center') return data.center;
    if (selection.type === 'category') return data.categories[selection.catIndex];
    if (selection.type === 'child') {
      return data.categories[selection.catIndex]?.children[selection.childIndex] || null;
    }
    return null;
  }

  // =========================================================
  // RENDER SIDEBAR TREE
  // =========================================================
  function renderTree() {
    nodeTree.innerHTML = '';

    const centerBtn = document.createElement('button');
    centerBtn.type = 'button';
    centerBtn.className = `tree-item${selection.type === 'center' ? ' is-selected' : ''}`;
    centerBtn.innerHTML = `<span class="tree-dot" style="background:${data.center.color || '#8b5cf6'}"></span><span>👤 ${escapeHtml(data.center.title || 'Profile')}</span>`;
    centerBtn.addEventListener('click', () => selectItem({ type: 'center', catIndex: -1, childIndex: -1 }));
    nodeTree.appendChild(centerBtn);

    data.categories.forEach((cat, ci) => {
      const group = document.createElement('div');
      group.className = 'tree-group';

      const catBtn = document.createElement('button');
      catBtn.type = 'button';
      const isCatSelected = selection.type === 'category' && selection.catIndex === ci;
      catBtn.className = `tree-item${isCatSelected ? ' is-selected' : ''}`;
      catBtn.innerHTML = `<span class="tree-dot" style="background:${cat.color}"></span><span>${escapeHtml(cat.icon || '')} ${escapeHtml(cat.label)}</span>`;
      catBtn.addEventListener('click', () => selectItem({ type: 'category', catIndex: ci, childIndex: -1 }));
      group.appendChild(catBtn);

      (cat.children || []).forEach((child, chi) => {
        const childBtn = document.createElement('button');
        childBtn.type = 'button';
        const isChildSelected =
          selection.type === 'child' && selection.catIndex === ci && selection.childIndex === chi;
        childBtn.className = `tree-item is-child${isChildSelected ? ' is-selected' : ''}`;
        childBtn.textContent = `${child.icon ? child.icon + ' ' : ''}${child.label}`;
        childBtn.addEventListener('click', () => selectItem({ type: 'child', catIndex: ci, childIndex: chi }));
        group.appendChild(childBtn);
      });

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'tree-item is-add';
      addBtn.textContent = `+ Add dot to ${cat.label}`;
      addBtn.addEventListener('click', () => addChildNode(ci));
      group.appendChild(addBtn);

      nodeTree.appendChild(group);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  // =========================================================
  // RENDER EDITOR FORM
  // =========================================================
  function selectItem(next) {
    selection = next;
    renderTree();
    renderForm();
  }

  function renderForm() {
    const node = getSelectedNode();
    if (!node) return;

    const isCenter = selection.type === 'center';
    const isCat = selection.type === 'category';
    const isChild = selection.type === 'child';

    editorKind.textContent = isCenter ? 'CENTER PROFILE' : isCat ? 'CATEGORY RING' : 'SUB-DOT';
    editorHeading.textContent = node.title || node.label || 'Untitled';
    btnDeleteNode.classList.toggle('hidden', !isChild);

    orbitFields.classList.toggle('hidden', isCenter);
    geometryFields.classList.toggle('hidden', false);
    colorField.classList.toggle('hidden', isChild);
    angleField.classList.toggle('hidden', isCenter);

    if (!isCenter) {
      fLabel.value = node.label || '';
      fSub.value = node.sub || '';
      fIcon.value = node.logo || node.icon || '';
    }

    if (!isChild) {
      fColor.value = node.color || '#8b5cf6';
    }

    if (isCat) {
      angleLabel.textContent = 'Orbit Angle (degrees)';
      fAngle.value = node.angleDeg ?? 0;
    } else if (isChild) {
      angleLabel.textContent = 'Offset Angle from Category (degrees)';
      fAngle.value = node.offsetDeg ?? 0;
    }

    fBadge.value = node.badge || '';
    fTitle.value = node.title || '';
    fSubtitle.value = node.subtitle || '';
    fBody.value = node.body || '';
    fBullets.value = (node.bullets || []).join('\n');
    fTags.value = (node.tags || []).join(', ');

    renderLinks(node);
  }

  function renderLinks(node) {
    linksList.innerHTML = '';
    const links = node.links || [];
    links.forEach((link, idx) => {
      const row = document.createElement('div');
      row.className = 'link-row';

      const labelInput = document.createElement('input');
      labelInput.type = 'text';
      labelInput.placeholder = 'Button label';
      labelInput.value = link.label || '';
      labelInput.addEventListener('input', () => {
        link.label = labelInput.value;
      });

      const hrefInput = document.createElement('input');
      hrefInput.type = 'text';
      hrefInput.placeholder = 'https://... or Billy-Sean-TJ-CV.pdf';
      hrefInput.value = link.href || '';
      hrefInput.addEventListener('input', () => {
        link.href = hrefInput.value;
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-danger btn-sm';
      removeBtn.textContent = '×';
      removeBtn.setAttribute('aria-label', 'Remove link');
      removeBtn.addEventListener('click', () => {
        node.links.splice(idx, 1);
        renderLinks(node);
      });

      const flags = document.createElement('div');
      flags.className = 'link-flags';

      const primaryLbl = createCheckbox('Primary button', Boolean(link.primary), (checked) => {
        link.primary = checked;
      });
      const externalLbl = createCheckbox('Open in new tab', Boolean(link.external), (checked) => {
        link.external = checked;
      });
      const downloadLbl = createCheckbox('Download file', Boolean(link.download), (checked) => {
        if (checked) {
          link.download = link.href ? link.href.split('/').pop() : 'file.pdf';
        } else {
          delete link.download;
        }
      });

      flags.append(primaryLbl, externalLbl, downloadLbl);
      row.append(labelInput, hrefInput, removeBtn, flags);
      linksList.appendChild(row);
    });
  }

  function createCheckbox(text, checked, onChange) {
    const lbl = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = checked;
    cb.addEventListener('change', () => onChange(cb.checked));
    lbl.append(cb, document.createTextNode(text));
    return lbl;
  }

  // =========================================================
  // MUTATIONS (LIVE BINDING)
  // =========================================================
  function bindFormEvents() {
    fLabel.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node || selection.type === 'center') return;
      node.label = fLabel.value;
      renderTree();
    });

    fSub.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node || selection.type === 'center') return;
      node.sub = fSub.value;
    });

    fIcon.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node || selection.type === 'center') return;
      const val = fIcon.value.trim();
      if (/\.(png|jpe?g|svg|webp)$/i.test(val) || val.startsWith('http') || val.startsWith('assets/')) {
        node.logo = val;
        delete node.icon;
      } else if (val) {
        node.icon = val;
        delete node.logo;
      } else {
        delete node.icon;
        delete node.logo;
      }
      renderTree();
    });

    fColor.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node || selection.type === 'child') return;
      node.color = fColor.value;
      renderTree();
    });

    fAngle.addEventListener('input', () => {
      const node = getSelectedNode();
      const val = Number(fAngle.value);
      if (!node || Number.isNaN(val)) return;
      if (selection.type === 'category') node.angleDeg = val;
      if (selection.type === 'child') node.offsetDeg = val;
    });

    fBadge.addEventListener('input', () => {
      const node = getSelectedNode();
      if (node) node.badge = fBadge.value;
    });

    fTitle.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node) return;
      node.title = fTitle.value;
      editorHeading.textContent = node.title || node.label || 'Untitled';
      if (selection.type === 'center') renderTree();
    });

    fSubtitle.addEventListener('input', () => {
      const node = getSelectedNode();
      if (node) node.subtitle = fSubtitle.value;
    });

    fBody.addEventListener('input', () => {
      const node = getSelectedNode();
      if (node) node.body = fBody.value;
    });

    fBullets.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node) return;
      node.bullets = fBullets.value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    });

    fTags.addEventListener('input', () => {
      const node = getSelectedNode();
      if (!node) return;
      node.tags = fTags.value
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
    });

    btnAddLink.addEventListener('click', () => {
      const node = getSelectedNode();
      if (!node) return;
      if (!Array.isArray(node.links)) node.links = [];
      node.links.push({ label: 'Visit Link ↗', href: 'https://', primary: false, external: true });
      renderLinks(node);
    });

    btnDeleteNode.addEventListener('click', () => {
      if (selection.type !== 'child') return;
      const cat = data.categories[selection.catIndex];
      const child = cat.children[selection.childIndex];
      if (!confirm(`Delete "${child.title || child.label}"?`)) return;
      cat.children.splice(selection.childIndex, 1);
      selectItem({ type: 'category', catIndex: selection.catIndex, childIndex: -1 });
    });
  }

  function addChildNode(catIndex) {
    const cat = data.categories[catIndex];
    if (!Array.isArray(cat.children)) cat.children = [];
    const lastOffset = cat.children.length > 0 ? cat.children[cat.children.length - 1].offsetDeg || 0 : -20;
    const newNode = {
      id: `${cat.id}-${Date.now()}`,
      label: 'New Dot',
      sub: 'Subtitle',
      icon: '✨',
      offsetDeg: lastOffset + 18,
      badge: `${cat.label.toUpperCase()} • NEW`,
      title: 'New Item',
      subtitle: '',
      body: 'Add a brief description here.',
      bullets: [],
      tags: [],
      links: []
    };
    cat.children.push(newNode);
    selectItem({ type: 'child', catIndex, childIndex: cat.children.length - 1 });
  }

  // =========================================================
  // GITHUB DIRECT PUBLISH + IMPORT / EXPORT
  // =========================================================
  async function publishToGitHub() {
    saveGitHubConfig();
    const owner = ghOwner.value.trim();
    const repo = ghRepo.value.trim();
    const branch = ghBranch.value.trim() || 'main';
    const token = ghToken.value.trim();
    const message = ghMessage.value.trim() || 'Update portfolio content via admin';

    if (!owner || !repo || !token) {
      setStatus('Please enter your GitHub username, repository, and Fine-Grained Token.', 'error');
      return;
    }

    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/content.json`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    btnPublish.disabled = true;
    setStatus('Fetching current content.json SHA from GitHub...', 'info');

    try {
      let sha = undefined;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      } else if (getRes.status !== 404) {
        const errBody = await getRes.json().catch(() => ({}));
        throw new Error(errBody.message || `GitHub GET failed (${getRes.status})`);
      }

      setStatus('Committing updated content.json...', 'info');
      const jsonText = `${JSON.stringify(data, null, 2)}\n`;
      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message,
          content: utf8ToBase64(jsonText),
          branch,
          ...(sha ? { sha } : {})
        })
      });

      const putBody = await putRes.json().catch(() => ({}));
      if (!putRes.ok) {
        throw new Error(putBody.message || `GitHub PUT failed (${putRes.status})`);
      }

      const shortSha = putBody.commit?.sha ? putBody.commit.sha.slice(0, 7) : 'committed';
      setStatus(
        `✅ Published (${shortSha})! GitHub Pages will reflect your changes at https://${owner}.github.io/ in ~30–60 seconds.`,
        'success'
      );
    } catch (err) {
      setStatus(`Publish failed: ${err.message}`, 'error');
    } finally {
      btnPublish.disabled = false;
    }
  }

  function downloadJson() {
    const jsonText = `${JSON.stringify(data, null, 2)}\n`;
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'content.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Downloaded content.json — replace the file in your repo and git push.', 'info');
  }

  function importJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed.center || !Array.isArray(parsed.categories)) {
          throw new Error('JSON must contain "center" and "categories" array.');
        }
        data = parsed;
        selectItem({ type: 'center', catIndex: -1, childIndex: -1 });
        setStatus('Imported content.json successfully.', 'success');
      } catch (err) {
        setStatus(`Import failed: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  // =========================================================
  // INIT
  // =========================================================
  async function init() {
    loadGitHubConfig();
    bindFormEvents();

    [ghOwner, ghRepo, ghBranch, ghToken].forEach((el) => {
      el.addEventListener('change', saveGitHubConfig);
    });

    btnPublish.addEventListener('click', publishToGitHub);
    btnClearToken.addEventListener('click', () => {
      ghToken.value = '';
      saveGitHubConfig();
      setStatus('Cleared saved GitHub token from this browser.', 'info');
    });

    btnDownload.addEventListener('click', downloadJson);
    fileImport.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importJson(file);
      fileImport.value = '';
    });

    try {
      const res = await fetch('content.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
      selectItem({ type: 'center', catIndex: -1, childIndex: -1 });
    } catch (err) {
      setStatus(`Could not load content.json (${err.message}). Make sure you are running via a local server or GitHub Pages.`, 'error');
    }
  }

  init();
})();
