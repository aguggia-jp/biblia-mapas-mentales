
// ============================================================
// DATA: ~100 NODES FOR HEBREWS CONSTELLATION MAP
// ============================================================

// ============================================================
// LAYOUT HELPER: cálculo automático de posición de nodos.
// Elimina solapamientos manuales. Para nuevos libros, las
// posiciones pueden omitirse y calcularse con nodePosition().
// ============================================================
// Canvas: 2600x1810. 9 grupos (3x3).
// Cada cluster: 4 columnas x 2 filas = 8 nodos máx.
// Cluster grid:
//   row 0: y_base=80    (clusters 0,1,2)
//   row 1: y_base=600   (clusters 3,4,5)
//   row 2: y_base=1140  (clusters 6,7,8)
//   col 0: x_base=80    (clusters 0,3,6)
//   col 1: x_base=1000  (clusters 1,4,7)
//   col 2: x_base=1920  (clusters 2,5,8)
// Dentro del cluster:
//   posInCluster 0..3: fila 1, columnas 0..3 (dx=230)
//   posInCluster 4..7: fila 2, columnas 0..3 (dy=120)
function nodePosition(clusterIdx, posInCluster) {
  const row = Math.floor(clusterIdx / 3);
  const col = clusterIdx % 3;
  const baseX = [80, 1000, 1920][col];
  const baseY = [80, 600, 1140][row];
  const innerCol = posInCluster % 4;
  const innerRow = Math.floor(posInCluster / 4);
  return {
    x: baseX + innerCol * 230,
    y: baseY + innerRow * 120
  };
}


// ============================================================
// CONNECTIONS: typological / theological relationships
// ============================================================

// ============================================================
// LAYOUT & RENDER
// ============================================================
const NODE_W = 180;
const NODE_H = 56;
const nodesLayer = document.getElementById('nodesLayer');
const arrowsLayer = document.getElementById('arrowsLayer');
const nodeMap = Object.fromEntries(NODES.map(n => [n.id, n]));
const nodePositions = {};

// Render nodes
NODES.forEach(node => {
  const pos = { x: node.x, y: node.y, right: node.x + NODE_W, bottom: node.y + NODE_H, cy: node.y + NODE_H/2, cx: node.x + NODE_W/2 };
  nodePositions[node.id] = pos;

  const el = document.createElement('div');
  el.className = `node ${node.cat}`;
  el.style.left = node.x + 'px';
  el.style.top = node.y + 'px';
  el.dataset.id = node.id;
  el.dataset.cat = node.cat;
  el.dataset.search = (node.title + ' ' + node.ref ).toLowerCase();
  el.innerHTML = `
    <h3>${node.title}</h3>
    <div class="ref">${node.ref}</div>
    
  `;
  el.addEventListener('click', () => showNodeDetails(node));
  el.addEventListener('mouseenter', () => highlightConnections(node.id, true));
  el.addEventListener('mouseleave', () => highlightConnections(node.id, false));
  nodesLayer.appendChild(el);
});

// Render arrows
const CAT_COLOR = {
  at: '#e0a862', cristo: '#ff5c5c', iglesia: '#3ddc84', pacto: '#58a6ff', esperanza: '#b87cff'
};

function getGradient(from, to) {
  const fromCat = nodeMap[from].cat;
  const toCat = nodeMap[to].cat;
  if (fromCat === toCat) {
    return CAT_COLOR[fromCat];
  }
  const key = [fromCat, toCat].sort().join('-');
  const map = {
    'at-cristo': 'grad-at-cristo',
    'cristo-iglesia': 'grad-cristo-iglesia',
    'at-pacto': 'grad-at-pacto',
    'cristo-pacto': 'grad-pacto-cristo',
    'cristo-esperanza': 'grad-cristo-esperanza',
    'esperanza-iglesia': 'grad-iglesia-esperanza',
    'at-iglesia': 'grad-at-cristo',
    'at-esperanza': 'grad-cristo-esperanza',
    'iglesia-pacto': 'grad-pacto-cristo',
    'pacto-esperanza': 'grad-cristo-esperanza'
  };
  return map[key] ? `url(#${map[key]})` : CAT_COLOR[toCat];
}

CONNECTIONS.forEach(([from, to]) => {
  const p1 = nodePositions[from];
  const p2 = nodePositions[to];
  if (!p1 || !p2) return;

  // Determine start/end points based on relative position
  let startX, startY, endX, endY;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const adx = Math.abs(dx);
  const ady = Math.abs(dy);

  if (adx > ady) {
    // Horizontal-ish: use right/left
    if (dx > 0) {
      startX = p1.right; endX = p2.x;
    } else {
      startX = p1.x; endX = p2.right;
    }
    startY = p1.cy; endY = p2.cy;
  } else {
    // Vertical-ish: use top/bottom
    if (dy > 0) {
      startY = p1.bottom; endY = p2.y;
    } else {
      startY = p1.y; endY = p2.bottom;
    }
    startX = p1.cx; endX = p2.cx;
  }

  endX = Math.max(2, endX - 4);
  endY = Math.max(2, endY - 4);

  // Bezier control points
  const cdx = endX - startX;
  const cdy = endY - startY;
  const cp1x = startX + cdx * 0.4;
  const cp1y = startY + (ady > adx ? cdy * 0.3 : 0);
  const cp2x = endX - cdx * 0.4;
  const cp2y = endY - (ady > adx ? cdy * 0.3 : 0);

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`);
  const grad = getGradient(from, to);
  path.setAttribute('stroke', grad);
  path.setAttribute('class', 'arrow-path');
  path.setAttribute('fill', 'none');
  path.dataset.from = from;
  path.dataset.to = to;
  arrowsLayer.appendChild(path);
});

// ============================================================
// HIGHLIGHT
// ============================================================
function highlightConnections(nodeId, on) {
  const connected = new Set([nodeId]);
  document.querySelectorAll('.arrow-path').forEach(p => {
    const isConn = p.dataset.from === nodeId || p.dataset.to === nodeId;
    if (isConn) {
      p.classList.toggle('highlighted', on);
      connected.add(p.dataset.from);
      connected.add(p.dataset.to);
    } else {
      p.classList.toggle('dimmed', on);
    }
  });
  document.querySelectorAll('.node').forEach(n => {
    if (on) {
      if (connected.has(n.dataset.id)) {
        if (n.dataset.id !== nodeId) n.classList.add('active');
        n.classList.remove('dimmed');
      } else {
        n.classList.add('dimmed');
      }
    } else {
      n.classList.remove('active', 'dimmed');
    }
  });
}

// ============================================================
// MODAL
// ============================================================
const modal = document.getElementById('modal');
const modalCatTag = document.getElementById('modalCatTag');
const modalTitle = document.getElementById('modalTitle');
const modalRef = document.getElementById('modalRef');
const modalBody = document.getElementById('modalBody');
const modalContent = document.querySelector('.modal-content');

const CAT_LABELS = {
  at: 'AT · Sombra',
  cristo: 'Cristo · Cumplimiento',
  iglesia: 'Iglesia · Participación',
  pacto: 'Pactos / Promesas',
  esperanza: 'Adoración / Escatología'
};

function showNodeDetails(node) {
  modalCatTag.className = `modal-cat-tag ${node.cat}`;
  modalCatTag.textContent = CAT_LABELS[node.cat];
  modalTitle.textContent = node.title;
  modalRef.textContent = node.ref;

  const versesHtml = node.verses.map(v => `
    <div class="verse-block">
      <div class="verse-block-header">
        <span class="verse-ref">${v.ref}</span>
      </div>
      <div class="verse-text">"${v.text}"</div>
    </div>
  `).join('');

  const commentHtml = `
    <div class="comment-block">
      <span class="comment-author">${node.comment.author}</span>
      <p class="comment-text">${node.comment.text}</p>
    </div>
  `;

  // Find related nodes via connections (grouped by cluster)
  const related = new Set();
  CONNECTIONS.forEach(([a, b]) => {
    if (a === node.id) related.add(b);
    if (b === node.id) related.add(a);
  });
  const relatedNodes = [...related].map(id => nodeMap[id]).filter(Boolean);

  // Determine current cluster (by canvas position)
  function _clusterIdx(n) {
    if (!n) return -1;
    let row, col;
    if (n.y < 550) row = 0;
    else if (n.y < 1090) row = 1;
    else row = 2;
    if (n.x < 1000) col = 0;
    else if (n.x < 1920) col = 1;
    else col = 2;
    return row * 3 + col;
  }
  const currentCluster = _clusterIdx(node);
  const inCluster = relatedNodes.filter(n => _clusterIdx(n) === currentCluster);
  const otherClusters = relatedNodes.filter(n => _clusterIdx(n) !== currentCluster);

  function _renderChips(arr) {
    return arr.map(n => {
      const cIdx = _clusterIdx(n) + 1;
      const refShort = (n.ref || '').replace(/^([0-9]+ )?[A-Za-z]+\\s+/, '').replace(/^\\(([^)]+)\\)$/, '$1');
      return `<button class="related-chip cat-${n.cat}" data-id="${n.id}">
        <span class="chip-title">${n.title}</span>
        <span class="chip-meta">
          <span class="chip-cluster">${cIdx}</span>
          <span>${n.ref || ''}</span>
        </span>
      </button>`;
    }).join('');
  }

  let relatedHtml = '';
  if (relatedNodes.length > 0) {
    relatedHtml = '<div class="related-section">' +
      '<div class="related-header">🔗 Estudios relacionados (' + relatedNodes.length + ')</div>';
    if (inCluster.length > 0) {
      relatedHtml += '<div class="related-group">' +
        '<div class="related-group-title"><span class="group-dot"></span>En este grupo (' + inCluster.length + ')</div>' +
        '<div class="related-list">' + _renderChips(inCluster) + '</div>' +
      '</div>';
    }
    if (otherClusters.length > 0) {
      relatedHtml += '<div class="related-group">' +
        '<div class="related-group-title"><span class="group-dot"></span>En otros grupos (' + otherClusters.length + ')</div>' +
        '<div class="related-list">' + _renderChips(otherClusters) + '</div>' +
      '</div>';
    }
    relatedHtml += '</div>';
  }

  modalBody.innerHTML = versesHtml + commentHtml + relatedHtml;

  // Bind chip clicks
  modalBody.querySelectorAll('.related-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = nodeMap[btn.dataset.id];
      if (target) {
        showNodeDetails(target);
        centerOnNode(target.id);
      }
    });
  });

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';

  const colorMap = {
    at: 'var(--at)', cristo: 'var(--cristo)', iglesia: 'var(--iglesia)',
    pacto: 'var(--pacto)', esperanza: 'var(--esperanza)'
  };
  modalContent.style.borderTopColor = colorMap[node.cat];
}

function closeModal() {
  modal.classList.remove('show');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeHelp();
  }
});

// ============================================================
// HELP PANEL
// ============================================================
const helpPanel = document.getElementById('helpPanel');
document.getElementById('helpBtn').addEventListener('click', () => helpPanel.classList.add('show'));
function closeHelp() { helpPanel.classList.remove('show'); }

// ============================================================
// LEGEND TOGGLE (mobile)
// On mobile, the legend is hidden by default and shown via a
// floating button (bottom-left). Tapping it opens the legend as
// an overlay with a backdrop, so it doesn't overlap with content.
// ============================================================
const legendToggle = document.getElementById('legendToggle');
const legendPanel = document.getElementById('legendPanel');
const legendBackdrop = document.getElementById('legendBackdrop');

function toggleMobileLegend(forceState) {
  const willOpen = typeof forceState === 'boolean'
    ? forceState
    : !legendPanel.classList.contains('mobile-open');
  legendPanel.classList.toggle('mobile-open', willOpen);
  legendToggle.classList.toggle('active', willOpen);
  legendBackdrop.classList.toggle('show', willOpen);
}

legendToggle.addEventListener('click', () => toggleMobileLegend());
legendBackdrop.addEventListener('click', () => toggleMobileLegend(false));

// Close legend when resizing to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    legendPanel.classList.remove('mobile-open');
    legendToggle.classList.remove('active');
    legendBackdrop.classList.remove('show');
  }
});

// ============================================================
// SEARCH & FILTER
// ============================================================
const searchInput = document.getElementById('searchInput');
const filterPills = document.getElementById('filterPills');
const statsEl = document.getElementById('stats');
let activeCat = 'all';
let activeQuery = '';

function applyFilter() {
  let visible = 0;
  document.querySelectorAll('.node').forEach(n => {
    const id = n.dataset.id;
    const node = nodeMap[id];
    const catOk = activeCat === 'all' || node.cat === activeCat;
    const queryOk = !activeQuery || n.dataset.search.includes(activeQuery);
    if (catOk && queryOk) {
      n.classList.remove('hidden');
      visible++;
    } else {
      n.classList.add('hidden');
    }
  });
  statsEl.innerHTML = `<b>${visible}</b> estudios visibles`;
  // Also dim arrows connected to hidden nodes
  document.querySelectorAll('.arrow-path').forEach(p => {
    const fromNode = document.querySelector(`.node[data-id="${p.dataset.from}"]`);
    const toNode = document.querySelector(`.node[data-id="${p.dataset.to}"]`);
    const visible = fromNode && !fromNode.classList.contains('hidden') && toNode && !toNode.classList.contains('hidden');
    p.style.display = visible ? '' : 'none';
  });
}

searchInput.addEventListener('input', e => {
  activeQuery = e.target.value.toLowerCase().trim();
  applyFilter();
});

filterPills.addEventListener('click', e => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  filterPills.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  activeCat = btn.dataset.cat;
  applyFilter();
});

// ============================================================
// ZOOM & PAN (with pinch-to-zoom touch support)
// ============================================================
const viewport = document.getElementById('viewport');
const canvas = document.getElementById('canvas');
const zoomLevelEl = document.getElementById('zoomLevel');
let zoom = 1;
let panX = 0;
let panY = 0;

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 3.5;

function applyTransform() {
  canvas.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
  zoomLevelEl.textContent = Math.round(zoom * 100) + '%';
}

// Wheel zoom (desktop)
viewport.addEventListener('wheel', e => {
  e.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  const oldZoom = zoom;
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom * delta));
  const zoomRatio = zoom / oldZoom;
  panX = mouseX - (mouseX - panX) * zoomRatio;
  panY = mouseY - (mouseY - panY) * zoomRatio;
  applyTransform();
}, { passive: false });

// Mouse drag-pan (desktop)
let isPanning = false;
let panStart = { x: 0, y: 0 };
let panOrigin = { x: 0, y: 0 };

viewport.addEventListener('mousedown', e => {
  if (e.target.closest('.node')) return;
  isPanning = true;
  panStart = { x: e.clientX, y: e.clientY };
  panOrigin = { x: panX, y: panY };
  viewport.classList.add('panning');
  canvas.classList.add('no-transition');
});

document.addEventListener('mousemove', e => {
  if (!isPanning) return;
  panX = panOrigin.x + (e.clientX - panStart.x);
  panY = panOrigin.y + (e.clientY - panStart.y);
  applyTransform();
});

document.addEventListener('mouseup', () => {
  isPanning = false;
  viewport.classList.remove('panning');
  canvas.classList.remove('no-transition');
});

document.getElementById('zoomIn').addEventListener('click', () => {
  zoom = Math.min(MAX_ZOOM, zoom * 1.2);
  applyTransform();
});
document.getElementById('zoomOut').addEventListener('click', () => {
  zoom = Math.max(MIN_ZOOM, zoom / 1.2);
  applyTransform();
});
document.getElementById('zoomReset').addEventListener('click', () => {
  fitToViewport();
});

// ============================================================
// TOUCH: pinch-to-zoom (2 fingers) + pan (1 finger)
// ============================================================
let touchState = null;
// touchState schema:
// {
//   mode: 'pan' | 'pinch' | null,
//   startPanX, startPanY: pan when gesture started (pan mode)
//   startTouches: [{x,y}, {x,y}] initial touches
//   startDist: initial distance between 2 fingers
//   startMid: initial midpoint (for pinch zoom centering)
//   startZoom: initial zoom (pinch mode)
//   startPanX, startPanY: initial pan (pinch mode)
// }

viewport.addEventListener('touchstart', e => {
  // Don't hijack touches on UI buttons (zoom, legend toggle) or node cards
  if (e.target.closest('.zoom-btn, .zoom-level, .legend-toggle, .legend-panel, .modal, .help-panel, .topbar')) return;
  // Allow touches on nodes for click (don't pan), but still start tracking
  if (e.target.closest('.node')) {
    return; // let the click event handle node taps
  }

  if (e.touches.length === 1) {
    touchState = {
      mode: 'pan',
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      startPanX: panX,
      startPanY: panY
    };
    canvas.classList.add('no-transition');
  } else if (e.touches.length === 2) {
    const t1 = e.touches[0];
    const t2 = e.touches[1];
    const dx = t2.clientX - t1.clientX;
    const dy = t2.clientY - t1.clientY;
    const dist = Math.hypot(dx, dy);
    touchState = {
      mode: 'pinch',
      startDist: dist,
      startZoom: zoom,
      startMidX: (t1.clientX + t2.clientX) / 2,
      startMidY: (t1.clientY + t2.clientY) / 2,
      startPanX: panX,
      startPanY: panY
    };
    canvas.classList.add('no-transition');
  }
}, { passive: true });

viewport.addEventListener('touchmove', e => {
  if (!touchState) return;

  if (touchState.mode === 'pan' && e.touches.length === 1) {
    e.preventDefault();
    panX = touchState.startPanX + (e.touches[0].clientX - touchState.startX);
    panY = touchState.startPanY + (e.touches[0].clientY - touchState.startY);
    applyTransform();
  } else if (touchState.mode === 'pinch' && e.touches.length === 2) {
    e.preventDefault();
    const t1 = e.touches[0];
    const t2 = e.touches[1];
    const dx = t2.clientX - t1.clientX;
    const dy = t2.clientY - t1.clientY;
    const newDist = Math.hypot(dx, dy);
    const newMidX = (t1.clientX + t2.clientX) / 2;
    const newMidY = (t1.clientY + t2.clientY) / 2;

    // Scale factor based on distance change
    const scaleFactor = newDist / Math.max(1, touchState.startDist);
    const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, touchState.startZoom * scaleFactor));

    // Get viewport rect to convert client coords to local coords
    const rect = viewport.getBoundingClientRect();
    const localStartMidX = touchState.startMidX - rect.left;
    const localStartMidY = touchState.startMidY - rect.top;
    const localNewMidX = newMidX - rect.left;
    const localNewMidY = newMidY - rect.top;

    // The point under the midpoint should stay roughly stable.
    // Formula: a point (canvasX, canvasY) on canvas maps to screen as:
    //   screenX = panX + canvasX * zoom
    // At start: localStartMidX = startPanX + canvasX * startZoom
    //   => canvasX = (localStartMidX - startPanX) / startZoom
    // At end (new pan with new zoom): localNewMidX = newPanX + canvasX * newZoom
    //   => newPanX = localNewMidX - canvasX * newZoom
    const canvasX = (localStartMidX - touchState.startPanX) / Math.max(0.01, touchState.startZoom);
    const canvasY = (localStartMidY - touchState.startPanY) / Math.max(0.01, touchState.startZoom);
    panX = localNewMidX - canvasX * newZoom;
    panY = localNewMidY - canvasY * newZoom;
    zoom = newZoom;

    applyTransform();
  }
}, { passive: false });

viewport.addEventListener('touchend', e => {
  // If touches drop to 0, end gesture. If drops to 1, switch to pan mode from current position
  if (e.touches.length === 0) {
    touchState = null;
    canvas.classList.remove('no-transition');
  } else if (e.touches.length === 1 && touchState && touchState.mode === 'pinch') {
    // Transition from pinch to pan
    touchState = {
      mode: 'pan',
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      startPanX: panX,
      startPanY: panY
    };
  }
});

viewport.addEventListener('touchcancel', () => {
  touchState = null;
  canvas.classList.remove('no-transition');
});

// Prevent the browser from doing its own pinch-zoom / double-tap zoom
// on the canvas area (we want our custom gesture to handle it).
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('gesturechange', e => e.preventDefault());
document.addEventListener('dblclick', e => {
  if (e.target.closest('.viewport, .canvas, .node')) e.preventDefault();
});

// ============================================================
// fitToViewport: smart initial fit (fits all clusters or current)
// ============================================================
function fitToViewport() {
  const vpRect = viewport.getBoundingClientRect();
  if (vpRect.height < 50) {
    setTimeout(fitToViewport, 50);
    return;
  }
  // Canvas is 2400x1700. Fit it inside the viewport.
  const canvasW = 2600;
  const canvasH = 1810;
  const scaleX = vpRect.width / canvasW;
  const scaleY = vpRect.height / canvasH;
  zoom = Math.max(MIN_ZOOM, Math.min(scaleX, scaleY) * 0.95);
  // Center
  panX = (vpRect.width - canvasW * zoom) / 2;
  panY = (vpRect.height - canvasH * zoom) / 2;
  applyTransform();
}

// Center on a node (used when clicking cross-refs)
function centerOnNode(nodeId) {
  const pos = nodePositions[nodeId];
  if (!pos) return;
  const vpRect = viewport.getBoundingClientRect();
  // Use a zoom that's comfortable on mobile: enough to see the node clearly
  // and 1-2 related neighbors
  const isMobile = vpRect.width < 768;
  zoom = isMobile ? 1.1 : 1.4;
  panX = vpRect.width / 2 - (pos.x + NODE_W/2) * zoom;
  panY = vpRect.height / 2 - (pos.y + NODE_H/2) * zoom;
  applyTransform();

  const el = document.querySelector(`.node[data-id="${nodeId}"]`);
  if (el) {
    el.classList.add('active');
    setTimeout(() => el.classList.remove('active'), 1500);
  }
}

// ============================================================
// INIT
// ============================================================
applyFilter();

// Smart initial view: on mobile, focus on the first cluster (top-left)
// so the user sees 1 cluster with comfortable zoom; on desktop, fit the whole canvas.
function initInitialView() {
  const vpRect = viewport.getBoundingClientRect();
  if (vpRect.height < 50) {
    setTimeout(initInitialView, 50);
    return;
  }
  const isMobile = vpRect.width < 768;
  if (isMobile) {
    // On mobile: zoom in enough to read the first cluster (Cristología celestial)
    // Cluster 1 occupies roughly x:80-680, y:80-350 in canvas coords
    // Pick a zoom that shows the cluster comfortably
    const clusterW = 600;
    const clusterH = 270;
    const scaleX = vpRect.width / clusterW;
    const scaleY = vpRect.height / clusterH;
    zoom = Math.max(0.5, Math.min(scaleX, scaleY) * 0.9);
    // Center cluster 1 in viewport
    const clusterCenterX = 380.0;
    const clusterCenterY = 215.0;
    panX = vpRect.width / 2 - clusterCenterX * zoom;
    panY = vpRect.height / 2 - clusterCenterY * zoom;
    applyTransform();
  } else {
    // On desktop: fit whole canvas
    fitToViewport();
  }
}
requestAnimationFrame(() => {
  requestAnimationFrame(initInitialView);
});

// ============================================================
// PWA: Service Worker registration (for offline use)
// Only works when served over HTTPS or from localhost.
// Silently skips on file:// — the app still works as a normal web page.
// ============================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('[PWA] Service Worker registrado:', reg.scope))
      .catch(err => console.warn('[PWA] No se pudo registrar el SW:', err.message));
  });
}

// PWA: detect iOS standalone mode and adjust UI
if (window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches) {
  document.documentElement.classList.add('standalone-mode');
}


// ============================================================
// MOBILE LIST VIEW + CLUSTER MENU
// ============================================================
const mobileListView = document.getElementById('mobileListView');
const clusterMenuBtn = document.getElementById('clusterMenuBtn');
const clusterMenuPanel = document.getElementById('clusterMenuPanel');
const clusterMenuBackdrop = document.getElementById('clusterMenuBackdrop');
const clusterMenuList = document.getElementById('clusterMenuList');

// Build the mobile list view (group nodes by cluster, sorted by position)
function buildMobileListView() {
  if (!mobileListView) return;
  // Get cluster labels from the existing .cluster divs
  const clusterDivs = Array.from(document.querySelectorAll('.cluster'));
  const clusters = clusterDivs.map((d, i) => ({
    label: d.textContent.trim(),
    x: parseInt(d.style.left) || 0,
    y: parseInt(d.style.top) || 0
  }));
  // Sort clusters by position (top to bottom, left to right)
  clusters.sort((a, b) => a.y - b.y || a.x - b.x);

  // Get all nodes and group them by their nearest cluster
  const allNodes = Array.from(document.querySelectorAll('.node:not(.hidden)'));
  const nodesByCluster = {};
  allNodes.forEach(n => {
    const nodeData = nodeMap[n.dataset.id];
    if (!nodeData) return;
    const nx = nodeData.x;
    const ny = nodeData.y;
    // Find nearest cluster
    let nearestCluster = null;
    let nearestDist = Infinity;
    clusters.forEach((c, idx) => {
      const dx = nx - c.x;
      const dy = ny - c.y - 30; // cluster label is offset by -30
      const dist = Math.hypot(dx, dy);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestCluster = idx;
      }
    });
    if (nearestCluster !== null) {
      if (!nodesByCluster[nearestCluster]) nodesByCluster[nearestCluster] = [];
      nodesByCluster[nearestCluster].push(nodeData);
    }
  });

  // Sort nodes within each cluster by y, then x
  Object.keys(nodesByCluster).forEach(k => {
    nodesByCluster[k].sort((a, b) => a.y - b.y || a.x - b.x);
  });

  // Build HTML
  let html = '';
  clusters.forEach((cluster, idx) => {
    const nodes = nodesByCluster[idx] || [];
    if (nodes.length === 0) return;
    html += '<div class="mobile-cluster" data-cluster-idx="' + idx + '">';
    html += '<h3 class="mobile-cluster-title">' + cluster.label + '</h3>';
    nodes.forEach(node => {
      html += '<div class="mobile-node-card ' + node.cat + '" data-id="' + node.id + '">';
      html += '<h3>' + node.title + '</h3>';
      html += '<div class="ref">' + node.ref + '</div>';
      html += '</div>';
    });
    html += '</div>';
  });
  mobileListView.innerHTML = html;

  // Bind clicks on mobile node cards to open modal
  mobileListView.querySelectorAll('.mobile-node-card').forEach(card => {
    card.addEventListener('click', () => {
      const node = nodeMap[card.dataset.id];
      if (node) showNodeDetails(node);
    });
  });

  // Apply markers to the newly built mobile cards
  if (typeof applyMarkersToMobileCards === 'function') {
    applyMarkersToMobileCards();
  }
  if (typeof updateNodeMarkers === 'function') {
    updateNodeMarkers();
  }
}

// Build the cluster menu (lists clusters for quick navigation)
function buildClusterMenu() {
  if (!clusterMenuList) return;
  const clusterDivs = Array.from(document.querySelectorAll('.cluster'));
  const clusters = clusterDivs.map(d => ({
    label: d.textContent.trim()
  }));
  let html = '';
  clusters.forEach((c, idx) => {
    html += '<button class="cluster-item" data-cluster-idx="' + idx + '">' + c.label + '</button>';
  });
  clusterMenuList.innerHTML = html;

  // Bind clicks: scroll the mobile list to that cluster
  clusterMenuList.querySelectorAll('.cluster-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.clusterIdx);
      const targetCluster = mobileListView.querySelector('[data-cluster-idx="' + idx + '"]');
      if (targetCluster) {
        targetCluster.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      closeClusterMenu();
    });
  });
}

function openClusterMenu() {
  clusterMenuPanel.classList.add('show');
  clusterMenuBackdrop.classList.add('show');
  clusterMenuBtn.classList.add('active');
}
function closeClusterMenu() {
  clusterMenuPanel.classList.remove('show');
  clusterMenuBackdrop.classList.remove('show');
  clusterMenuBtn.classList.remove('active');
}
if (clusterMenuBtn) {
  clusterMenuBtn.addEventListener('click', () => {
    if (clusterMenuPanel.classList.contains('show')) closeClusterMenu();
    else openClusterMenu();
  });
}
if (clusterMenuBackdrop) {
  clusterMenuBackdrop.addEventListener('click', closeClusterMenu);
}

// Initialize mobile view after nodes are rendered
function initMobileView() {
  buildMobileListView();
  buildClusterMenu();
  positionMobileList();
}

// Position the mobile list view based on actual topbar height
function positionMobileList() {
  const topbar = document.querySelector('.topbar');
  const mobileList = document.getElementById('mobileListView');
  if (!topbar || !mobileList) return;
  const topbarH = topbar.getBoundingClientRect().height;
  mobileList.style.top = topbarH + 'px';
}

// Reposition on resize
window.addEventListener('resize', positionMobileList);
window.addEventListener('orientationchange', () => setTimeout(positionMobileList, 100));

// Call after a tick to ensure NODES are rendered
setTimeout(initMobileView, 50);

// Rebuild mobile view when filters change
const _origApplyFilter = applyFilter;
applyFilter = function() {
  _origApplyFilter.apply(this, arguments);
  buildMobileListView();
};

// Mobile: expand search box on tap (overlay behavior)
if (window.innerWidth <= 768) {
  const searchBox = document.querySelector('.search-box');
  const searchInput = document.getElementById('searchInput');
  if (searchBox && searchInput) {
    searchBox.addEventListener('click', (e) => {
      if (!searchBox.classList.contains('expanded')) {
        searchBox.classList.add('expanded');
        setTimeout(() => searchInput.focus(), 100);
        e.preventDefault();
      }
    });
    // Close on Escape or when input loses focus
    searchInput.addEventListener('blur', () => {
      if (!searchInput.value) searchBox.classList.remove('expanded');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchBox.classList.contains('expanded')) {
        searchBox.classList.remove('expanded');
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
      }
    });
  }
}


// ============================================================
// INTRO PANEL
// ============================================================
const introPanel = document.getElementById('introPanel');
const infoBtn = document.getElementById('infoBtn');
if (infoBtn) {
  infoBtn.addEventListener('click', () => {
    introPanel.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
}
function closeIntro() {
  introPanel.classList.remove('show');
  document.body.style.overflow = '';
}

// ============================================================
// VIEW TOGGLE (mobile): switch between list and map view
// ============================================================
const viewToggleBtn = document.getElementById('viewToggleBtn');
if (viewToggleBtn) {
  viewToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('mobile-map-view');
    // Re-init the canvas view if we're switching to map mode
    if (document.body.classList.contains('mobile-map-view')) {
      viewToggleBtn.textContent = '☰';
      // Trigger a resize to recalculate the canvas fit
      setTimeout(() => {
        if (typeof fitToViewport === 'function') {
          fitToViewport();
        }
        if (typeof positionMobileList === 'function') {
          positionMobileList();
        }
      }, 50);
    } else {
      viewToggleBtn.textContent = '🗺';
    }
  });
}

// ============================================================
// SHOW CLUSTER IN MODAL: when opening a node, show which cluster it belongs to
// ============================================================
// Override showNodeDetails to prepend the cluster badge
const _origShowNodeDetails = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetails.apply(this, arguments);
  // Remove any existing cluster badges first
  document.querySelectorAll('.modal-cluster-badge').forEach(b => b.remove());
  // Find which cluster this node belongs to
  const clusterDivs = Array.from(document.querySelectorAll('.cluster'));
  let nearestCluster = null;
  let nearestDist = Infinity;
  clusterDivs.forEach(d => {
    const cx = parseInt(d.style.left) || 0;
    const cy = parseInt(d.style.top) || 0;
    const dx = node.x - cx;
    const dy = node.y - cy - 30;
    const dist = Math.hypot(dx, dy);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestCluster = d.textContent.trim();
    }
  });
  if (nearestCluster) {
    const badge = document.createElement('div');
    badge.className = 'modal-cluster-badge';
    badge.textContent = nearestCluster;
    // Insert before the title
    const modalContent = document.querySelector('.modal-content');
    const title = document.getElementById('modalTitle');
    modalContent.insertBefore(badge, title);
  }
};

// ============================================================
// FOCUS MODE (desktop): related nodes move closer when clicking
// ============================================================
let focusState = null;

function getRelatedNodes(nodeId) {
  const related = new Set();
  CONNECTIONS.forEach(([a, b]) => {
    if (a === nodeId) related.add(b);
    if (b === nodeId) related.add(a);
  });
  return Array.from(related);
}

// Refactor arrow rendering to support updates
// Store arrow elements with their from/to IDs
const arrowElements = [];
function renderArrows() {
  // Clear existing
  arrowsLayer.innerHTML = '';
  arrowElements.length = 0;
  // Keep the defs
  const defs = arrowsLayer.querySelector('defs');
  // Re-add all paths
  CONNECTIONS.forEach(([from, to]) => {
    const p1 = nodePositions[from];
    const p2 = nodePositions[to];
    if (!p1 || !p2) return;

    let startX, startY, endX, endY;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const adx = Math.abs(dx);
    const ady = Math.abs(dy);

    if (adx > ady) {
      if (dx > 0) { startX = p1.right; endX = p2.x; }
      else { startX = p1.x; endX = p2.right; }
      startY = p1.cy; endY = p2.cy;
    } else {
      if (dy > 0) { startY = p1.bottom; endY = p2.y; }
      else { startY = p1.y; endY = p2.bottom; }
      startX = p1.cx; endX = p2.cx;
    }
    endX = Math.max(2, endX - 4);
    endY = Math.max(2, endY - 4);

    const cdx = endX - startX;
    const cdy = endY - startY;
    const cp1x = startX + cdx * 0.4;
    const cp1y = startY + (ady > adx ? cdy * 0.3 : 0);
    const cp2x = endX - cdx * 0.4;
    const cp2y = endY - (ady > adx ? cdy * 0.3 : 0);

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`);
    const grad = getGradient(from, to);
    path.setAttribute('stroke', grad);
    path.setAttribute('class', 'arrow-path');
    path.setAttribute('fill', 'none');
    path.dataset.from = from;
    path.dataset.to = to;
    arrowsLayer.appendChild(path);
    arrowElements.push({element: path, from, to});
  });
}

function updateArrowPositions() {
  arrowElements.forEach(({element, from, to}) => {
    const p1 = nodePositions[from];
    const p2 = nodePositions[to];
    if (!p1 || !p2) return;

    // Recompute right/bottom/cy/cx (they were computed once)
    const p1r = p1.x + NODE_W;
    const p1b = p1.y + NODE_H;
    const p1cy = p1.y + NODE_H/2;
    const p1cx = p1.x + NODE_W/2;
    const p2r = p2.x + NODE_W;
    const p2b = p2.y + NODE_H;
    const p2cy = p2.y + NODE_H/2;
    const p2cx = p2.x + NODE_W/2;

    let startX, startY, endX, endY;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const adx = Math.abs(dx);
    const ady = Math.abs(dy);

    if (adx > ady) {
      if (dx > 0) { startX = p1r; endX = p2.x; }
      else { startX = p1.x; endX = p2r; }
      startY = p1cy; endY = p2cy;
    } else {
      if (dy > 0) { startY = p1b; endY = p2.y; }
      else { startY = p1.y; endY = p2b; }
      startX = p1cx; endX = p2cx;
    }
    endX = Math.max(2, endX - 4);
    endY = Math.max(2, endY - 4);

    const cdx = endX - startX;
    const cdy = endY - startY;
    const cp1x = startX + cdx * 0.4;
    const cp1y = startY + (ady > adx ? cdy * 0.3 : 0);
    const cp2x = endX - cdx * 0.4;
    const cp2y = endY - (ady > adx ? cdy * 0.3 : 0);

    element.setAttribute('d', `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`);
  });
}

// Update nodePositions to reflect actual positions (with right/bottom/cy/cx)
function syncNodePositions() {
  Object.keys(nodeMap).forEach(id => {
    const node = nodeMap[id];
    if (!nodePositions[id]) nodePositions[id] = {};
    nodePositions[id].x = node.x;
    nodePositions[id].y = node.y;
    nodePositions[id].right = node.x + NODE_W;
    nodePositions[id].bottom = node.y + NODE_H;
    nodePositions[id].cy = node.y + NODE_H/2;
    nodePositions[id].cx = node.x + NODE_W/2;
  });
}

function enterFocusMode(nodeId) {
  if (focusState) exitFocusMode();

  const focusedNode = nodeMap[nodeId];
  if (!focusedNode) return;

  const related = getRelatedNodes(nodeId);
  if (related.length === 0) return;

  // Save original positions of related nodes
  const originalPositions = {};
  related.forEach(id => {
    originalPositions[id] = {x: nodeMap[id].x, y: nodeMap[id].y};
  });

  // Calculate target positions (45% closer to focused node)
  const targetPositions = {};
  related.forEach(id => {
    const orig = originalPositions[id];
    targetPositions[id] = {
      x: orig.x + (focusedNode.x - orig.x) * 0.45,
      y: orig.y + (focusedNode.y - orig.y) * 0.45
    };
  });

  focusState = {nodeId, originalPositions, targetPositions};

  // Add focus-mode class to enable transitions
  document.getElementById('canvas').classList.add('focus-mode');
  document.body.classList.add('focus-active');

  // Highlight the focused node and related
  document.querySelectorAll('.node').forEach(el => {
    if (el.dataset.id === nodeId) {
      el.classList.add('active');
    } else if (related.includes(el.dataset.id)) {
      el.classList.add('active');
    } else {
      el.classList.add('dimmed');
    }
  });

  // Dim non-related arrows
  document.querySelectorAll('.arrow-path').forEach(p => {
    if (p.dataset.from === nodeId || p.dataset.to === nodeId) {
      p.classList.add('highlighted');
      p.classList.remove('dimmed');
    } else {
      p.classList.add('dimmed');
      p.classList.remove('highlighted');
    }
  });

  // Animate using requestAnimationFrame
  const duration = 700;
  const startTime = performance.now();

  function animate(now) {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic

    related.forEach(id => {
      const orig = originalPositions[id];
      const target = targetPositions[id];
      const newX = orig.x + (target.x - orig.x) * eased;
      const newY = orig.y + (target.y - orig.y) * eased;
      nodeMap[id].x = newX;
      nodeMap[id].y = newY;
      nodePositions[id].x = newX;
      nodePositions[id].y = newY;
      nodePositions[id].right = newX + NODE_W;
      nodePositions[id].bottom = newY + NODE_H;
      nodePositions[id].cy = newY + NODE_H/2;
      nodePositions[id].cx = newX + NODE_W/2;

      // Update DOM
      const el = document.querySelector(`.node[data-id="${id}"]`);
      if (el) {
        el.style.left = newX + 'px';
        el.style.top = newY + 'px';
      }
    });

    // Update arrows
    updateArrowPositions();

    if (t < 1 && focusState) {
      requestAnimationFrame(animate);
    }
  }
  requestAnimationFrame(animate);
}

function exitFocusMode() {
  if (!focusState) return;

  const {originalPositions} = focusState;
  const startPositions = {};
  Object.keys(originalPositions).forEach(id => {
    startPositions[id] = {x: nodeMap[id].x, y: nodeMap[id].y};
  });

  const duration = 500;
  const startTime = performance.now();

  function animate(now) {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3);

    Object.keys(originalPositions).forEach(id => {
      const start = startPositions[id];
      const target = originalPositions[id];
      const newX = start.x + (target.x - start.x) * eased;
      const newY = start.y + (target.y - start.y) * eased;
      nodeMap[id].x = newX;
      nodeMap[id].y = newY;
      nodePositions[id].x = newX;
      nodePositions[id].y = newY;
      nodePositions[id].right = newX + NODE_W;
      nodePositions[id].bottom = newY + NODE_H;
      nodePositions[id].cy = newY + NODE_H/2;
      nodePositions[id].cx = newX + NODE_W/2;

      const el = document.querySelector(`.node[data-id="${id}"]`);
      if (el) {
        el.style.left = newX + 'px';
        el.style.top = newY + 'px';
      }
    });

    updateArrowPositions();

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      // Clean up
      document.getElementById('canvas').classList.remove('focus-mode');
      document.body.classList.remove('focus-active');
      document.querySelectorAll('.node').forEach(el => {
        el.classList.remove('active', 'dimmed');
        el.style.left = nodeMap[el.dataset.id].x + 'px';
        el.style.top = nodeMap[el.dataset.id].y + 'px';
      });
      document.querySelectorAll('.arrow-path').forEach(p => {
        p.classList.remove('highlighted', 'dimmed');
      });
    }
  }
  requestAnimationFrame(animate);
  focusState = null;
}

// Add a "Focus" button to the modal
const _origShowNodeDetailsFocus = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsFocus.apply(this, arguments);
  // Add a focus button if not already there
  const modalBody = document.getElementById('modalBody');
  if (modalBody && !modalBody.querySelector('.focus-btn')) {
    // Only add on desktop (where canvas is visible)
    if (window.innerWidth > 768) {
      const focusBtn = document.createElement('button');
      focusBtn.className = 'focus-btn';
      focusBtn.textContent = '✨ Agrupar relacionados';
      focusBtn.style.cssText = 'display:block;width:100%;margin-top:14px;padding:9px;background:rgba(184,124,255,.10);border:1px solid var(--esperanza);color:var(--esperanza);border-radius:8px;font-size:.82rem;font-weight:600;cursor:pointer;font-family:inherit;transition:.18s';
      focusBtn.addEventListener('mouseenter', () => {
        focusBtn.style.background = 'rgba(184,124,255,.20)';
      });
      focusBtn.addEventListener('mouseleave', () => {
        focusBtn.style.background = 'rgba(184,124,255,.10)';
      });
      focusBtn.addEventListener('click', () => {
        closeModal();
        setTimeout(() => enterFocusMode(node.id), 200);
      });
      modalBody.appendChild(focusBtn);
    }
  }
};

// Exit focus mode on click outside any node
document.getElementById('viewport').addEventListener('click', (e) => {
  if (focusState && !e.target.closest('.node')) {
    exitFocusMode();
  }
});

// ============================================================
// OVERRIDE the original arrow rendering to use our new function
// ============================================================
// The original code renders arrows inline; we replace it with renderArrows()
// This is done by calling renderArrows() after the original init
const _origInitFocus = window.initMobileView || function(){};
function initFocusMode() {
  syncNodePositions();
  // Re-render arrows with our updated function
  // (the original ones are already there, we just update the arrowElements array)
  document.querySelectorAll('.arrow-path').forEach(p => {
    arrowElements.push({element: p, from: p.dataset.from, to: p.dataset.to});
  });
}
setTimeout(initFocusMode, 100);


// ============================================================
// STAGE 1: PERSONAL STUDY FEATURES
// ============================================================
// Metadata estandarizada del libro (para uso de etapa 4: mapa global, búsqueda, timeline)


// Storage helpers (per book + per node)
function getStorageKey(nodeId, suffix) {
  return `biblia-${BOOK_ID}-${nodeId}-${suffix}`;
}
function loadNote(nodeId) {
  try {
    return localStorage.getItem(getStorageKey(nodeId, 'note')) || '';
  } catch (e) { return ''; }
}
function saveNote(nodeId, text) {
  try {
    localStorage.setItem(getStorageKey(nodeId, 'note'), text);
  } catch (e) {}
}
function loadMarker(nodeId) {
  try {
    return localStorage.getItem(getStorageKey(nodeId, 'marker')) || 'unstudied';
  } catch (e) { return 'unstudied'; }
}
function saveMarker(nodeId, marker) {
  try {
    localStorage.setItem(getStorageKey(nodeId, 'marker'), marker);
  } catch (e) {}
}

// Apply markers to all nodes (visual)
function applyMarkersToNodes() {
  document.querySelectorAll('.node').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    const marker = loadMarker(nodeId);
    // Remove existing marker
    const existing = el.querySelector('.node-marker');
    if (existing) existing.remove();
    // Create new marker
    const m = document.createElement('div');
    m.className = `node-marker ${marker}`;
    m.dataset.marker = marker;
    m.title = marker === 'unstudied' ? 'Marcar como estudiado' :
              marker === 'studied' ? 'Marcar como favorito' :
              'Quitar marcador';
    m.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleMarker(nodeId);
    });
    el.appendChild(m);
  });
}

// Apply markers to mobile cards too
function applyMarkersToMobileCards() {
  document.querySelectorAll('.mobile-node-card').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    const marker = loadMarker(nodeId);
    const existing = el.querySelector('.node-marker');
    if (existing) existing.remove();
    const m = document.createElement('div');
    m.className = `node-marker ${marker}`;
    m.dataset.marker = marker;
    m.title = marker === 'unstudied' ? 'Marcar como estudiado' :
              marker === 'studied' ? 'Marcar como favorito' :
              'Quitar marcador';
    m.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleMarker(nodeId);
    });
    el.appendChild(m);
  });
}

// Cycle through markers: unstudied -> studied -> favorite -> unstudied
function cycleMarker(nodeId) {
  const current = loadMarker(nodeId);
  let next;
  if (current === 'unstudied') next = 'studied';
  else if (current === 'studied') next = 'favorite';
  else next = 'unstudied';
  saveMarker(nodeId, next);
  applyMarkersToNodes();
  applyMarkersToMobileCards();
  updateProgressBar();
  // If modal is open, update its markers too
  if (document.getElementById('modal').classList.contains('show')) {
    updateModalMarkers(nodeId);
  }
}

// Update progress bar
function updateProgressBar() {
  const total = NODES.length;
  let studied = 0, favs = 0;
  NODES.forEach(n => {
    const m = loadMarker(n.id);
    if (m === 'studied') studied++;
    else if (m === 'favorite') { studied++; favs++; }
  });
  const pct = total > 0 ? Math.round((studied / total) * 100) : 0;
  const fill = document.getElementById('progressBarFill');
  const text = document.getElementById('progressBarText');
  const container = document.getElementById('progressBarContainer');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = total > 0 ? `${studied}/${total} · ${pct}%` : '0/N';
  if (container) container.title = `Progreso de estudio: ${studied} de ${total} nodos estudiados (${favs} favoritos). Toca el círculo de un nodo para marcarlo como estudiado.`;
  if (fill) fill.classList.toggle('complete', pct === 100);
  // Celebración al completar el libro (solo en la transición a 100%, no al recargar)
  const prev = (typeof window._progressPct === 'number') ? window._progressPct : 0;
  if (total > 0 && pct === 100 && prev < 100 && typeof showToast === 'function') {
    showToast('\u00a1Libro completado! Has estudiado los ' + total + ' estudios.', 4000);
  }
  window._progressPct = pct;
}

// Get ordered list of node IDs (by cluster position, then slot)
function getOrderedNodeIds() {
  return NODES.slice().sort((a, b) => {
    // Sort by y first, then x
    if (Math.abs(a.y - b.y) > 50) return a.y - b.y;
    return a.x - b.x;
  }).map(n => n.id);
}

// Update modal markers (the marker buttons at the bottom of modal)
function updateModalMarkers(nodeId) {
  const marker = loadMarker(nodeId);
  const container = document.getElementById('modalMarkers');
  if (!container) return;
  container.innerHTML = `
    <button class="marker-btn ${marker === 'studied' ? 'active' : ''}" data-marker="studied">
      <span class="dot"></span> Estudiado
    </button>
    <button class="marker-btn ${marker === 'favorite' ? 'active' : ''}" data-marker="favorite">
      <span class="dot"></span> Favorito
    </button>
  `;
  container.querySelectorAll('.marker-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetMarker = btn.dataset.marker;
      const current = loadMarker(nodeId);
      // Toggle: if clicking active, set to unstudied; else set to target
      const newMarker = (current === targetMarker) ? 'unstudied' : targetMarker;
      saveMarker(nodeId, newMarker);
      applyMarkersToNodes();
      applyMarkersToMobileCards();
      updateProgressBar();
      updateModalMarkers(nodeId);
    });
  });
}

// Update modal navigation (prev/next buttons)
function updateModalNav(nodeId) {
  const orderedIds = getOrderedNodeIds();
  const currentIdx = orderedIds.indexOf(nodeId);
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const positionEl = document.getElementById('modalPosition');
  if (!prevBtn || !nextBtn || !positionEl) return;
  prevBtn.disabled = currentIdx <= 0;
  nextBtn.disabled = currentIdx >= orderedIds.length - 1;
  positionEl.textContent = `${currentIdx + 1} / ${orderedIds.length}`;
  prevBtn.onclick = () => {
    if (currentIdx > 0) {
      const prevId = orderedIds[currentIdx - 1];
      const prevNode = nodeMap[prevId];
      if (prevNode) showNodeDetails(prevNode);
    }
  };
  nextBtn.onclick = () => {
    if (currentIdx < orderedIds.length - 1) {
      const nextId = orderedIds[currentIdx + 1];
      const nextNode = nodeMap[nextId];
      if (nextNode) showNodeDetails(nextNode);
    }
  };
}

// Override showNodeDetails to add notes, markers, and nav
const _origShowNodeDetailsStage1 = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsStage1.apply(this, arguments);
  // Update markers
  updateModalMarkers(node.id);
  // Update nav
  updateModalNav(node.id);
  // Load note
  const textarea = document.getElementById('personalNote');
  const statusEl = document.getElementById('notesStatus');
  if (textarea) {
    const note = loadNote(node.id);
    textarea.value = note;
    if (note) {
      statusEl.textContent = '✓ Guardada';
    } else {
      statusEl.textContent = '';
    }
    // Save on input (debounced)
    let saveTimer = null;
    textarea.oninput = () => {
      statusEl.textContent = 'Guardando...';
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveNote(node.id, textarea.value);
        statusEl.textContent = '✓ Guardada';
      }, 500);
    };
  }
};

// Initialize on load
function initStage1() {
  applyMarkersToNodes();
  applyMarkersToMobileCards();
  updateProgressBar();
}

// Wait for nodes to be rendered
setTimeout(initStage1, 100);

// Re-apply markers when mobile view is rebuilt (after filter changes)
const _origApplyFilterStage1 = applyFilter;
applyFilter = function() {
  _origApplyFilterStage1.apply(this, arguments);
  setTimeout(() => {
    applyMarkersToNodes();
    applyMarkersToMobileCards();
    updateProgressBar();
  }, 50);
};

// Mark stage1 as applied (for idempotency)
window.stage1Applied = true;


// ============================================================
// STAGE 1.5: NOTES PANEL + MARKER FILTERS
// ============================================================

// --- Notes panel ---
const notesBtn = document.getElementById('notesBtn');
const notesPanel = document.getElementById('notesPanel');
const notesList = document.getElementById('notesList');
const notesBadge = document.getElementById('notesBadge');

function openNotesPanel() {
  buildNotesList();
  notesPanel.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeNotesPanel() {
  notesPanel.classList.remove('show');
  document.body.style.overflow = '';
}
if (notesBtn) {
  notesBtn.addEventListener('click', openNotesPanel);
}

// Build the list of all notes saved in localStorage
function buildNotesList() {
  if (!notesList) return;
  const notes = [];
  NODES.forEach(node => {
    const note = loadNote(node.id);
    if (note && note.trim()) {
      notes.push({node, note});
    }
  });
  // Update badge count
  if (notesBadge) {
    if (notes.length > 0) {
      notesBadge.textContent = notes.length;
      notesBadge.classList.add('show');
    } else {
      notesBadge.classList.remove('show');
    }
  }
  if (notes.length === 0) {
    notesList.innerHTML = '<div class="notes-empty">Aún no has escrito notas.<br>Abre cualquier estudio y escribe tu reflexión en el área "Mi nota personal".</div>';
    return;
  }
  notesList.innerHTML = notes.map(({node, note}) => `
    <li class="note-item" data-node-id="${node.id}">
      <div class="note-item-header">
        <div class="note-item-title">${node.title}</div>
        <div class="note-item-ref">${node.ref}</div>
      </div>
      <div class="note-item-text">${escapeHtml(note)}</div>
    </li>
  `).join('');
  // Bind clicks to open the node
  notesList.querySelectorAll('.note-item').forEach(item => {
    item.addEventListener('click', () => {
      const nodeId = item.dataset.nodeId;
      const node = nodeMap[nodeId];
      if (node) {
        closeNotesPanel();
        setTimeout(() => showNodeDetails(node), 200);
      }
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Update notes badge when a note is saved
const _origSaveNote = saveNote;
saveNote = function(nodeId, text) {
  _origSaveNote(nodeId, text);
  updateNotesBadge();
};
function updateNotesBadge() {
  let count = 0;
  NODES.forEach(n => {
    const note = loadNote(n.id);
    if (note && note.trim()) count++;
  });
  if (notesBadge) {
    if (count > 0) {
      notesBadge.textContent = count;
      notesBadge.classList.add('show');
    } else {
      notesBadge.classList.remove('show');
    }
  }
}

// --- Marker filters ---
let activeMarkerFilter = null;
const markerFilterPills = document.querySelectorAll('.marker-filter-pill');
markerFilterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    const marker = pill.dataset.marker;
    if (activeMarkerFilter === marker) {
      // Toggle off
      activeMarkerFilter = null;
      pill.classList.remove('active');
    } else {
      // Toggle on
      activeMarkerFilter = marker;
      markerFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    }
    applyMarkerFilter();
  });
});

function applyMarkerFilter() {
  // Apply to canvas nodes
  document.querySelectorAll('.node').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    if (activeMarkerFilter === null) {
      el.classList.remove('hidden');
    } else {
      const marker = loadMarker(nodeId);
      if (marker === activeMarkerFilter) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });
  // Apply to mobile cards
  document.querySelectorAll('.mobile-node-card').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    if (activeMarkerFilter === null) {
      el.style.display = '';
    } else {
      const marker = loadMarker(nodeId);
      el.style.display = (marker === activeMarkerFilter) ? '' : 'none';
    }
  });
  // Hide arrows connected to hidden nodes
  document.querySelectorAll('.arrow-path').forEach(p => {
    const fromNode = document.querySelector(`.node[data-id="${p.dataset.from}"]`);
    const toNode = document.querySelector(`.node[data-id="${p.dataset.to}"]`);
    const visible = fromNode && !fromNode.classList.contains('hidden') &&
                   toNode && !toNode.classList.contains('hidden');
    p.style.display = visible ? '' : 'none';
  });
  // Update mobile list (rebuild to reflect filter)
  if (typeof buildMobileListView === 'function') {
    setTimeout(buildMobileListView, 50);
  }
}

// Initialize
function initStage1_5() {
  updateNotesBadge();
}
setTimeout(initStage1_5, 200);

// Mark stage1.5 as applied
window.stage1_5_applied = true;


// ============================================================
// STAGE 2: GLOSSARY + CONTEXT LINKS + SHARE
// ============================================================
const GLOSSARY_TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const BOOK_PUBLIC_URL = 'https://aguggia-jp.github.io/biblia-mapas-mentales/mapa-heb/';

// --- Build regex for matching glossary terms ---
// Escape regex special chars and build alternation pattern
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
const glossaryPattern = new RegExp(
  '\\b(' + GLOSSARY_TERMS.map(escapeRegex).join('|') + ')\\b',
  'gi'
);

// --- Wrap glossary terms in HTML with tooltip ---
function wrapGlossaryTerms(text) {
  return text.replace(glossaryPattern, (match) => {
    const key = match.toLowerCase();
    const entry = GLOSSARY[key];
    if (!entry) return match;
    return `<span class="glossary-term">${match}<span class="glossary-tooltip"><span class="gt-term">${match}</span><span class="gt-category">${entry.cat}</span>${entry.def}</span></span>`;
  });
}

// --- Toast notification ---
function showToast(message, duration = 2500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// --- Override showNodeDetails to apply glossary + context links + share ---
const _origShowNodeDetailsStage2 = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsStage2.apply(this, arguments);

  const modalBody = document.getElementById('modalBody');
  if (!modalBody) return;

  // 1. Apply glossary terms to verse texts and comment text
  modalBody.querySelectorAll('.verse-text').forEach(el => {
    // Skip if already processed
    if (el.dataset.glossaryApplied) return;
    el.innerHTML = wrapGlossaryTerms(el.innerHTML);
    el.dataset.glossaryApplied = 'true';
  });
  modalBody.querySelectorAll('.comment-text').forEach(el => {
    if (el.dataset.glossaryApplied) return;
    el.innerHTML = wrapGlossaryTerms(el.innerHTML);
    el.dataset.glossaryApplied = 'true';
  });

  // 2. Add "Ver en contexto" link to each verse block
  modalBody.querySelectorAll('.verse-block').forEach(block => {
    if (block.dataset.contextLinkAdded) return;
    const refEl = block.querySelector('.verse-ref');
    if (!refEl) return;
    const ref = refEl.textContent.trim();
    // Extract just the book and chapter (e.g., "Hebreos 1:3" -> "Hebreos 1")
    // so BibleGateway shows the whole chapter as context
    const chapterMatch = ref.match(/^([^\d]+\d+):/);
    const contextRef = chapterMatch ? chapterMatch[1].trim() : ref.replace(/,/g, '').replace(/\s+/g, ' ').trim();
    // Normalize book abbreviations that BibleGateway doesn't recognize (e.g., 'Gál' -> 'Gálatas')
    const _bookMatch = contextRef.match(/^([^\d]+)(\d+)$/);
    let normalizedRef = contextRef;
    if (_bookMatch) {
      const _abbrMap = { 'Gál': 'Gálatas' };
      const _bookName = _bookMatch[1].trim();
      if (_abbrMap[_bookName]) {
        normalizedRef = _abbrMap[_bookName] + ' ' + _bookMatch[2];
      }
    }
    const bgUrl = 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(normalizedRef) + '&version=RVR1960&interface=print&lang=es';
    const link = document.createElement('a');
    link.href = bgUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'context-link';
    link.textContent = 'Contexto';
    refEl.appendChild(link);
    block.dataset.contextLinkAdded = 'true';
  });

  // 3. Add share section (WhatsApp + copy)
  if (!modalBody.querySelector('.share-section')) {
    const shareSection = document.createElement('div');
    shareSection.className = 'share-section';

    // WhatsApp button
    const waBtn = document.createElement('a');
    waBtn.className = 'share-btn whatsapp';
    waBtn.innerHTML = '<span class="icon">💬</span> WhatsApp';
    waBtn.href = buildWhatsAppUrl(node);
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    shareSection.appendChild(waBtn);

    // Copy button
    const copyBtn = document.createElement('button');
    copyBtn.className = 'share-btn copy';
    copyBtn.innerHTML = '<span class="icon">📋</span> Copiar';
    copyBtn.addEventListener('click', () => {
      const text = buildShareText(node);
      navigator.clipboard.writeText(text).then(() => {
        showToast('✓ Copiado al portapapeles');
      }).catch(() => {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('✓ Copiado al portapapeles'); }
        catch (e) { showToast('No se pudo copiar'); }
        document.body.removeChild(ta);
      });
    });
    shareSection.appendChild(copyBtn);

    modalBody.appendChild(shareSection);
  }
};

// --- Build WhatsApp share URL ---
function buildWhatsAppUrl(node) {
  const text = buildShareText(node);
  return 'https://wa.me/?text=' + encodeURIComponent(text);
}

// --- Build share text ---
function buildShareText(node) {
  let text = '';
  text += '📖 ' + node.title + '\n';
  text += node.ref + '\n\n';
  // Add first verse (the main one)
  if (node.verses && node.verses.length > 0) {
    const v = node.verses[0];
    text += '"' + v.text + '"\n';
    text += '— ' + v.ref + '\n\n';
  }
  // Add comment (truncated if too long)
  if (node.comment) {
    const comment = node.comment.text;
    const maxLen = 400;
    text += '💭 ' + (comment.length > maxLen ? comment.substring(0, maxLen) + '...' : comment) + '\n';
    text += '— ' + node.comment.author + '\n\n';
  }
  // Add link to the node
  text += '🔗 Ver estudio completo: ' + BOOK_PUBLIC_URL + '#node-' + node.id;
  return text;
}

// Mark stage2 as applied
window.stage2_applied = true;


// ============================================================
// STAGE 3: ORIGINAL TEXT + VERSIONS + DIFFICULTY LEVELS
// ============================================================
let currentLevel = localStorage.getItem('biblia-difficulty-level') || 'intermediate';

// Apply difficulty level on initial load
function applyDifficultyLevel(level) {
  currentLevel = level;
  localStorage.setItem('biblia-difficulty-level', level);
  // Update buttons
  document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });
  // Update body class for CSS
  document.body.classList.remove('level-beginner', 'level-intermediate', 'level-advanced');
  document.body.classList.add('level-' + level);
  // Re-render modal if open
  if (document.getElementById('modal').classList.contains('show')) {
    // Trigger re-render by calling showNodeDetails on current node
    // (We need to track the current node)
  }
}

// Initialize difficulty buttons
document.querySelectorAll('.difficulty-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const level = btn.dataset.level;
    applyDifficultyLevel(level);
    // If modal is open, re-render it with new level
    if (document.getElementById('modal').classList.contains('show') && window.currentNodeId) {
      const node = nodeMap[window.currentNodeId];
      if (node) {
        // Force re-render by clearing glossaryApplied flags
        const modalBody = document.getElementById('modalBody');
        modalBody.querySelectorAll('[data-glossary-applied]').forEach(el => {
          delete el.dataset.glossaryApplied;
        });
        modalBody.querySelectorAll('[data-context-link-added]').forEach(el => {
          delete el.dataset.contextLinkAdded;
        });
        modalBody.querySelectorAll('.original-text-section, .versions-section').forEach(el => el.remove());
        // Re-show
        showNodeDetails(node);
      }
    }
  });
});

// Track current node
const _origShowNodeDetailsStage3 = showNodeDetails;
showNodeDetails = function(node) {
  window.currentNodeId = node.id;
  _origShowNodeDetailsStage3.apply(this, arguments);

  const modalBody = document.getElementById('modalBody');
  if (!modalBody) return;

  // Add original text section (only in advanced level)
  if (currentLevel === 'advanced') {
    addOriginalTextSection(node, modalBody);
    addVersionsSection(node, modalBody);
  } else if (currentLevel === 'intermediate') {
    addVersionsSection(node, modalBody);
  }
  // Beginner: only RVR1960 (already shown) + comments
};

// ============================================================
// BOOK_NAME_VARIANTS: mapa central libro -> variantes de prefijo
// UNA sola fuente de verdad para el buildLookupKey.
// Al crear un libro nuevo, NO hace falta tocar esto si el libro
// ya está listado aquí (todos los 66 libros están incluidos).
// ============================================================


// Helper: build a key for ORIGINAL_TEXTS lookup
function buildLookupKey(node, lookupStore) {
  // Try to match node.ref to a key like 'heb-1:3' or 'mt-1:23'
  const ref = node.ref;
  // Extract book abbreviation and chapter:verse
  // Examples: 'Hebreos 1:2', 'Mateo 1:23', 'Hebreos 4:14-16', 'Hebreos 9:11-14'
  // Lookup dinámico: usa BOOK_ID + mapa central BOOK_NAME_VARIANTS.
  // No hay if/else por libro: el BOOK_ID determina qué variantes aceptar.
  const variants = (typeof BOOK_NAME_VARIANTS !== 'undefined' && BOOK_NAME_VARIANTS[BOOK_ID]) || [];
  let bookAbbr = '';
  for (const v of variants) {
    if (ref.startsWith(v)) { bookAbbr = BOOK_ID; break; }
  }
  if (!bookAbbr) return null;

  // Rangos: simple '1:18-25' o cruce de capítulos '22:30-23:11'
  let ranges = [];
  const cross = ref.match(/([0-9]+):([0-9]+)-\s*([0-9]+):([0-9]+)/);
  if (cross) {
    ranges.push({ ch: cross[1], from: parseInt(cross[2]), to: 999 });
    ranges.push({ ch: cross[3], from: 1, to: parseInt(cross[4]) });
  } else {
    const match = ref.match(/([0-9]+):([0-9]+)(?:-([0-9]+))?/);
    if (!match) return null;
    const startV = parseInt(match[2]);
    const endV = match[3] ? Math.max(parseInt(match[3]), startV) : startV;
    ranges.push({ ch: match[1], from: startV, to: endV });
  }

  // Stores to search: the requested one, or greek first and then versions
  const stores = lookupStore ? [lookupStore]
    : [ORIGINAL_TEXTS, (typeof VERSIONS !== 'undefined' ? VERSIONS : null)];

  // Try each verse in the range, store by store
  for (const st of stores) {
    if (!st) continue;
    for (const r of ranges) {
      for (let v = r.from; v <= r.to; v++) {
        // Try exact key first: book-chapter:verse
        const exactKey = `${bookAbbr}-${r.ch}:${v}`;
        if (st[exactKey]) return exactKey;

        // Try ranges: look for keys like 'book-chapter:verse-X'
        for (const k of Object.keys(st)) {
          const keyMatch = k.match(new RegExp(`^${bookAbbr}-${r.ch}:([0-9]+)(?:-([0-9]+))?$`));
          if (keyMatch) {
            const kStartVerse = parseInt(keyMatch[1]);
            const kEndVerse = keyMatch[2] ? parseInt(keyMatch[2]) : kStartVerse;
            if (v >= kStartVerse && v <= kEndVerse) return k;
          }
        }
      }
    }
  }

  return null;
}

// Resolve a key specifically in VERSIONS (comparative versions)
function buildVersionKey(node) {
  if (typeof VERSIONS === 'undefined') return null;
  return buildLookupKey(node, VERSIONS);
}

// Add original text section
function addOriginalTextSection(node, modalBody) {
  if (modalBody.querySelector('.original-text-section')) return;

  const key = buildLookupKey(node);
  if (!key) return;

  const data = ORIGINAL_TEXTS[key];
  if (!data) return;

  const section = document.createElement('div');
  section.className = 'original-text-section';

  // Header
  const header = document.createElement('div');
  header.className = 'original-text-header';
  header.innerHTML = '<span class="original-text-title">📜 Texto original (griego)</span>';
  section.appendChild(header);

  // Greek text
  const greek = document.createElement('div');
  greek.className = 'original-text-greek';
  greek.textContent = data.greek;
  section.appendChild(greek);

  // Transliteration
  if (data.translit) {
    const translit = document.createElement('div');
    translit.className = 'original-text-translit';
    translit.textContent = data.translit;
    section.appendChild(translit);
  }

  // Interlinear table
  if (data.interlinear && data.interlinear.length > 0) {
    const table = document.createElement('div');
    table.className = 'interlinear-table';
    data.interlinear.forEach(word => {
      const w = document.createElement('div');
      w.className = 'interlinear-word';
      w.title = word.parse;
      w.innerHTML = `
        <div class="interlinear-greek">${word.greek}</div>
        <div class="interlinear-translit">${word.translit}</div>
        <div class="interlinear-gloss">${word.gloss}</div>
        <div class="interlinear-parse">${word.parse}</div>
      `;
      table.appendChild(w);
    });
    section.appendChild(table);
  }

  // Note
  if (data.note) {
    const note = document.createElement('div');
    note.className = 'original-text-note';
    note.textContent = '💭 ' + data.note;
    section.appendChild(note);
  }

  // Insert before share section (or at end)
  const shareSection = modalBody.querySelector('.share-section');
  if (shareSection) {
    modalBody.insertBefore(section, shareSection);
  } else {
    modalBody.appendChild(section);
  }
}

// Add parallel versions section
function addVersionsSection(node, modalBody) {
  if (modalBody.querySelector('.versions-section')) return;

  const key = (typeof buildVersionKey === 'function') ? buildVersionKey(node) : buildLookupKey(node);
  if (!key) return;

  const data = VERSIONS[key];
  if (!data) return;

  const section = document.createElement('div');
  section.className = 'versions-section';

  const title = document.createElement('div');
  title.className = 'versions-title';
  title.textContent = '📚 Comparación de versiones';
  section.appendChild(title);

  // RVR1960
  if (data.rvr1960) {
    const row = document.createElement('div');
    row.className = 'version-row';
    row.innerHTML = '<span class="version-label rvr1960">RVR1960</span><span class="version-text">' + data.rvr1960 + '</span>';
    section.appendChild(row);
  }
  // NVI
  if (data.nvi) {
    const row = document.createElement('div');
    row.className = 'version-row';
    row.innerHTML = '<span class="version-label nvi">NVI</span><span class="version-text">' + data.nvi + '</span>';
    section.appendChild(row);
  }
  // LBLA
  if (data.lbla) {
    const row = document.createElement('div');
    row.className = 'version-row';
    row.innerHTML = '<span class="version-label lbla">LBLA</span><span class="version-text">' + data.lbla + '</span>';
    section.appendChild(row);
  }
  // Note
  if (data.note) {
    const note = document.createElement('div');
    note.className = 'versions-note';
    note.textContent = '🔍 ' + data.note;
    section.appendChild(note);
  }

  // Insert after the first verse block (or before share section)
  const firstVerse = modalBody.querySelector('.verse-block');
  const shareSection = modalBody.querySelector('.share-section');
  if (firstVerse && firstVerse.nextSibling) {
    modalBody.insertBefore(section, firstVerse.nextSibling);
  } else if (shareSection) {
    modalBody.insertBefore(section, shareSection);
  } else {
    modalBody.appendChild(section);
  }
}

// Apply initial level on load
setTimeout(() => applyDifficultyLevel(currentLevel), 100);

// ============================================================
// HASH NAVIGATION: open specific node when URL has #node-ID
// ============================================================
// When someone receives a WhatsApp link like:
// https://aguggia-jp.github.io/biblia-mapas-mentales/mapa-heb/#node-n9
// this opens that specific node automatically
function openNodeFromHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const match = hash.match(/^#node-(.+)$/);
  if (!match) return;
  const nodeId = match[1];
  // Wait for nodes to be rendered
  setTimeout(() => {
    const node = nodeMap[nodeId];
    if (node) {
      showNodeDetails(node);
    } else {
      console.log('Node not found:', nodeId);
    }
  }, 300);
}

// Listen for hash changes (e.g., when user clicks a node link in notes panel)
window.addEventListener('hashchange', openNodeFromHash);

// On initial load, open node from hash if present
window.addEventListener('load', openNodeFromHash);

// Mark stage3 as applied
window.stage3_applied = true;


// ============================================================
// EXTENDED COMMENTS: additional scholar insights per node
// ============================================================

// Override showNodeDetails to add extended comments
const _origShowNodeDetailsExt = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsExt.apply(this, arguments);

  const modalBody = document.getElementById('modalBody');
  if (!modalBody) return;

  // Add extended comments section (before share section)
  if (modalBody.querySelector('.extended-comments-section')) return;

  const additional = ADDITIONAL_COMMENTS[node.id];
  if (!additional || additional.length === 0) return;

  const section = document.createElement('div');
  section.className = 'extended-comments-section';

  const title = document.createElement('div');
  title.className = 'extended-comments-title';
  title.textContent = '📚 Más comentarios de eruditos';
  section.appendChild(title);

  additional.forEach(c => {
    const div = document.createElement('div');
    div.className = 'extended-comment';
    div.innerHTML = `
      <span class="comment-author">${c.author}</span>
      <p class="comment-text">${c.text}</p>
    `;
    section.appendChild(div);
  });

  // Insert before share section (or at end)
  const shareSection = modalBody.querySelector('.share-section');
  if (shareSection) {
    modalBody.insertBefore(section, shareSection);
  } else {
    modalBody.appendChild(section);
  }
};

window.extended_comments_applied = true;


// ============================================================
// BATCH 1 EXTENDED COMMENTS: 30 more Hebreos nodes with deep comments
// ============================================================

const _origShowNodeDetailsBatch1 = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsBatch1.apply(this, arguments);

  const modalBody = document.getElementById('modalBody');
  if (!modalBody) return;

  // Skip if already has extended comments
  if (typeof ADDITIONAL_COMMENTS !== 'undefined' && ADDITIONAL_COMMENTS[node.id]) return;
  if (typeof FULL_EXTENDED_COMMENTS !== 'undefined' && FULL_EXTENDED_COMMENTS[node.id]) return;
  if (modalBody.querySelector('.batch1-comment')) return;

  const comment = BATCH1_COMMENTS[node.id];
  if (!comment) return;

  // Check if there's already an extended-comments-section
  let section = modalBody.querySelector('.extended-comments-section');
  if (!section) {
    section = document.createElement('div');
    section.className = 'extended-comments-section';
    const title = document.createElement('div');
    title.className = 'extended-comments-title';
    title.textContent = '📚 Más comentarios de eruditos';
    section.appendChild(title);
    const shareSection = modalBody.querySelector('.share-section');
    if (shareSection) modalBody.insertBefore(section, shareSection);
    else modalBody.appendChild(section);
  }

  const div = document.createElement('div');
  div.className = 'extended-comment batch1-comment';
  div.innerHTML = `<span class="comment-author">${comment.author}</span><p class="comment-text">${comment.text}</p>`;
  section.appendChild(div);
};

window.batch1_comments_applied = true;


// ============================================================
// REMAINING EXTENDED COMMENTS
// ============================================================
const REMAINING_COMMENTS = {
  "n4": [
    {
      "author": "Crisóstomo · Homilía III sobre Hebreos",
      "text": "Los ángeles son espíritus ministradores; Cristo es el Señor a quien sirven. La superioridad no es de grado, sino de especie: los ángeles son criaturas; Cristo es el Hijo. Su ministerio está ordenado para los herederos de la salvación, no para sí mismos. Cuanto más altos los ángeles, más deben humillarse ante el Hijo."
    },
    {
      "author": "Richard Bauckham · Jesús y el Dios de Israel",
      "text": "Hebreos 1:14 redefine el ministerio angélico en relación con la salvación cristiana. Los ángeles no son objeto de adoración, sino servidores de los que heredan la salvación. Esto contrasta con el judaísmo contemporáneo que exaltaba a los ángeles como mediadores de la ley (cf. Heb 2:2). Cristo es superior a la ley misma, y por tanto a sus mediadores angélicos."
    }
  ],
  "n5": [
    {
      "author": "Cirilo de Alejandría · Comentario a Juan",
      "text": "Cristo no se avergüenza de llamar hermanos a los santificados. Esta fraternidad nace de la encarnación: el Hijo de Dios se hizo hombre para hacernos hijos del Padre. No es adopción externa, sino participación de su naturaleza. El que santifica y los santificados son \"de uno\": de un mismo Padre, de una misma naturaleza humana asumida."
    },
    {
      "author": "Hugh Martin · The Shadow of Calvary",
      "text": "La cita del Salmo 22:22 (\"anunciaré tu nombre a mis hermanos\") en Hebreos 2:12 muestra que el Cristo resucitado sigue proclamando el nombre del Padre en medio de su Iglesia. Su sacerdocio no cesa: él santifica continuamente a los suyos, llamándolos hermanos. Esta fraternidad es la base de nuestra confianza ante Dios."
    }
  ],
  "n6": [
    {
      "author": "Atanasio · Sobre la Encarnación",
      "text": "Cristo venció a la muerte no negándola, sino sufriendo. Lo que parecía la mayor victoria del diablo se convirtió en su ruina. El médico tomó el veneno para quebrarlo desde dentro. La muerte, que era terror, se vuelve sueño para los que están en Cristo. Por eso el cristiano puede morir con esperanza, no con temor."
    },
    {
      "author": "Herman Bavinck · Nuevos Comentarios a Heidelberg",
      "text": "El temor de la muerte es esclavitud. Mientras el hombre tema a la muerte, vive en servidumbre al diablo que tiene el imperio de la muerte. Cristo destruyó este imperio al morir y resucitar. La muerte ya no es fin, sino paso. El cristiano no está libre de morir, sino libre del temor que paraliza la vida verdadera."
    }
  ],
  "n8": [
    {
      "author": "Teodoretto de Ciro · Sobre Hebreos",
      "text": "Aarón fue elegido no por dignidad propia, sino como tipo del que había de venir. Su sacerdocio mostraba que el hombre no puede acercarse a Dios sin mediador. La debilidad de Aarón — su pecado con el becerro de oro — demostraba que el sacerdocio levítico necesitaba reemplazo por uno perfecto y eterno."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "El sacerdocio de Aarón era hereditario, temporario, y limitado a una tribu. Su fragilidad era pedagógica: mostraba que ningún sacerdote humano podía verdaderamente mediar entre Dios y los hombres. Cristo cumplió y superó a Aarón: eterno (no hereditario), perpetuo (no temporario), y universal (no tribal). El tipo cedió al antitipo."
    }
  ],
  "n11": [
    {
      "author": "Crisóstomo · Homilía XII sobre Hebreos",
      "text": "La muerte de los sacerdotes levíticos era prueba de la insuficiencia del antiguo pacto. Cada muerte exigía un sucesor. Cristo, por vivir siempre, ejerce un sacerdocio que no necesita relevo: él permanece. La mortalidad de Leví apunta a la inmortalidad de Cristo, verdadero sacerdote según el orden de Melquisedec."
    },
    {
      "author": "Philip Hughes · Comentario a Hebreos",
      "text": "El argumento de Hebreos 7:23-24 es de una lógica implacable: los sacerdotes levíticos morían, por tanto su sacerdocio era discontinuo; Cristo vive para siempre, por tanto su sacerdocio es \"inmutable\" (aparabaton). La palabra griega significa que no pasa a otro. Cristo no transfiere su sacerdocio: lo ejerce eternamente."
    }
  ],
  "n13": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Cristo salva perpetuamente a los que se acercan a Dios por él. La intercesión de Cristo es la continuación viva de su sacrificio. No se limitó a morir; vive para siempre intercediendo. Quien se acerca por él encuentra al Padre siempre dispuesto, porque el Hijo está siempre de pie ante el trono, presentando sus méritos."
    },
    {
      "author": "John Owen · Sobre Hebreos VII",
      "text": "\"Viviente para interceder\" no es oración verbal continua, sino el estado permanente de Cristo ante el Padre. Su presencia glorificada con las marcas de la cruz es intercesión perpetua. Por eso \"puede salvar perpetuamente\": su salvación no se agota, porque su intercesión no cesa. Los que se acercan por él son aceptados siempre."
    }
  ],
  "n14": [
    {
      "author": "Crisóstomo · Homilía XIII sobre Hebreos",
      "text": "El trono de Dios es ahora trono de gracia para los que vienen por Cristo. La confianza no es presunción, sino fe fundada en nuestro Sumo Sacerdote. Acércate cuando necesites, no cuando merezcas; el oportuno socorro llega a tiempo. Cristo pasó por el cielo, pero no se olvidó de nuestra debilidad."
    },
    {
      "author": "R.C. Sproul · La Santidad de Dios",
      "text": "El \"trono de gracia\" es una paradoja gloriosa: el trono de la majestad divina se vuelve trono de acogida. Solo es posible porque Cristo, el Sumo Sacerdote, abrió el acceso con su sangre. Acercarse \"confiadamente\" (meta parrhesias) no significa con descaro, sino con libertad de hijos, no con terror de esclavos."
    }
  ],
  "n18": [
    {
      "author": "Gregorio Magno · Moralía sobre Job",
      "text": "La repetición de los sacrificios era confesión de debilidad. Si el sacrificio hubiera sido perfecto, no habría necesitado repetirse. La ley tenía la sombra, no la sustancia; dibujaba el pecado sin borrarlo. Cada nuevo sacrificio recordaba que el anterior no había bastado. La ley era pedagogo hacia Cristo."
    },
    {
      "author": "Tom Schreiner · Comentario a Hebreos",
      "text": "Hebreos 10:1-4 argumenta con lógica implacable: si la ley pudiera perfeccionar al adorador, los sacrificios cesarían. Pero la repetición anual del día de la expiación era \"memoria de pecados\" — recordatorio de que el problema seguía. La ley no podía quitar el pecado; solo podía señalarlo. Cristo es la sustancia que la sombra anunciaba."
    }
  ],
  "n19": [
    {
      "author": "Agustín de Hipona · De Trinitate",
      "text": "La perfección de los santificados no es de nuestra virtud, sino de la imputación. Cristo nos hace perfectos ante Dios por su sola ofrenda. La santificación crece en nosotros subjetivamente, pero nuestra aceptación ya es completa objetivamente. Dios nos ve en Cristo, no en nosotros mismos."
    },
    {
      "author": "John Murray · Redención consumada y aplicada",
      "text": "\"Perfectos para siempre\" (Heb 10:14) es perfecto de estado, no de grado. Es la perfección forense de la justificación, no la perfección subjetiva de la gloria. La diferencia entre la santificación definitiva (que es completa en Cristo) y la santificación progresiva (que crece en nosotros) sostiene la doctrina de la perseverancia."
    }
  ],
  "n20": [
    {
      "author": "Crisóstomo · Homilía XXXIV sobre Hebreos",
      "text": "Los sacrificios espirituales sustituyen a los ceremoniales. Ya no hay altar de animales, sino altar de labios. La alabanza y el bien al prójimo son los sacrificios del nuevo pacto: aceptados no por sí mismos, sino \"por medio de él\". Sin Cristo, ni la alabanza es sacrificio; con Cristo, toda vida es liturgia."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 13:15-16 redefine el culto cristiano: sacrificio de labios (alabanza) y sacrificio de manos (bienes). No hay templo ni altar material; el creyente mismo es altar y sacerdote. Estos sacrificios son agradables a Dios porque son ofrecidos \"por medio de él\" — por Cristo, el verdadero altar."
    }
  ],
  "n21": [
    {
      "author": "Juan Calvino · Comentario a Génesis",
      "text": "Dios juró por sí mismo porque no había mayor. La promesa a Abraham tiene dos garantías: la palabra de Dios y el juramento de Dios. Cristo es el cumplimiento de esta doble garantía inmutable. La fe de Abraham mira al Cristo que vendría; nuestra fe mira al Cristo que vino y volverá."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "La promesa a Abraham (Gn 12:1-3) tiene dimensión cósmica: \"en ti serán benditas todas las familias de la tierra\". Hebreos 6:13-15 cita este episodio para mostrar que la esperanza cristiana descansa en promesa inmutable, no en ley temporal. Abraham esperó pacientemente y obtuvo la promesa; nosotros esperamos al mismo Dios fiel."
    }
  ],
  "n22": [
    {
      "author": "Atanasio · Sobre la Encarnación",
      "text": "El pacto del Sinaí fue sellado con sangre de animales y descansaba en obediencia humana. Por eso fue roto. El nuevo pacto descansa en la obediencia de Cristo y la sangre de su sacrificio inmutable. La diferencia no es de detalle, sino de fundamento: ley vs promesa, obediencia humana vs obediencia de Cristo."
    },
    {
      "author": "N.T. Wright · El Nuevo Testamento y el Pueblo de Dios",
      "text": "El Sinaí fue teofanía aterradora: humo, truenos, trompeta, prohibición de acercarse. La ley era buena pero débil por la carne (Ro 8:3). El nuevo pacto no abroga la ley, sino que la interioriza: escrita en el corazón por el Espíritu. La diferencia no es moral sino pneumatológica: el Espíritu cumple lo que la letra no podía."
    }
  ],
  "n25": [
    {
      "author": "Agustín de Hipona · De Spiritu et Littera",
      "text": "La ley exterior escrita en piedra solo acusaba; la ley interior escrita por el Espíritu en el corazón transforma. El nuevo pacto no es nueva obligación, sino nueva capacidad: Dios mismo obra en nosotros el querer y el hacer. La ley se vuelve deseo, no imposición: amamos lo que Dios ama porque su Espíritu está en nosotros."
    },
    {
      "author": "Herman Ridderbos · Pablo: Teólogo del Nuevo Testamento",
      "text": "El \"corazón\" en Hebreos 8:10 es la totalidad del ser interior: mente, voluntad, afecto. La ley escrita ahí no es memorización, sino transformación. El Espíritu Santo es el dedo de Dios que escribe, cumpliendo la promesa de Jeremías. Esta interioridad es la diferencia esencial entre los dos pactos."
    }
  ],
  "n26": [
    {
      "author": "Jerónimo · Comentario a Jeremías",
      "text": "El olvido divino es misterio de gracia. Dios no pierde la memoria; decide no recordar. En el nuevo pacto, los pecados no solo son perdonados, sino sepultados en el olvido divino. No hay más recordatorio ni memoria acusadora. El sacrificio de Cristo satisface la justicia y apaga la acusación: Dios no recuerda lo que ya fue juzgado en Cristo."
    },
    {
      "author": "John Stott · La Cruz de Cristo",
      "text": "\"No me acordaré de sus pecados\" (Heb 8:12) es la consecuencia del juicio sustitutivo. Cuando Dios juzga al Hijo en nuestro lugar, su justicia queda satisfecha. Ya no hay base para recordatorio: la deuda fue pagada. El olvido divino no es amnesia, sino absolución judicial. Dios \"olvida\" porque ya no hay nada que recordar."
    }
  ],
  "n27": [
    {
      "author": "Crisóstomo · Homilía XV sobre Hebreos",
      "text": "El tabernáculo fue una copia visible del cielo. Su disposición misma era enseñanza: el velo, el lugar santo, el santísimo; todo mostraba la distancia entre el hombre y Dios. Cristo es la realidad; el tabernáculo era la lección visible. Cuando la realidad llega, la sombra cesa."
    },
    {
      "author": "Greg Beale · El Templo y la Misión de la Iglesia",
      "text": "El tabernáculo del Éxodo era modelo (typos) del santuario celestial. Cada detalle — el arca, el candelabro, el altar — apuntaba a la realidad espiritual. Cristo es el verdadero tabernáculo (Jn 1:14: \"habitó entre nosotros\" = \"tabernaculizó\"). Su encarnación es la verdadera presencia de Dios entre los hombres."
    }
  ],
  "n28": [
    {
      "author": "Filón de Alejandría · Sobre la Vida de Moisés",
      "text": "El Lugar Santísimo era el recinto más sagrado, separado por el velo. Solo el sumo sacerdote entraba, una vez al año, con sangre. La soledad del lugar, la rareza de la entrada, la sangre necesaria — todo proclamaba: el acceso a Dios no es casual, sino mediado, costoso, sagrado."
    },
    {
      "author": "Richard Gaffin · Perspectivas Pentecostales",
      "text": "El Espíritu Santo enseñaba con el velo mismo (Heb 9:8). Mientras estuviera en pie, el camino al santísimo no estaba abierto. Esto no era ley ceremonial accidental, sino profecía visible: la separación perduraría hasta que Cristo abriera el camino con su carne partida. El velo era predicación silenciosa de la cruz."
    }
  ],
  "n30": [
    {
      "author": "Cirilo de Alejandría · Comentario a Lucas",
      "text": "La carne de Cristo es el velo. Su pasión lo rasgó, abriendo el camino al santísimo. Lo que fue mostrado en figura en el Éxodo se cumplió en el Gólgota: el velo rasgado es el cuerpo herido de Cristo. Por su muerte, entramos al lugar santísimo; por sus llagas, somos curados."
    },
    {
      "author": "N.T. Wright · Jesús y la Victoria de Dios",
      "text": "El rasgamiento del velo (Mt 27:51) es teológico: indica el fin del sistema del templo. El acceso a Dios ya no es por sacerdocio levítico y sacrificios, sino por la sangre de Cristo. Hebreos 10:20 interpreta el velo como la carne de Cristo: rasgado en la cruz, abre el acceso al Padre para todos los que creen."
    }
  ],
  "n32": [
    {
      "author": "Crisóstomo · Homilía XIX sobre Hebreos",
      "text": "Cristo no solo abrió el camino, sino que él es el camino. Es nuevo porque no existía antes de su muerte; es vivo porque él vive siempre. No hay renovación ni sucesión: una vez abierto, permanece abierto. La sangre de Cristo es el sello permanente del acceso."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 10:20 describe el acceso cristiano como \"camino nuevo y vivo\". Nuevo (prosphaton) = recién abierto, nunca antes accesible. Vivo (zōsa) = que da vida, no estático. El contraste con el viejo camino (limitado, temporario, mortal) es absoluto. Cristo es a la vez camino, puerta, y vívida realidad de acceso."
    }
  ],
  "n33": [
    {
      "author": "Crisóstomo · Homilía V sobre Hebreos",
      "text": "La advertencia es seria: descuidar la salvación es más peligroso que rechazar la ley. La gracia no ablanda la severidad del juicio; la intensifica. Mayor luz, mayor responsabilidad. La salvación es \"tan grande\" que su desprecio es proporcionalmente grave. El cristiano no puede vivir con indiferencia lo que costó la sangre del Hijo."
    },
    {
      "author": "John Owen · Sobre la Apostasía",
      "text": "Hebreos 2:3 no va a los débiles, sino a los que han gustado profundamente y luego apostatan. La imposibilidad no es absoluta en Dios, sino moral: no hay otro sacrificio que el de Cristo. Rechazado éste, no queda ofrenda por el pecado. La gracia recibida con ligereza puede ser perdida con eternidad."
    }
  ],
  "n34": [
    {
      "author": "Agustín de Hipona · Enarrationes in Psalmos 94",
      "text": "El Salmo 95 fue escrito siglos después del desierto, pero el Espíritu habla \"hoy\". La palabra \"hoy\" hace actual cada advertencia. Lo que Israel hizo en Cades-barnea sigue siendo la tentación permanente del pueblo de Dios: oír la voz y endurecer el corazón. El \"hoy\" del Espíritu no pasa."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "El Salmo 95 convierte el episodio histórico de Cades en advertencia perpetua. Israel cayó por incredulidad después de ver las obras de Dios en Egipto. La Iglesia cristiana, que ha visto mayor revelación en Cristo, tiene mayor responsabilidad. El reposo escatológico permanece abierto, pero el endurecimiento puede cerrar su entrada."
    }
  ],
  "n35": [
    {
      "author": "Tomás de Aquino · Summa III.87.1",
      "text": "Esta advertencia no niega la posibilidad de arrepentimiento, sino que describe la condición del apostata endurecido. Quien ha gustado del don celestial y recayó deliberadamente, coloca su corazón fuera del alcance de la gracia. No porque Dios no pueda, sino porque el apostata ya no quiere. Su caída es elección, no accidente."
    },
    {
      "author": "Wayne Grudem · Teología Sistemática",
      "text": "Hebreos 6:4-6 describe un caso real: personas que experimentaron profundamente la gracia (iluminación, don celestial, Espíritu, palabra, poderes) y luego apostatan. La \"imposibilidad\" no es absoluta, sino pastoral: renovar al apostata al arrepentimiento equivale a crucificar de nuevo al Hijo de Dios. La apostasía deliberada es blasfemia contra la gracia."
    }
  ],
  "n36": [
    {
      "author": "Agustín de Hipona · De Correptione et Gratia",
      "text": "No se trata de caídas cotidianas, sino de apostasía deliberada. El que conoce la verdad y la rechaza con soberbia se coloca fuera del único sacrificio. La gracia no tiene sustituto. Si Cristo es rechazado después de ser conocido, no queda otra ofrenda por el pecado. La luz rechazada se vuelve tinieblas mayores."
    },
    {
      "author": "John Owen · La Apostasía de Hebreos",
      "text": "Hebreos 10:26-27 describe pecado \"voluntario\" (hekousiōs) — no actos individuales de pecado, sino apostasía consciente y persistente. El que así peca, \"ya no queda más sacrificio por los pecados\". La \"horrenda expectación de juicio\" es el estado del que ha despreciado al Hijo de Dios y la sangre del pacto."
    }
  ],
  "n37": [
    {
      "author": "Crisóstomo · Homilía XXXII sobre Hebreos",
      "text": "Dios habló en Sinaí con terremoto; habla ahora desde el cielo por su Hijo. Rechazar esta palabra es mayor pecado que el de Israel en el desierto. La gracia no reduce la santidad de Dios; la exalta. \"Nuestro Dios es fuego consumidor\": no para los suyos, sino para todo lo que se opone a su santidad."
    },
    {
      "author": "R.C. Sproul · La Santidad de Dios",
      "text": "Hebreos 12:25-29 advierte que el rechazo de la palabra del Hijo trae mayor juicio que el rechazo de la ley. Dios habló en Sinaí con temblor; habla ahora desde el cielo con gracia. Pero la gracia despreciada se vuelve juicio más severo. El \"fuego consumidor\" es la santidad de Dios que no puede tolerar el pecado, y que purifica o consume."
    }
  ],
  "n39": [
    {
      "author": "Orígenes · Homilía VI sobre Hebreos",
      "text": "La fe es sustancia: da posesión presente de lo que se espera. No es opinión, sino fundamento real. Es \"demostración\" (elenchos) porque da evidencia de lo invisible. El creyente ve lo que el ojo no ve, porque su fe es órgano de realidades eternas. La fe verdadera tiene base objetiva, no subjetiva: la Palabra de Dios."
    },
    {
      "author": "Herman Bavinck · Nuevos Comentarios a Heidelberg",
      "text": "Hebreos 11:1 define la fe como \"hypostasis\" (sustancia, fundamento real) y \"elenchos\" (prueba, convicción). No es fe ciega, sino fe fundada en la Palabra. La fe cristiana no es salto al vacío, sino descanso en la promesa de Dios. Da certeza de lo futuro y evidencia de lo invisible porque Dios, que no puede mentir, lo ha prometido."
    }
  ],
  "n40": [
    {
      "author": "Juan Calvino · Comentario a Génesis",
      "text": "Abel es el primer mártir y el primer creyente. Su fe no estaba en la ofrenda misma, sino en lo que la ofrenda significaba: la sangre del Cordero prometido. Por eso su sacrificio fue \"más excelente\": miraba por la promesa. Caín ofreció frutos de la tierra, sin fe; Abel ofreció sangre, con fe. La diferencia estaba en el corazón, no en el don."
    },
    {
      "author": "Greg Beale · El Libro de las Revelaciones",
      "text": "Hebreos 11:4 dice que Abel \"muerto, aún habla\". Su sangre clamó desde la tierra (Gn 4:10); su fe sigue testificando. Abel es tipo de Cristo: el Justo muerto por el injusto. Cristo es el verdadero Abel cuya sangre \"habla mejor que la de Abel\" (Heb 12:24) — no pidiendo venganza, sino dando perdón."
    }
  ],
  "n41": [
    {
      "author": "Crisóstomo · Homilía XXII sobre Hebreos",
      "text": "Enoc fue un tipo de la inmortalidad futura. Su traslación mostró que el camino a Dios no es la muerte, sino la comunión. Caminar con Dios es el resumen de la vida piadosa; agradarle, la evidencia de la fe. Sin fe es imposible agradar a Dios: la fe es la única actitud coherente ante el Dios que es y que recompensa a los que le buscan."
    },
    {
      "author": "John Owen · Sobre Hebreos XI",
      "text": "Enoc, \"traspuesto para no ver muerte\", es figura del creyente que ya tiene vida eterna. La traslación fue milagro, pero el principio espiritual: la comunión con Dios es vida que la muerte no puede extinguir. \"Sin fe es imposible agradar a Dios\" (Heb 11:6): la fe es condición no de mérito, sino de recepción."
    }
  ],
  "n42": [
    {
      "author": "Agustín de Hipona · De Civitate Dei XV",
      "text": "Noé creyó lo increíble: un diluvio que no se había visto. Su fe condenó al mundo porque mostró que la salvación venía solo por la obediencia a Dios. El arca era tipo de Cristo: refugio único ante el juicio. Noé fue \"heredero de la justicia que viene por la fe\": la primera vez que aparece esta expresión en la Escritura."
    },
    {
      "author": "Peter Leithart · Comentario a Hebreos",
      "text": "Noé construyó un arca en tierra seca por fe. Su obediencia era absurda para el mundo, pero salvó a su casa. Hebreos 11:7 muestra que la fe actúa sobre lo invisible y futuro. El arca es tipo de Cristo: el único refugio ante el juicio final. La fe de Noé condenó al mundo incrédulo y lo hizo heredero de la justicia."
    }
  ],
  "n43": [
    {
      "author": "Agustín de Hipona · De Civitate Dei XVII",
      "text": "Abraham buscó la ciudad celestial, no la terrenal. La tierra prometida era figura; la patria verdadera está en los cielos. La peregrinación terrenal del creyente sigue el modelo del patriarca: caminar hacia lo que no se ve, esperar lo que no se tiene, confiar en quien promete sin mostrar."
    },
    {
      "author": "N.T. Wright · Surprised by Hope",
      "text": "Abraham esperaba \"la ciudad que tiene fundamentos, cuyo arquitecto y constructor es Dios\" (Heb 11:10). Esta no es la Jerusalén terrenal, sino la celestial — la nueva Jerusalén que descenderá del cielo (Ap 21). La fe de Abraham era escatológica: miraba más allá de Canaán a la consumación final del pueblo de Dios."
    }
  ],
  "n44": [
    {
      "author": "Crisóstomo · Homilía XXIV sobre Hebreos",
      "text": "La fe de Sara descansó en la fidelidad del que promete, no en sus propias fuerzas. La concepción milagrosa de Isaac era figura del nacimiento espiritual: vida de la muerte, simiente de la esterilidad, hijo de la promesa. Sara creyó que Dios era fiel, y recibió fuerza para concebir."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "Isaac es el hijo de la promesa, no de la naturaleza. Su concepción milagrosa prefigura el nacimiento virginal de Cristo. La fe de Sara (Heb 11:11) juzgó fiel al que promete. El verdadero Israel nace de promesa, no de carne. Pablo desarrolla esto en Gálatas 4: el Israel de Dios es el de la promesa, como Isaac."
    }
  ],
  "n45": [
    {
      "author": "Atanasio · Sobre la Encarnación",
      "text": "Moisés sufrió \"el oprobio de Cristo\" siglos antes de la encarnación. La comunión con el pueblo de Dios es comunión con Cristo. El Mesías estaba presente en su pueblo; el oprobio de Israel era el oprobio del Ungido. Moisés estimó ese oprobio como mayores riquezas que los tesoros de Egipto: vio al Invisible."
    },
    {
      "author": "John Owen · Sobre Hebreos XI",
      "text": "Hebreos 11:26 es cristológicamente profundo: Moisés sufrió \"el oprobio del Cristo\" (ton oneidismon tou Christou). El Cristo estaba presente en su pueblo antes de la encarnación. La comunión con el pueblo de Dios es comunión con Cristo. Los tesoros de Egipto eran temporales; el oprobio de Cristo es eterno en su valor."
    }
  ],
  "n46": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "La fe divide mares y derriba muros. Lo imposible para la naturaleza es instrumento de la fe. El Mar Rojo se abrió por fe; las murallas de Jericó cayeron por fe. Estos hechos no son leyendas; son testimonios de que Dios pelea por los que confían en su palabra. La fe obra por amor y vence por obediencia."
    },
    {
      "author": "Richard Pratt · Comentario a Hebreos",
      "text": "Hebreos 11:29-30 resume dos hazañas de fe: el paso del Mar Rojo (Éx 14) y la caída de Jericó (Jos 6). Ambas fueron imposibles humanamente. La fe no calcula probabilidades, sino que obedece la palabra de Dios. El mar se abrió caminando, no esperando; los muros cayeron rodeando, no atacando. La fe obra por obediencia, no por estrategia."
    }
  ],
  "n47": [
    {
      "author": "Crisóstomo · Homilía XXVII sobre Hebreos",
      "text": "Los patriarcas no están muertos; son testigos vivos. Como atletas que ya terminaron su carrera, animan a los que aún corren. La Iglesia del cielo y de la tierra es una sola; los santos del pasado no son espectadores lejanos, sino familia que alienta. Estamos rodeados por su testimonio."
    },
    {
      "author": "Herman Bavinck · Nuevos Comentarios a Heidelberg",
      "text": "La \"nube de testigos\" (Heb 12:1) no es nube de espectadores pasivos, sino de mártires (martyrōn) cuyo testimonio vive. Su fe terminada alienta nuestra fe en curso. La comunión de los santos trasciende el tiempo: Abraham, Moisés, los profetas son familia que rodea al creyente que corre con paciencia la carrera que tiene por delante."
    }
  ],
  "n49": [
    {
      "author": "Crisóstomo · Homilía XXVI sobre Hebreos",
      "text": "El reposo de Dios desde la creación apunta a un reposo más profundo que el de Canaán. Hay un reposo eterno que permanece abierto. El salmista, siglos después de Josué, todavía habla de \"hoy\": el reposo no fue cerrado. La Iglesia cristiana entra a ese reposo escatológico por fe, no por conquista territorial."
    },
    {
      "author": "Richard Gaffin · Perspectivas Pentecostales",
      "text": "Hebreos 4:4-5 vincula el reposo de Dios en Génesis 2:2 con el reposo escatológico del pueblo de Dios. El séptimo día de la creación prefigura el \"reposo sabático\" del pueblo de Dios (Heb 4:9). El reposo no es solo cesación de trabajo, sino comunión consumada con Dios. Cristo es el verdadero Josué que conduce a ese reposo."
    }
  ],
  "n50": [
    {
      "author": "Agustín de Hipona · Sermón sobre el Reposo",
      "text": "El reposo se esfuerza, no se padece. La fe no es pasividad, sino diligencia. La advertencia es real: el ejemplo de Israel es advertencia viva. Entrar al reposo exige creer hoy y no endurecer el corazón. La perseverancia es condición de la entrada, pero es perseverancia en fe, no en mérito."
    },
    {
      "author": "John Piper · Future Grace",
      "text": "Hebreos 4:11 llama a la \"diligencia\" (spoudasōmen) para entrar al reposo. Esto no es legalismo, sino fe activa. El reposo escatológico se obtiene perseverando en fe, no abandonando la confianza. El ejemplo de Israel que no entró por incredulidad es advertencia: la fe que no persevera no es fe verdadera."
    }
  ],
  "n52": [
    {
      "author": "Agustín de Hipona · De Civitate Dei",
      "text": "La Ciudad de Dios no es de este mundo. El cristiano es peregrino en la tierra y ciudadano del cielo. Buscar la ciudad venidera no es huir de la tierra, sino vivirla sin idolatrarla. No tenemos aquí ciudad permanente; la que buscamos es eterna."
    },
    {
      "author": "N.T. Wright · Surprised by Hope",
      "text": "Hebreos 13:14 (\"no tenemos aquí ciudad permanente, sino que buscamos la venidera\") no es dualismo platónico. La \"ciudad venidera\" es la nueva Jerusalén que descenderá del cielo (Ap 21). El cristiano no abandona el mundo, sino que vive en él como peregrino, esperando la renovación cósmica que Cristo traerá."
    }
  ],
  "n53": [
    {
      "author": "Crisóstomo · Homilía XXIV sobre Hebreos",
      "text": "Los patriarcas vivieron y murieron sin recibir lo prometido. Pero su fe no fue vana: la vieron de lejos y la saludaron. Dios se avergüenza de ser llamado Dios de los tales: preparó una ciudad para ellos. La verdadera fe tiene paciencia eterna: espera lo que no recibe, porque confía en quien promete."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 11:13-16 muestra la paradoja de la fe: los patriarcas murieron sin recibir la promesa. Pero no la perdieron: la vieron de lejos, la saludaron, la confesaron. La fe verdadera no exige cumplimiento inmediato; descansa en la fidelidad del que promete. Dios \"no se avergüenza\" de ser llamado su Dios: se gloría en los peregrinos fieles."
    }
  ],
  "n56": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "La inmutabilidad de Cristo es ancla del alma. Cambian las circunstancias, las épocas, las modas; Cristo permanece. Ayer en su encarnación, hoy en su intercesión, por los siglos en su reino. La misma gracia, la misma verdad, el mismo Señor. Por eso la Iglesia puede atravesar siglos sin perder su fundamento."
    },
    {
      "author": "John Owen · Sobre Hebreos XIII",
      "text": "Hebreos 13:8 cita el Salmo 102:25-27, aplicado a Cristo. El cielo y la tierra pasarán, pero Cristo permanece. \"El mismo\" (ho autos) afirma la identidad personal del Hijo eterno. En un mundo cambiante, Cristo es inmutable: su gracia no se agota, su verdad no se altera, su poder no disminuye. Ancla del alma en toda tempestad."
    }
  ],
  "n57": [
    {
      "author": "Agustín de Hipona · De Civitate Dei XX",
      "text": "La ciudad que tiene fundamentos no es terrenal. Dios es su arquitecto y constructor. Apocalipsis muestra su consumación: la nueva Jerusalén que desciende del cielo. La peregrinación termina en la ciudadanía eterna. El cristiano camina hacia lo que Dios preparó desde antes de la fundación del mundo."
    },
    {
      "author": "G.K. Beale · Comentario a Apocalipsis",
      "text": "Hebreos 11:10 mira hacia \"la ciudad que tiene fundamentos, cuyo arquitecto y constructor es Dios\". Apocalipsis 21 muestra esa ciudad descendiendo: la nueva Jerusalén, esposa del Cordero. La esperanza de los patriarcas se cumple en la consumación: Dios habita con los hombres en ciudad eterna, sin templo, sin mar, sin muerte."
    }
  ],
  "n58": [
    {
      "author": "Atanasio · Sobre la Encarnación",
      "text": "Cristo es el verdadero Cordero pascual. Como el cordero del Éxodo debía ser sin mancha y sus huesos no debían ser quebrados, así Cristo cumplió el tipo eterno en su pasión. Juan el Bautista lo señala: \"He aquí el Cordero de Dios que quita el pecado del mundo\". La Pascua judía encuentra en Cristo su cumplimiento."
    },
    {
      "author": "Herman Ridderbos · El Matrimonio del Cordero",
      "text": "Cristo como Cordero cumple la tipología pascual. El cordero del Éxodo debía ser sin defecto, macho, de un año, inmolado al atardecer, con sangre aplicada a los postes. Cristo: sin pecado, varón, en la plenitud de su vida, muerto al atardecer, su sangre aplicada a los creyentes. La Pascua era sombra; Cristo es sustancia."
    }
  ],
  "n59": [
    {
      "author": "Crisóstomo · Homilía sobre 1 Pedro",
      "text": "El precio de nuestra redención no fue oro o plata, sino la sangre preciosa del Hijo de Dios. Por eso pertenecemos a Dios, no a nosotros mismos. La redención es cambio de señorío: fuimos esclavos del pecado y la muerte; ahora somos siervos de la justicia. La sangre de Cristo es la moneda del reino eterno."
    },
    {
      "author": "John Stott · La Cruz de Cristo",
      "text": "Hebreos 9:14 y 1 Pedro 1:18-19 vinculan la sangre de Cristo con la redención. \"Redimir\" (apolutroō) significa liberar pagando un precio. El precio no fue metafórico: fue la vida del Hijo de Dios derramada. Por eso el creyente pertenece a Dios: fue comprado. La cruz es transacción, no solo demostración de amor."
    }
  ],
  "n60": [
    {
      "author": "Filón de Alejandría · Sobre la Decálogo",
      "text": "Sinaí mostraba la santidad de Dios bajo la ley: fuego, oscuridad, temblor, trompeta. El pueblo no podía soportar la teofanía; aun Moisés temblaba. La ley no podía salvar; solo mostrar la distancia. El cristiano no viene a Sinaí, sino a Sión. Pero recordar Sinaí es aprender a temer al Dios santo."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 12:18-21 describe el Sinaí como monte de terror. La ley vino con truenos y oscuridad; aun los animales que tocaran el monte debían morir. Esto no es leyenda, sino pedagogía: la santidad de Dios es mortal para el pecador. El cristiano viene a Sión, pero la diferencia no anula la santidad; la cumple en gracia."
    }
  ],
  "n61": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Moisés fue fiel como siervo; Cristo lo es como Hijo. La fidelidad es la misma; la dignidad es infinitamente distinta. Moisés testified de Cristo; Cristo es el cumplimiento. La casa de Dios pertenece al Hijo, no al siervo. Por eso Cristo es digno de mayor gloria que Moisés, como el constructor tiene más honor que la casa."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "Hebreos 3:1-6 contrasta a Moisés (fiel siervo) con Cristo (Hijo fiel). Moisés fue testigo de lo que se iba a decir; Cristo es el cumplimiento. La casa de Dios es la Iglesia, y Cristo es el Hijo sobre ella. La superioridad no es de fidelidad (ambos fueron fieles), sino de identidad: Hijo vs siervo, constructor vs casa."
    }
  ],
  "n62": [
    {
      "author": "Juan Calvino · Comentario a Hebreos",
      "text": "Doble ancla: la promesa y el juramento. Dios no puede mentir; y al jurar por sí mismo, doblemente se compromete. Esta esperanza entra detrás del velo; es decir, llega a la presencia misma de Dios. La fe tiene ancla en el santísimo, donde Cristo entró como precursor."
    },
    {
      "author": "Richard Pratt · Comentario a Hebreos",
      "text": "Hebreos 6:16-19 argumenta desde la práctica humana: el juramento pone fin a toda controversia. Si los hombres creen un juramento, cuánto más el juramento de Dios. La esperanza cristiana tiene doble inmutabilidad: la promesa y el juramento. Por eso el creyente tiene \"un ancla del alma, segura y firme, que penetra hasta dentro del velo\"."
    }
  ],
  "n63": [
    {
      "author": "Crisóstomo · Homilía XI sobre Hebreos",
      "text": "El ancla no está en la tierra, sino en el cielo. No se lanza al mar, sino detrás del velo. Cristo mismo es quien la sostiene. Mientras el creyente es batido por la tormenta, su alma está firme porque está atada al santísimo. Cristo es precursor: entró primero, y nosotros estamos atados a él."
    },
    {
      "author": "John Piper · Future Grace",
      "text": "Hebreos 6:19-20 usa la imagen del ancla para la esperanza cristiana. Las anclas normales se hunden en el mar; esta entra \"dentro del velo\" — al santuario celestial donde Cristo entró como precursor. La esperanza no es optimismo, sino cordón atado a Cristo glorificado. Donde está el ancla, está el barco; donde está Cristo, está la Iglesia."
    }
  ],
  "n64": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "El pacto es eterno porque descansa en la sangre de Cristo. El Pastor dio su vida por las ovejas. La resurrección es prueba del pacto cumplido. Por eso el pueblo es santificado y capacitado para hacer la voluntad de Dios. El Pastor y las ovejas, el Mediador y el pueblo, están unidos en pacto eterno."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "Hebreos 13:20-21 describe el pacto como \"eterno\" — no temporario como el del Sinaí. La sangre del pacto es la de Cristo, derramada una vez para siempre. El Pastor resucitado garantiza la continuidad del pacto. La consecuencia: Dios obra en los suyos \"lo que es agradable delante de él por Jesucristo\". El pacto eterno es obra trinitaria."
    }
  ],
  "n65": [
    {
      "author": "Atanasio · Carta a Adelphus",
      "text": "El Salmo 2 anuncia la institución del Rey-Mesías. La generación eterna del Hijo se manifesta en su resurrección y entronización. \"Hoy te he engendrado\" se cumple en la resurrección (Hch 13:33), no en la encarnación. Cristo es el Rey ungido que hereda las naciones."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "Hebreos 1:5 cita el Salmo 2:7 (\"mi Hijo eres tú, yo te he engendrado hoy\"). El \"hoy\" no es día calendárico, sino eterno: la generación del Hijo es eterna. Pero se aplica proféticamente a la resurrección (Hch 13:33), entronización y filiación mesiánica declarada. Cristo es el Rey del Salmo 2, heredero de las naciones."
    }
  ],
  "n66": [
    {
      "author": "Juan Calvino · Comentario a los Salmos",
      "text": "El Salmo 110 es el texto del AT más citado en el NT. Combina realeza y sacerdocio en una sola persona. Cristo es Señor sentado a la diestra, y sacerdote eterno. Ningún ángel, ningún rey terrenal, puede igualarlo. David lo llama \"Señor\" — el Mesías es más que descendiente de David, es su Señor."
    },
    {
      "author": "Peter O'Brien · Comentario a Hebreos",
      "text": "Hebreos 1:13 cita el Salmo 110:1: \"siéntate a mi diestra hasta que ponga a tus enemigos por estrado de tus pies\". Cristo reina ahora, esperando la consumación final. El Salmo 110:4 (\"sacerdote para siempre según el orden de Melquisedec\") es la clave del argumento central de Hebreos: Cristo es Rey-Sacerdote eterno."
    }
  ],
  "n68": [
    {
      "author": "Agustín de Hipona · Enarrationes in Psalmos 8",
      "text": "El Salmo 8 habla del hombre en general, pero solo se cumple en Cristo. Él es el Hijo del Hombre que bajó para ser coronado. La corona viene después de la muerte. La humillación es camino a la gloria. Cristo fue hecho \"un poco menor que los ángeles\" por su pasión, para ser coronado de gloria y honra."
    },
    {
      "author": "G.K. Beale · El Templo y la Misión de la Iglesia",
      "text": "Hebreos 2:6-9 cita el Salmo 8 aplicándolo a Cristo. El Salmo celebra la dignidad humana dada en la creación; Hebreos muestra que esa dignidad solo se realiza en Cristo. \"Coronado de gloria y honra a causa del padecimiento de la muerte\": la gloria escatológica viene por la cruz. Cristo es el Hijo del Hombre que recupera para la humanidad lo perdido en Adán."
    }
  ],
  "n69": [
    {
      "author": "Jerónimo · Comentario a los Salmos",
      "text": "El \"hoy\" del Salmo 95 no se limitó a una época. Cada generación tiene su hoy. El Espíritu Santo habla en cada lectura. La Palabra es viva; su llamada es presente. Endurecer el corazón es desperdiciar el día de la gracia."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "El \"hoy\" del Salmo 95, citado en Hebreos 3:7, hace actual cada advertencia. El Espíritu habla presente, no pasado. Cada generación de la Iglesia recibe el llamado: \"no endurezcáis vuestros corazones\". El reposo escatológico permanece abierto, pero la incredulidad puede cerrar su entrada, como en Cades-barnea."
    }
  ],
  "n70": [
    {
      "author": "Crisóstomo · Homilía XIV sobre Hebreos",
      "text": "Jeremías profetizó el nuevo pacto cuando el antiguo aún funcionaba. Eso prueba su insuficiencia: si el primero hubiera sido perfecto, no se buscaría lugar para un segundo. La profecía misma era juicio del primer pacto: Dios anunciaba su insuficiencia. Pero era también promesa: no dejaría a su pueblo sin pacto verdadero."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "El nuevo pacto de Jeremías 31 no es solo renovación del Sinaítico, sino realidad de naturaleza distinta. El pacto antiguo era exterior: tablas de piedra, ley escrita. El nuevo pacto es interior: ley en el corazón, perdón completo, conocimiento universal de Dios. Cristo es el mediador que lo instituye con su sangre."
    }
  ],
  "n71": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Cristo reúne los dos oficios: rey y sacerdote. En Zacarías se profetizó: \"habrá sacerdote en su trono\". En Cristo, sacerdocio y realeza coinciden: él reina sentándose, y sacerdote se ofrece. Dos oficios en una sola persona. Ni Aarón ni David pudieron unirlos; Cristo los une para siempre."
    },
    {
      "author": "Herman Ridderbos · El Matrimonio del Cordero",
      "text": "Zacarías 6:13 (\"habrá sacerdote en su trono\") prefiguraba a Cristo, el Rey-Sacerdote. Hebreos 8:1 afirma: Cristo \"se sentó a la diestra del trono de la Majestad en los cielos, ministro del santuario\". Realeza y sacerdocio coinciden en una persona. El Rey es Sacerdote; el Sacerdote es Rey. La obra sacerdotal (ofrecerse) y la obra real (reinar) son inseparables en Cristo."
    }
  ],
  "n72": [
    {
      "author": "Atanasio · Sobre la Encarnación",
      "text": "El sacrificio de Cristo tiene eficacia cósmica. No solo purifica a los hombres, sino el santuario celestial mismo. Las figuras se purificaban con sangre animal; la realidad, con la sangre del Hijo. Su muerte santifica el orden cósmico: lo que el pecado de ángeles y hombres manchó, la sangre de Cristo lo limpia."
    },
    {
      "author": "Greg Beale · El Templo y la Misión de la Iglesia",
      "text": "Hebreos 9:23-24 enseña que \"las cosas celestiales mismas\" necesitaban purificación con \"mejores sacrificios\". Esto no significa que el cielo sea pecaminoso, sino que el pecado humano ha contaminado el orden cósmico que el santuario celestial representa. La sangre de Cristo purifica el cosmos, no solo a individuos. Su muerte es cósmicamente eficaz."
    }
  ],
  "n73": [
    {
      "author": "Crisóstomo · Homilía IX sobre Hebreos",
      "text": "La lucha contra la incredulidad es comunitaria. Cada día es \"hoy\". La exhortación mutua es remedio contra el endurecimiento. El pecado engaña aislando; la comunión desengaña. Nadie se salva solo. La Iglesia es cuerpo que se cuida: cada miembro exhorta al otro mientras dure el \"hoy\" de la gracia."
    },
    {
      "author": "Dietrich Bonhoeffer · Vida en Comunidad",
      "text": "Hebreos 3:13 manda exhortarnos mutuamente \"cada día, entre tanto que se dice: Hoy\". El cristiano no puede vivir aislado. El pecado engaña mediante el aislamiento; la fe se fortalece en la comunión. La exhortación mutua no es opción, sino medicina contra la apostasía. El \"hoy\" es presente que se pierde si no se aprovecha."
    }
  ],
  "n74": [
    {
      "author": "John Owen · Sobre Hebreos III",
      "text": "\"Considerad\" (katanoeō) es acción intensa del pensamiento. Cristo es apóstol (enviado del Padre) y sumo sacerdote (que sube al Padre). Considerarlo es la medicina contra la deserción. La contemplación de Cristo es la mejor exhortación: cuanto más le conocemos, más firme es nuestra confianza."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 3:1 llama a Cristo \"apóstol y sumo sacerdote de nuestra profesión\". Apóstol = enviado del Padre (misión descendente). Sumo sacerdote = que sube al Padre (misión ascendente). La fe cristiana se centra en esta persona: el que bajó del cielo para representar a Dios ante nosotros, y subió al cielo para representarnos ante Dios."
    }
  ],
  "n75": [
    {
      "author": "Crisóstomo · Homilía sobre 1 Pedro",
      "text": "Cristo es la piedra angular que une judío y gentil en un solo pueblo sacerdotal. Ya no hay casta sacerdotal; todos los creyentes son sacerdotes. Cada cristiano ofrece sacrificios espirituales y tiene acceso directo al Padre por el único Mediador. El sacerdocio universal es consecuencia del sacerdocio único de Cristo."
    },
    {
      "author": "Martin Lutero · A la Nobleza Cristiana",
      "text": "1 Pedro 2:9 establece el sacerdocio universal de todos los creyentes. No hay casta sacerdotal en el nuevo pacto. Cada cristiano tiene acceso directo a Dios por Cristo. El sacerdocio católico romano de orden es negación del sacerdocio único de Cristo y del sacerdocio universal de los creyentes. Tres verdades: un Mediador, un sacrificio, un sacerdocio universal."
    }
  ],
  "n76": [
    {
      "author": "Agustín de Hipona · De Civitate Dei X",
      "text": "Los sacrificios cristianos no son animales muertos, sino vidas vivas. El cuerpo mismo, santificado, es ofrenda. El culto racional es el del entendimiento entregado, no de la sangre derramada externamente. Toda la vida del creyente es liturgia cuando es ofrecida a Dios por Cristo."
    },
    {
      "author": "John Stott · La Cruz de Cristo",
      "text": "Romanos 12:1 redefine el culto cristiano: el cuerpo mismo, presentado vivo, es sacrificio. No hay templo material ni altar de animales; el creyente es altar, sacerdote y víctima — pero víctima viva. El culto racional (logikē latreia) es respuesta a las misericordias de Dios, no medio de mérito. Toda la vida se vuelve adoración."
    }
  ],
  "n77": [
    {
      "author": "Cirilo de Alejandría · Comentario a 1 Corintios",
      "text": "La Iglesia es ahora el templo de Dios. No hay edificio sagrado en el nuevo pacto; el templo es el pueblo. Donde está el Espíritu, allí habita Dios. Esto es cumplimiento del tabernáculo y del templo: la presencia de Dios ya no es en figura, sino en realidad, por el Espíritu que mora en la Iglesia."
    },
    {
      "author": "G.K. Beale · El Templo y la Misión de la Iglesia",
      "text": "1 Corintios 3:16 y Efesios 2:22 aplican al pueblo de Dios la categoría de templo. La presencia de Dios, antes localizada en un edificio, ahora habita en la comunidad redimida por el Espíritu. La Iglesia es el templo escatológico, cumpliendo lo que el tabernáculo y el templo de Salomón solo figuraban."
    }
  ],
  "n78": [
    {
      "author": "Jerónimo · Comentario a Mateo",
      "text": "El nombre Emmanuel encierra el misterio de la encarnación. Dios se ha hecho hombre para que el hombre pudiera acercarse a Dios. Su presencia ya no es símbolo, sino persona. Emmanuel no es título, sino realidad: Dios habita corporalmente en Cristo, y por Cristo, en su Iglesia."
    },
    {
      "author": "Herman Bavinck · Teología Reformada",
      "text": "Mateo 1:23 cita Isaías 7:14 (\"Emmanuel = Dios con nosotros\"). El nombre es teológico, no solo descriptivo. Cristo es verdaderamente Dios con nosotros: no en figura, sino en persona. La encarnación es el cumplimiento del tabernáculo: la presencia de Dios ya no es tienda, sino carne humana asumida por el Verbo eterno."
    }
  ],
  "n79": [
    {
      "author": "Agustín de Hipona · Homilías sobre Juan",
      "text": "La verdadera adoración no depende del lugar. No Gerizim ni Jerusalén, sino el espíritu. El Padre busca tales adoradores. El nuevo pacto universaliza y espiritualiza el culto. La adoración cristiana es en espíritu (por el Espíritu) y en verdad (en Cristo, la verdad). Ya no hay lugar sagrado; hay pueblo santificado."
    },
    {
      "author": "D.A. Carson · Comentario a Juan",
      "text": "Juan 4:23-24 redefine la adoración: ya no está ligada a lugar (Gerizim vs Jerusalén), sino \"en espíritu y verdad\". \"En espíritu\" = por el Espíritu Santo que habita en el creyente. \"En verdad\" = en Cristo, quien es la verdad (Jn 14:6). El Padre busca tales adoradores: la nueva era inaugura adoración pneumatológica y cristocéntrica."
    }
  ],
  "n80": [
    {
      "author": "Crisóstomo · Homilía XXIV sobre 1 Corintios",
      "text": "La comunión es necesaria. No se adora a Dios en aislamiento. La congregación es remedio contra el enfriamiento. Cuanto más cerca está el día, más urgente es reunirse: la Iglesia se prepara para su Esposo. El \"no dejando de congregarnos\" no es sugerencia, sino mandato de perseverancia comunitaria."
    },
    {
      "author": "Dietrich Bonhoeffer · Vida en Comunidad",
      "text": "Hebreos 10:24-25 manda \"no dejar de congregarnos\". El cristiano aislado se enfría. La comunión es medio de gracia: la fe se fortalece en el cuerpo. El \"uno al otro\" es esencial: el cristianismo no es solo vertical (yo-Dios), sino horizontal (yo-hermano-Dios). La Iglesia visible es el lugar donde se vive la fe invisible."
    }
  ],
  "n81": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Cristo no trajo mejora de la ley, sino sustitución. La esperanza cristiana es la de acercarse a Dios directamente, sin velos, sin mediadores terrenales. La ley no perfeccionó nada, pero introdujo una mejor esperanza: la del nuevo pacto, mediado por Cristo, que nos acerca al Padre."
    },
    {
      "author": "Tom Schreiner · Comentario a Hebreos",
      "text": "Hebreos 7:19 contrasta la ley (que \"nada perfeccionó\") con la \"mejor esperanza\" introducida por Cristo. La diferencia no es de grado, sino de categoría: la ley era sombra; Cristo es sustancia. La \"mejor esperanza\" es la de acceso directo a Dios, garantizado por el sacerdocio inmutable de Cristo. La ley señalaba; Cristo realiza."
    }
  ],
  "n82": [
    {
      "author": "Agustín de Hipona · De Civitate Dei",
      "text": "La patria del cristiano no está en la tierra. Es peregrino mientras vive. Pero su peregrinación tiene destino: la ciudad que Dios preparó. Dios se gloría en ser llamado Dios de los peregrinos, porque ellos tienen fe. Abraham esperó la ciudad; nosotros esperamos la misma ciudad, vista ya desde más cerca."
    },
    {
      "author": "N.T. Wright · Surprised by Hope",
      "text": "Hebreos 11:16 (\"deseaban una mejor, esto es, celestial\") no enseña un cielo etéreo inmaterial, sino la \"ciudad que tiene fundamentos\" (Heb 11:10) — la nueva Jerusalén que descenderá del cielo a la tierra (Ap 21). La esperanza cristiana no es escapar del mundo, sino heredar el mundo renovado. La \"patria celestial\" es cósmicamente nueva."
    }
  ],
  "n83": [
    {
      "author": "Crisóstomo · Homilía XXVII sobre Hebreos",
      "text": "La vida cristiana es carrera, no paseo. Exige despojarse, mirar a Cristo, tener paciencia. Cristo es autor y consumador: empieza la fe en nosotros y la lleva a su perfección. Mirarlo a él, no a las circunstancias. El pecado que nos asedia es lo que más estorba: despojémonos de él."
    },
    {
      "author": "John Piper · Future Grace",
      "text": "Hebreos 12:1-2 describe la vida cristiana como carrera con paciencia (hypomonē). Tres exhortaciones: despojarse del peso y el pecado, correr con paciencia, mirar a Jesús. Cristo es \"autor y consumador\" (archēgon kai teleiōtēn) de la fe: la inicia y la perfecciona. Mirar a Cristo es el secreto de la perseverancia."
    }
  ],
  "n84": [
    {
      "author": "Crisóstomo · Homilía XXXI sobre Hebreos",
      "text": "La sangre de Abel clamaba venganza; la sangre de Cristo clama perdón. La sangre de Abel acusaba al fratricida; la de Cristo justifica al pecador. La misma sustancia, opuesta palabra: la del nuevo pacto habla mejor. La sangre de Cristo es la última palabra, y es palabra de paz."
    },
    {
      "author": "John Owen · Sobre Hebreos XII",
      "text": "Hebreos 12:24 contrasta la sangre de Abel con la de Cristo. La de Abel clamó desde la tierra exigiendo justicia (Gn 4:10); la de Cristo, rociada sobre el altar celestial, clama gracia. La sangre de Cristo \"habla mejor\" (kreittona lalei): no pide venganza, sino que ofrece perdón. La cruz es la última palabra, y es palabra de reconciliación."
    }
  ],
  "n85": [
    {
      "author": "Crisóstomo · Homilía XXXII sobre Hebreos",
      "text": "Abraham y Lot hospedaron ángeles sin saberlo. La hospitalidad es virtud cristiana porque abre la casa al extraño como a Cristo. En el nuevo pacto, el extranjero es imagen del Señor que un día fue forastero. La hospitalidad es sacrificio espiritual: ofrecer techo, mesa, corazón."
    },
    {
      "author": "Dietrich Bonhoeffer · Vida en Comunidad",
      "text": "Hebreos 13:2 manda hospitalidad porque \"algunos, sin saberlo, hospedaron ángeles\". La hospitalidad cristiana no es solo cortesía, sino apertura a la visita de Dios. El extranjero, el pobre, el marginado son imagen de Cristo (Mt 25:40). La hospitalidad es ministerio: ofrecer espacio a quien Dios envía a nuestra puerta."
    }
  ],
  "n86": [
    {
      "author": "Cirilo de Alejandría · Comentario a Juan",
      "text": "Cristo es la última palabra del Padre. Toda profecía converge en él. Moisés anunció un profeta como él; los profetas testimoniaron del Mesías. En Cristo, la revelación alcanza su plenitud: ya no hay más palabras que añadir. El que tiene al Hijo tiene todo; el que no tiene al Hijo, nada tiene del Padre."
    },
    {
      "author": "Geerhardus Vos · Teología Bíblica",
      "text": "Hebreos 1:1-2 resume la historia de la revelación: en el pasado, Dios habló por fragmentos (polymerōs) y de muchas maneras (polytropōs) por los profetas; en estos últimos días, nos habló en el Hijo. Cristo no es otro profeta más, sino la Palabra final del Padre. La revelación es escatológicamente cristológica: termina y se perfecciona en Cristo."
    }
  ],
  "n87": [
    {
      "author": "Atanasio · Contra los Arianos",
      "text": "El Padre mismo llama al Hijo \"Dios\" y le atribuye un trono eterno. No hay título más alto. La realeza de Cristo no se conquista; es eterna. Su cetro es equidad: justicia que juzga y salva. El trono de Cristo es eterno: \"tu trono, oh Dios, por el siglo del siglo\"."
    },
    {
      "author": "Richard Bauckham · Jesús y el Dios de Israel",
      "text": "Hebreos 1:8 cita el Salmo 45:6-7, aplicando a Cristo el título \"Dios\" (ho theos). El Padre llama al Hijo \"Dios\". Esto es teológicamente explosivo: en el AT, \"Dios\" se reserva para Yahvé. Hebreos aplica al Hijo la identidad divina. Cristo no es un ser creado; es Dios verdadero, eterno Rey."
    }
  ],
  "n88": [
    {
      "author": "Crisóstomo · Homilía III sobre Hebreos",
      "text": "Cristo no solo creó, sino que sustenta. La creación no es autónoma: es sostenida por la palabra de su poder. Si dejara de sostener, dejaría de ser. Cristo es el logos del cosmos: la razón y el poder que mantienen el universo en existencia. Su obra creadora es continua."
    },
    {
      "author": "Herman Bavinck · Nuevos Comentarios a Heidelberg",
      "text": "Hebreos 1:3 afirma que Cristo \"sustenta todas las cosas con la palabra de su poder\" (pherōn ta panta). El verbo \"pherō\" significa llevar, sostener activamente. Cristo no es un demiurgo que creó y se retiró; es el sostén continuo de la creación. La providencia es obra cristológica: en Cristo, el universo tiene cohesión (Col 1:17)."
    }
  ],
  "n89": [
    {
      "author": "Crisóstomo · Homilía XXXIII sobre Hebreos",
      "text": "El altar cristiano no es terrenal. Los sacerdotes levíticos comían del altar del santuario; pero ese sistema ha pasado. Nuestro altar es Cristo; nuestra comida, su mesa. Quien sigue en el viejo sistema pierde el nuevo. No hay vuelta atrás: el altar de la cruz es definitivo."
    },
    {
      "author": "Tom Schreiner · Comentario a Hebreos",
      "text": "Hebreos 13:10 (\"tenemos un altar\") contrasta el altar cristiano (Cristo, su cruz) con el altar levítico. Los sacerdotes del AT comían del altar del santuario; pero el cristiano come de la mesa del Señor, que es Cristo. Quien permanece en el sistema levítico no puede comer del altar cristiano: las dos economías son incompatibles."
    }
  ],
  "n90": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Cristo padeció fuera de la puerta, como los sacrificios del día de expiación eran quemados fuera del campamento. Salir a él es salir del sistema viejo, llevar su oprobio. La santidad cristiana es extrañamiento del mundo: la cruz es fuera de los muros, y la Iglesia le sigue."
    },
    {
      "author": "John Owen · Sobre Hebreos XIII",
      "text": "Hebreos 13:12-13 usa la tipología del día de expiación: los sacrificios por el pecado eran quemados \"fuera del campamento\" (Lv 16:27). Cristo padeció \"fuera de la puerta\" de Jerusalén. Salir a él \"fuera del campamento\" significa abandonar el judaísmo y abrazar el oprobio de la cruz. La santidad cristiana es identificación con el Cristo crucificado fuera de los muros."
    }
  ],
  "n91": [
    {
      "author": "Crisóstomo · Homilía sobre Romanos",
      "text": "El cristiano ofrece tres sacrificios: alabanza (labios), bien (manos), comunión (bolsa). El nuevo pacto no carece de ofrendas; las transforma. La generosidad es culto aceptable cuando nace de la fe en Cristo. No dar es no adorar: el que cierra su corazón, cierra su culto."
    },
    {
      "author": "John Stott · La Cruz de Cristo",
      "text": "Hebreos 13:16 manda \"hacer bien y comunicar\" (koinōnias) como sacrificios que agradan a Dios. El cristianismo no es solo culto vertical (alabanza), sino horizontal (beneficencia y comunión). La generosidad es liturgia: el creyente que comparte sus bienes ofrece culto a Dios. La fe sin obras de caridad está muerta (Stg 2:17)."
    }
  ],
  "n92": [
    {
      "author": "Agustín de Hipona · De Bono Coniugali",
      "text": "La santidad no es solo culto; es vida. El matrimonio es honroso porque Dios lo instituyó. El lecho sin mancilla es altar de pureza. El cristianismo no desprecia el cuerpo: lo santifica en el pacto conyugal. La fornicación y el adulterio serán juzgados por Dios, defensor del lecho conyugal."
    },
    {
      "author": "John Piper · This Momentary Marriage",
      "text": "Hebreos 13:4 defiende el matrimonio como honroso y el lecho como sin mancilla. La santidad no es solo culto, sino vida. El cristianismo no desprecia el cuerpo: lo santifica en el pacto conyugal. El matrimonio es misterio de Cristo y la Iglesia (Ef 5:32): la fidelidad conyugal es predicación visible del Evangelio."
    }
  ],
  "n93": [
    {
      "author": "Crisóstomo · Homilía XXXIII sobre Hebreos",
      "text": "El contentamiento nace de la promesa, no de la abundancia. La fórmula \"no te desampararé\" recorre toda la Escritura desde Josué. El cristiano la reclama: si Dios está, nada falta. La avaricia es olvido de la promesa. El contentamiento es fe activa: confiar que el Dios que prometió proveerá."
    },
    {
      "author": "John Owen · Sobre Hebreos XIII",
      "text": "Hebreos 13:5-6 cita Josué 1:5 y el Salmo 118:6. La promesa \"no te dejaré ni te desampararé\" sustenta el contentamiento. La avaricia se cura no con pobreza, sino con la presencia de Dios. El creyente puede decir: \"El Señor es mi ayudador; no temeré lo que me pueda hacer el hombre\". El contentamiento es fe aplicada a la provisión."
    }
  ],
  "n94": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "La memoria de los pastores fieles no es nostalgia; es imitación. Su fe tiene fruto visible: el resultado de su conducta. La verdad enseñada se verifica en la vida vivida. Imitar la fe es seguir a Cristo a través de sus siervos. Los pastores mueren, pero su fe permanece como modelo."
    },
    {
      "author": "D.A. Carson · Comentario a Hebreos",
      "text": "Hebreos 13:7 llama a recordar a los pastores que hablaron la palabra de Dios. La prueba de su fe es el \"resultado de su conducta\" — cómo terminaron. La verdad enseñada se verifica en la vida vivida. Imitar la fe de los pastores es seguir su ejemplo de fidelidad a Cristo, no copiar sus personalidades."
    }
  ],
  "n95": [
    {
      "author": "Crisóstomo · Homilía XXXIV sobre Hebreos",
      "text": "El gobierno de la Iglesia no es opresión; es cuidado pastoral. Los pastores velan y darán cuenta. El pueblo se sujeta por confianza, no por temor. La alegría del pastor es señal de salud del rebaño. El que se sujeta con gozo, recibe fruto; el que murmura, pierde provecho."
    },
    {
      "author": "John Stott · La Iglesia",
      "text": "Hebreos 13:17 manda obediencia y sujeción a los pastores. El gobierno pastoral no es tiranía, sino stewardship: los pastores \"velan por vuestras almas, como quienes han de dar cuenta\". La autoridad pastoral es ministerial, no despótica. El pueblo se sujeta confiando que el pastor busca su bien, no el propio."
    }
  ],
  "n96": [
    {
      "author": "Crisóstomo · Homilía XXXIV sobre Hebreos",
      "text": "El autor pide oración, aun siendo maestro. La intercesión mutua es ley del cuerpo. Nadie, por alto que sea su oficio, está fuera de la dependencia del pueblo. La buena conciencia no exime de la oración; la pide. El pastor necesita al pueblo tanto como el pueblo al pastor."
    },
    {
      "author": "Dietrich Bonhoeffer · Vida en Comunidad",
      "text": "Hebreos 13:18 muestra al autor pidiendo oración, aun siendo maestro. La intercesión mutua es esencial al cuerpo de Cristo. Ningún pastor, por alto que sea su oficio, está fuera de la dependencia del pueblo. La buena conciencia no exime de la oración; la pide. La Iglesia es red de intercesión mutua."
    }
  ],
  "n97": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "Josué el sumo sacerdote fue coronado en figura de Cristo. El Vástago prometido une el sacerdocio y la realeza. Cristo es el verdadero Josué (Jesús), coronado con gloria después de la pasión. El tipo cede al antitipo; la figura a la sustancia."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "Zacarías 6:11-13 coronó a Josué como tipo de Cristo, el \"Vástago\" (semah) davídico. Cristo, el verdadero Josué (Jesús = Josué), une sacerdocio y realeza en una persona. Hebreos aplica esto: Cristo es \"sacerdote sobre el trono\" (Heb 8:1). El Rey es Sacerdote; el Sacerdote es Rey. El tipo cede al antitipo."
    }
  ],
  "n98": [
    {
      "author": "Crisóstomo · Homilía XLVI sobre Juan",
      "text": "El maná fue figura; Cristo es el verdadero pan. El maná saciaba el hambre del cuerpo y los que lo comían morían. Cristo da vida eterna. El Antiguo Testamento apuntaba a este pan verdadero que descendió del cielo para dar vida al mundo."
    },
    {
      "author": "Herman Ridderbos · El Evangelio según Juan",
      "text": "Juan 6:32-33 contrasta el maná del AT con el \"verdadero pan del cielo\". El maná era figura; Cristo es la sustancia. El maná saciaba el hambre física; Cristo da vida eterna. El pan de Dios es el que descendió del cielo y da vida al mundo. Cristo es el pan de la nueva Pascua, comida de la nueva alianza."
    }
  ],
  "n99": [
    {
      "author": "Atanasio · Carta sobre los Salmos",
      "text": "La aspersión sellaba el pacto. Sin sangre no hay pacto, sin derramamiento no hay remisión. El libro, el pueblo, el tabernáculo: todo era rociado. Esta sangre era figura; la de Cristo rociada sobre nuestras conciencias, realidad."
    },
    {
      "author": "John Owen · Sobre Hebreos IX",
      "text": "Hebreos 9:19-22 muestra que \"casi todo es purificado con sangre según la ley\". La aspersión sellaba el pacto del Sinaí (Éx 24:8). Sin sangre no hay pacto, sin derramamiento no hay remisión. El libro, el pueblo, el tabernáculo: todo era rociado. Esta sangre era figura; la de Cristo, rociada sobre nuestras conciencias, es realidad."
    }
  ],
  "n100": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "La aspersión del nuevo pacto es interior. La sangre de Cristo sobre la conciencia, el agua limpia del Espíritu sobre la vida. Ezequiel lo prometió; Cristo lo cumple. La pureza ceremonial se vuelve realidad del alma. El corazón es rociado, no de sangre de animales, sino de la sangre del Cordero."
    },
    {
      "author": "Sinclair Ferguson · El Corazón de la Cruz",
      "text": "Hebreos 10:22 describe el acceso cristiano: \"corazones purificados de mala conciencia, cuerpos lavados con agua limpia\". La aspersión del nuevo pacto es interior: sangre de Cristo en la conciencia, agua del Espíritu en la vida. Ezequiel 36:25-27 lo prometió (\"esparciré agua limpia... daré corazón nuevo\"); Cristo lo cumple. La pureza ceremonial se vuelve realidad del alma."
    }
  ],
  "n101": [
    {
      "author": "Atanasio · Carta a Adelphus",
      "text": "Cristo se ofreció \"mediante el Espíritu eterno\". El Espíritu no es una virtud pasajera, sino el poder divino por el que el Hijo se ofrece al Padre. La Trinidad entera obra en el sacrificio del Calvario: el Padre recibe, el Hijo ofrece, el Espíritu consagra."
    },
    {
      "author": "John Owen · Sobre el Espíritu Santo",
      "text": "Hebreos 9:14 dice que Cristo \"mediante el Espíritu eterno se ofreció a sí mismo\". El Espíritu es el agente que consagra y sostiene la ofrenda de Cristo. La cruz es obra trinitaria: el Padre recibe la ofrenda, el Hijo se ofrece, el Espíritu santifica el sacrificio. La sangre de Cristo es \"sangre del pacto eterno\" (Heb 13:20) porque es sangre del Hijo ofrecida por el Espíritu eterno."
    }
  ],
  "n102": [
    {
      "author": "Crisóstomo · Homilía XI sobre Hebreos",
      "text": "Los herederos de la promesa somos los creyentes en Cristo. La promesa hecha a Abraham llega a nosotros por la fe. El juramento divino garantiza la herencia. No hay incertidumbre: dos cosas inmutables, promesa y juramento."
    },
    {
      "author": "O. Palmer Robertson · Cristo de los Pactos",
      "text": "Hebreos 6:17-18 muestra que \"los herederos de la promesa\" son los creyentes en Cristo, herederos según la fe de Abraham (Gá 3:29). La promesa hecha a Abraham llega a nosotros por la fe en Cristo. El juramento divino garantiza la herencia. No hay incertidumbre: dos cosas inmutables (promesa y juramento) sostienen la esperanza cristiana."
    }
  ],
  "n103": [
    {
      "author": "Cirilo de Alejandría · Comentario a Hebreos",
      "text": "La herencia eterna no es terrenal, sino celestial. Cristo la garantiza como mediador del nuevo pacto. Su muerte rescató a los del primer pacto y abrió la herencia a los del nuevo. Una sola salvación en dos dispensaciones: la del Cristo que vendría y la del Cristo que vino."
    },
    {
      "author": "Herman Bavinck · Nuevos Comentarios a Heidelberg",
      "text": "Hebreos 9:15 describe a Cristo como \"mediador de un nuevo pacto, para que... los llamados reciban la promesa de la herencia eterna\". La herencia no es terrenal (Canaña), sino celestial (cf. 1 P 1:4: \"incorruptible, incontaminada e inmarcesible\"). Cristo la garantiza con su muerte, que rescata a los del primer pacto (los santos del AT) y abre la herencia a los del nuevo."
    }
  ],
  "n104": [
    {
      "author": "Crisóstomo · Homilía XXXIII sobre Hebreos",
      "text": "Hageo anunció un último temblor. Lo movible será removido: el antiguo sistema, los cielos y la tierra. Lo que queda es el reino inconmovible de Cristo. La gracia es nuestra: sirve con reverencia, porque tu reino permanece. El reino que recibimos no puede ser sacudido."
    },
    {
      "author": "Anthony Hoekema · La Biblia y el Futuro",
      "text": "Hebreos 12:27-28 cita Hageo 2:6: \"una vez más\" conmoveré no solo la tierra, sino también el cielo. Lo movible (el orden presente) será removido; lo inconmovible (el reino de Cristo) permanece. \"Recibiendo nosotros un reino inconmovible, tengamos gracia\". La esperanza escatológica da estabilidad presente en medio de sacudidas personales y cósmicas."
    }
  ]
};

// Merge REMAINING_COMMENTS into ADDITIONAL_COMMENTS
if (typeof ADDITIONAL_COMMENTS !== 'undefined' && typeof REMAINING_COMMENTS !== 'undefined') {
  Object.keys(REMAINING_COMMENTS).forEach(key => {
    if (!ADDITIONAL_COMMENTS[key]) {
      ADDITIONAL_COMMENTS[key] = REMAINING_COMMENTS[key];
    }
  });
}

window.remaining_comments_applied = true;


// ============================================================
// V4: THEME TOGGLE (light/dark)
// ============================================================
const themeToggleBtn = document.getElementById('themeToggleBtn');
const savedTheme = localStorage.getItem('biblia-theme') || 'dark';
if (savedTheme === 'light') {
  document.body.classList.add('theme-light');
  if (themeToggleBtn) themeToggleBtn.textContent = '☀';
}
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('theme-light');
    const isLight = document.body.classList.contains('theme-light');
    localStorage.setItem('biblia-theme', isLight ? 'light' : 'dark');
    themeToggleBtn.textContent = isLight ? '☀' : '🌙';
  });
}

window.v4_improvements_applied = true;





// ============================================================
// LEVEL FEEDBACK V2: visual markers + tooltips + badge
// ============================================================

// Count nodes with higher-level content
function countHigherLevelNodes() {
  let versionsCount = 0;
  let greekCount = 0;
  NODES.forEach(n => {
    const key = buildLookupKey(n);
    const vkey = (typeof buildVersionKey === 'function') ? buildVersionKey(n) : key;
    if (vkey && typeof VERSIONS !== 'undefined' && VERSIONS[vkey]) versionsCount++;
    if (key && typeof ORIGINAL_TEXTS !== 'undefined' && ORIGINAL_TEXTS[key]) greekCount++;
  });
  return { versionsCount, greekCount };
}

// Update difficulty button tooltips with counts
function updateDifficultyTooltips() {
  const { versionsCount, greekCount } = countHigherLevelNodes();
  document.querySelectorAll('.difficulty-btn[data-level="beginner"]').forEach(b => b.setAttribute('data-tooltip', 'Solo versículos y comentarios'));
  document.querySelectorAll('.difficulty-btn[data-level="intermediate"]').forEach(b => b.setAttribute('data-tooltip', '+ Comentarios extendidos, glosario y ' + versionsCount + ' estudios con versiones comparativas'));
  document.querySelectorAll('.difficulty-btn[data-level="advanced"]').forEach(b => b.setAttribute('data-tooltip', '+ ' + greekCount + ' estudios con texto griego original'));
}

// Apply/remove visual markers on canvas nodes and mobile cards
function updateNodeMarkers() {
  document.querySelectorAll('.node').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    const node = nodeMap[nodeId];
    if (!node) return;
    const key = buildLookupKey(node);
    const vkey = (typeof buildVersionKey === 'function') ? buildVersionKey(node) : key;

    const hasVersions = vkey && typeof VERSIONS !== 'undefined' && VERSIONS[vkey];
    const hasGreek = key && typeof ORIGINAL_TEXTS !== 'undefined' && ORIGINAL_TEXTS[key];

    // Remove existing markers
    el.classList.remove('has-versions', 'has-greek');
    const existingIndicator = el.querySelector('.level-indicator');
    if (existingIndicator) existingIndicator.remove();

    // Add markers based on current level
    if (currentLevel === 'beginner') {
      // Show both markers
      if (hasVersions || hasGreek) {
        if (hasVersions) el.classList.add('has-versions');
        if (hasGreek) el.classList.add('has-greek');
        const indicator = document.createElement('div');
        indicator.className = 'level-indicator';
        if (hasVersions) indicator.innerHTML += '<span class="level-dot versions" title="Tiene versiones comparativas"></span>';
        if (hasGreek) indicator.innerHTML += '<span class="level-dot greek" title="Tiene texto griego"></span>';
        el.appendChild(indicator);
      }
    } else if (currentLevel === 'intermediate') {
      // Only show greek markers (versions already visible)
      if (hasGreek) {
        el.classList.add('has-greek');
        const indicator = document.createElement('div');
        indicator.className = 'level-indicator';
        indicator.innerHTML = '<span class="level-dot greek" title="Tiene texto griego"></span>';
        el.appendChild(indicator);
      }
    }
    // Advanced: no markers (everything visible)
  });

  // Same for mobile cards
  document.querySelectorAll('.mobile-node-card').forEach(el => {
    const nodeId = el.dataset.id;
    if (!nodeId) return;
    const node = nodeMap[nodeId];
    if (!node) return;
    const key = buildLookupKey(node);
    const vkey = (typeof buildVersionKey === 'function') ? buildVersionKey(node) : key;

    const hasVersions = vkey && typeof VERSIONS !== 'undefined' && VERSIONS[vkey];
    const hasGreek = key && typeof ORIGINAL_TEXTS !== 'undefined' && ORIGINAL_TEXTS[key];

    el.classList.remove('has-versions', 'has-greek');
    const existingIndicator = el.querySelector('.level-indicator');
    if (existingIndicator) existingIndicator.remove();

    if (currentLevel === 'beginner') {
      if (hasVersions || hasGreek) {
        if (hasVersions) el.classList.add('has-versions');
        if (hasGreek) el.classList.add('has-greek');
        const indicator = document.createElement('div');
        indicator.className = 'level-indicator';
        if (hasVersions) indicator.innerHTML += '<span class="level-dot versions" title="Versiones comparativas"></span>';
        if (hasGreek) indicator.innerHTML += '<span class="level-dot greek" title="Texto griego"></span>';
        el.appendChild(indicator);
      }
    } else if (currentLevel === 'intermediate') {
      if (hasGreek) {
        el.classList.add('has-greek');
        const indicator = document.createElement('div');
        indicator.className = 'level-indicator';
        indicator.innerHTML = '<span class="level-dot greek" title="Texto griego"></span>';
        el.appendChild(indicator);
      }
    }
  });
}

// Override applyDifficultyLevel to update markers
const _origApplyDifficultyLevelV2 = applyDifficultyLevel;
applyDifficultyLevel = function(level) {
  const previousLevel = currentLevel;
  _origApplyDifficultyLevelV2.apply(this, arguments);

  // Update markers on canvas
  updateNodeMarkers();

  // If modal is open, re-render with highlight
  if (document.getElementById('modal').classList.contains('show') && window.currentNodeId) {
    const node = nodeMap[window.currentNodeId];
    if (node) {
      // Clear flags
      const modalBody = document.getElementById('modalBody');
      modalBody.querySelectorAll('[data-glossary-applied]').forEach(el => delete el.dataset.glossaryApplied);
      modalBody.querySelectorAll('[data-context-link-added]').forEach(el => delete el.dataset.contextLinkAdded);
      modalBody.querySelectorAll('.original-text-section, .versions-section, .extended-comments-section, .share-section, .focus-btn, .level-badge, .higher-level-hint').forEach(el => el.remove());

      setTimeout(() => {
        showNodeDetails(node);

        // Highlight newly added content
        if (level === 'intermediate' || level === 'advanced') {
          setTimeout(() => {
            const vs = document.querySelector('.versions-section');
            if (vs) { vs.classList.add('highlight-new-versions'); setTimeout(() => vs.classList.remove('highlight-new-versions'), 2000); }
          }, 200);
        }
        if (level === 'advanced') {
          setTimeout(() => {
            const ot = document.querySelector('.original-text-section');
            if (ot) { ot.classList.add('highlight-new'); setTimeout(() => ot.classList.remove('highlight-new'), 2000); }
          }, 400);
        }
      }, 100);
    }
  }
};

// Add level badge to modal
const _origShowNodeDetailsLevelV2 = showNodeDetails;
showNodeDetails = function(node) {
  _origShowNodeDetailsLevelV2.apply(this, arguments);

  const modalContent = document.querySelector('.modal-content');
  if (!modalContent) return;

  // Remove existing badge
  const existingBadge = modalContent.querySelector('.level-badge');
  if (existingBadge) existingBadge.remove();

  // Add current level badge
  const badge = document.createElement('div');
  badge.className = 'level-badge ' + currentLevel;
  const icons = { beginner: '🌿', intermediate: '🌊', advanced: '🔮' };
  const names = { beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' };
  badge.innerHTML = (icons[currentLevel] || '') + ' ' + (names[currentLevel] || '');

  const clusterBadge = modalContent.querySelector('.modal-cluster-badge');
  const title = document.getElementById('modalTitle');
  if (clusterBadge) modalContent.insertBefore(badge, clusterBadge);
  else if (title) modalContent.insertBefore(badge, title);
};

// Initialize
function initLevelFeedbackV2() {
  updateDifficultyTooltips();
  updateNodeMarkers();
}

// Wait for nodes to be rendered
setTimeout(initLevelFeedbackV2, 200);

// Re-apply markers when mobile list is rebuilt
const _origApplyFilterLevelV2 = applyFilter;
applyFilter = function() {
  _origApplyFilterLevelV2.apply(this, arguments);
  setTimeout(updateNodeMarkers, 100);
};

window.level_feedback_v2 = true;


// ============================================================
// LEVEL FEEDBACK V3: novedades por nivel + panel de resumen
// ============================================================
(function(){
  if (window.level_feedback_v3) return;
  window.level_feedback_v3 = true;

  var INTRO_KEY = 'biblia-level-news-intro-v1';
  var introTimer = null;
  var focusActive = false;

  function nNodos(n){ return n === 1 ? '1 estudio' : n + ' nodos'; }
  function resaltar(feat, what){
    return feat === 1 ? 'Resaltar el único estudio con ' + what
                      : 'Resaltar los ' + feat + ' estudios con ' + what;
  }

  // ---- Qué aporta cada nodo en cada nivel ----
  function getNodeExtras(node){
    if (!node) return { extended: [], hasVersions: false, hasGreek: false };
    var ext = [];
    try {
      if (typeof ADDITIONAL_COMMENTS !== 'undefined' && ADDITIONAL_COMMENTS[node.id]) {
        var v = ADDITIONAL_COMMENTS[node.id];
        ext = Array.isArray(v) ? v : [v];
      }
      if (!ext.length && typeof BATCH1_COMMENTS !== 'undefined' && BATCH1_COMMENTS[node.id]) {
        ext = [BATCH1_COMMENTS[node.id]];
      }
      if (!ext.length && typeof FULL_EXTENDED_COMMENTS !== 'undefined' && FULL_EXTENDED_COMMENTS[node.id]) {
        var f = FULL_EXTENDED_COMMENTS[node.id];
        ext = Array.isArray(f) ? f : [f];
      }
    } catch (e) {}
    var key = (typeof buildLookupKey === 'function') ? buildLookupKey(node) : null;
    var vkey = (typeof buildVersionKey === 'function') ? buildVersionKey(node) : key;
    var hasVersions = !!(vkey && typeof VERSIONS !== 'undefined' && VERSIONS[vkey]);
    var hasGreek = !!(key && typeof ORIGINAL_TEXTS !== 'undefined' && ORIGINAL_TEXTS[key]);
    return { extended: ext, hasVersions: hasVersions, hasGreek: hasGreek };
  }

  // Nodos destacados del nivel: lo escaso y visible del mapa
  function isFeaturedAt(level, ex){
    if (level === 'intermediate') return ex.hasVersions;
    if (level === 'advanced') return ex.hasGreek;
    if (level === 'beginner') return ex.hasVersions || ex.hasGreek;
    return false;
  }

  function computeStats(level){
    level = level || currentLevel;
    var s = { total: 0, ext: 0, ver: 0, grk: 0, feat: 0 };
    NODES.forEach(function(n){
      var ex = getNodeExtras(n);
      s.total++;
      if (ex.extended.length) s.ext++;
      if (ex.hasVersions) s.ver++;
      if (ex.hasGreek) s.grk++;
      if (isFeaturedAt(level, ex)) s.feat++;
    });
    return s;
  }

  // ---- Marcadores persistentes (permanecen mientras estás en el nivel) ----
  function applyNoveltyMarkers(){
    var level = currentLevel;
    document.querySelectorAll('.node, .mobile-node-card').forEach(function(el){
      el.classList.remove('is-featured', 'advanced-novelty');
      var chip = el.querySelector('.novelty-chip');
      if (chip) chip.remove();
      var node = nodeMap[el.dataset.id];
      if (!node) return;
      var ex = getNodeExtras(node);
      if (!isFeaturedAt(level, ex)) return;
      el.classList.add('is-featured');
      if (level === 'advanced') el.classList.add('advanced-novelty');
      if (level === 'intermediate' || level === 'advanced') {
        var c = document.createElement('span');
        c.className = 'novelty-chip ' + level;
        c.textContent = 'NUEVO';
        c.title = level === 'intermediate'
          ? 'Novedad en Intermedio: versiones comparativas (RVR · NVI · LBLA)'
          : 'Novedad en Avanzado: texto griego interlineal';
        el.appendChild(c);
      }
    });
    updateNoveltyPill();
  }

  var _origUpdateNodeMarkersV3 = updateNodeMarkers;
  updateNodeMarkers = function(){
    _origUpdateNodeMarkersV3.apply(this, arguments);
    applyNoveltyMarkers();
  };

  // ---- Tooltips con conteos reales ----
  var _origUpdateTooltipsV3 = updateDifficultyTooltips;
  updateDifficultyTooltips = function(){
    if (_origUpdateTooltipsV3) _origUpdateTooltipsV3.apply(this, arguments);
    try {
      var s = computeStats();
      var b = document.querySelector('.difficulty-btn[data-level="beginner"]');
      var i = document.querySelector('.difficulty-btn[data-level="intermediate"]');
      var a = document.querySelector('.difficulty-btn[data-level="advanced"]');
      if (b) b.setAttribute('data-tooltip', 'Esencial: versículos + comentario clásico');
      if (i) i.setAttribute('data-tooltip', '+ ' + nNodos(s.ext) + ' con comentarios extendidos · ' + nNodos(s.ver) + ' con versiones · glosario');
      if (a) a.setAttribute('data-tooltip', '+ ' + nNodos(s.grk) + ' con griego interlineal (incluye todo Intermedio)');
    } catch (e) {}
  };

  // ---- Modo foco "Novedades" ----
  function setNoveltyFocus(on){
    focusActive = on;
    document.body.classList.toggle('novelty-focus', on);
    var s = computeStats();
    var what = currentLevel === 'advanced' ? 'griego' :
               (currentLevel === 'intermediate' ? 'versiones' : 'contenido adicional');
    var pill = document.querySelector('.novelty-filter-pill');
    if (pill) pill.classList.toggle('active', on);
    var exitBtn = document.getElementById('noveltyExitBtn');
    if (exitBtn) {
      exitBtn.innerHTML = '× Ver todos · <span class="exit-count">' + s.feat + ' con ' + what + '</span>';
    }
    var panel = document.getElementById('levelNewsPanel');
    if (on && panel) panel.classList.remove('show');
    if (typeof showToast === 'function') {
      showToast(on ? (s.feat === 1 ? 'Resaltado: 1 estudio con ' + what : 'Resaltados: ' + s.feat + ' estudios con ' + what) : 'Mostrando todos los estudios');
    }
  }

  // ---- Panel de resumen al cambiar de nivel ----
  function ensurePanel(){
    if (document.getElementById('levelNewsPanel')) return;
    var p = document.createElement('div');
    p.className = 'level-news-panel';
    p.id = 'levelNewsPanel';
    document.body.appendChild(p);
    var e = document.createElement('button');
    e.className = 'novelty-exit-btn';
    e.id = 'noveltyExitBtn';
    e.type = 'button';
    e.addEventListener('click', function(){ setNoveltyFocus(false); });
    document.body.appendChild(e);
  }

  function showLevelNews(level){
    ensurePanel();
    var p = document.getElementById('levelNewsPanel');
    if (!p) return;
    var s = computeStats(level);
    var icons = { beginner: '\uD83C\uDF3F', intermediate: '\uD83C\uDF0A', advanced: '\uD83D\uDD2E' };
    var names = { beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' };
    var list = [], btn = '', sub = '';
    if (level === 'beginner') {
      sub = 'Vista esencial para una primera lectura:';
      list.push('Versículos y un comentario clásico por estudio');
      list.push('Ocultos por ahora: comentarios extendidos, versiones, glosario y griego');
      if (s.ver + s.grk > 0) list.push('Los puntos azul/púrpura señalan estudios con contenido extra disponible');
      if (s.feat > 0) btn = '<button class="news-btn" data-focus="1">' + resaltar(s.feat, 'contenido adicional') + '</button>';
    } else if (level === 'intermediate') {
      sub = 'Contenido nuevo que no veías en Básico:';
      if (s.ext > 0) list.push('<b>' + nNodos(s.ext) + '</b> suman comentarios extendidos (dos más por estudio)');
      if (s.ver > 0) list.push('<b>' + nNodos(s.ver) + '</b> con versiones comparativas RVR · NVI · LBLA → etiqueta NUEVO');
      list.push('Glosario teológico y enlaces «Contexto» activados');
      if (s.ver > 0) btn = '<button class="news-btn" data-focus="1">' + resaltar(s.ver, 'versiones') + '</button>';
    } else {
      sub = 'Se suma sobre el nivel Intermedio:';
      if (s.grk > 0) list.push('<b>' + nNodos(s.grk) + '</b> con texto griego interlineal → etiqueta NUEVO púrpura');
      list.push('Todo lo de Intermedio sigue visible');
      if (s.grk > 0) btn = '<button class="news-btn advanced" data-focus="1">' + resaltar(s.grk, 'griego') + '</button>';
    }
    p.innerHTML = '<button class="news-close" aria-label="Cerrar">×</button>' +
      '<div class="news-head"><span class="news-icon">' + icons[level] + '</span>' +
      '<div class="news-title">Nivel ' + names[level] + ' activado</div></div>' +
      '<div class="news-sub">' + sub + '</div>' +
      '<ul class="news-list ' + level + '">' +
      list.map(function(l){ return '<li><span>' + l + '</span></li>'; }).join('') +
      '</ul>' + btn;
    p.querySelector('.news-close').addEventListener('click', function(){
      p.classList.remove('show');
    });
    var fb = p.querySelector('[data-focus]');
    if (fb) fb.addEventListener('click', function(){ setNoveltyFocus(true); });
    p.classList.add('show');
  }

  // ---- Pastilla "Novedades" en los filtros ----
  function ensurePill(){
    var mf = document.getElementById('markerFilters');
    if (!mf || document.querySelector('.novelty-filter-pill')) return;
    var pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'marker-filter-pill novelty-filter-pill';
    pill.title = 'Resaltar solo los nodos con contenido destacado del nivel actual';
    pill.innerHTML = '<i class="dot" style="background:var(--pacto)"></i> <span class="pill-label">Novedades</span>';
    pill.addEventListener('click', function(){ setNoveltyFocus(!focusActive); });
    mf.appendChild(pill);
  }

  function updateNoveltyPill(){
    var pill = document.querySelector('.novelty-filter-pill');
    if (!pill) return;
    var s = computeStats();
    var lbl = pill.querySelector('.pill-label');
    if (lbl) lbl.textContent = 'Novedades' + (s.feat ? ' · ' + s.feat : '');
    pill.classList.toggle('active', focusActive);
  }

  // ---- Al pulsar un botón de nivel: mostrar resumen ----
  document.querySelectorAll('.difficulty-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
      if (introTimer) { clearTimeout(introTimer); introTimer = null; }
      setTimeout(function(){ showLevelNews(btn.dataset.level); }, 60);
    });
  });

  // ---- Modal: línea "nuevo en este nivel" ----
  var _origShowNodeDetailsV3 = showNodeDetails;
  showNodeDetails = function(node){
    _origShowNodeDetailsV3.apply(this, arguments);
    try {
      var mc = document.querySelector('.modal-content');
      if (!mc) return;
      var old = mc.querySelector('.node-news-line');
      if (old) old.remove();
      var ex = getNodeExtras(node);
      var parts = [];
      if (currentLevel === 'intermediate') {
        if (ex.extended.length) parts.push(ex.extended.length === 1 ? '1 comentario extendido' : ex.extended.length + ' comentarios extendidos');
        if (ex.hasVersions) parts.push('versiones comparativas');
      } else if (currentLevel === 'advanced') {
        if (ex.hasGreek) parts.push('texto griego interlineal');
      }
      if (!parts.length) return;
      var line = document.createElement('div');
      line.className = 'node-news-line ' + currentLevel;
      line.textContent = '\u2726 Nuevo en este nivel: ' + parts.join(' · ');
      var badge = mc.querySelector('.level-badge');
      if (badge && badge.parentNode) badge.parentNode.insertBefore(line, badge.nextSibling);
      else {
        var title = document.getElementById('modalTitle');
        if (title && title.parentNode) title.parentNode.insertBefore(line, title.nextSibling);
      }
    } catch (e) {}
  };

  // ---- Init ----
  function initV3(){
    ensurePill();
    ensurePanel();
    applyNoveltyMarkers();
    updateDifficultyTooltips();
  }
  setTimeout(initV3, 260);

  // Panel introductorio (una sola vez, cualquier libro)
  try {
    if (!localStorage.getItem(INTRO_KEY)) {
      introTimer = setTimeout(function(){
        try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
        showLevelNews(currentLevel);
      }, 1200);
    }
  } catch (e) {}
})();



// ---------- SCROLL INTELIGENTE: al subir de nivel desde el modal, el scroll
// se desplaza a la primera sección nueva desbloqueada ----------
(function(){
  var modal = document.getElementById('modal');
  if (!modal) return;
  modal.addEventListener('click', function(e){
    var btn = (e.target && e.target.closest) ? e.target.closest('.modal-level-switch .difficulty-btn') : null;
    if (!btn || !modal.classList.contains('show')) return;
    var level = btn.dataset.level;
    setTimeout(function(){
      var mc = modal.querySelector('.modal-content');
      if (!mc) return;
      var target = null;
      if (level === 'intermediate') {
        target = mc.querySelector('.versions-section') ||
                 mc.querySelector('.extended-comments-section') ||
                 mc.querySelector('.node-news-line');
      } else if (level === 'advanced') {
        target = mc.querySelector('.original-text-section') ||
                 mc.querySelector('.node-news-line');
      }
      if (target) {
        var r = mc.getBoundingClientRect(), s = target.getBoundingClientRect();
        mc.scrollTo({ top: mc.scrollTop + (s.top - r.top) - 18, behavior: 'smooth' });
      }
    }, 420);
  });
})();
