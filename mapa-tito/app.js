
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

// Dynamically populate intro panel from INTRO and CLUSTERS data
// This fixes books where the static HTML intro was copied from another book
function initIntroPanelDynamic() {
  if (typeof INTRO === 'undefined' || !INTRO) return;
  if (!introPanel) return;

  // Get the intro-content div
  const introContent = introPanel.querySelector('.intro-content');
  if (!introContent) return;

  // Get book name from BOOK_META or fallback
  const bookName = (typeof BOOK_META !== 'undefined' && BOOK_META.book_name) ? BOOK_META.book_name : '';

  // Build clusters HTML
  let clustersHTML = '';
  if (typeof CLUSTERS !== 'undefined' && CLUSTERS && CLUSTERS.length > 0) {
    clustersHTML = `<h3>Los ${CLUSTERS.length} grupos y su orden</h3><ul class="cluster-list">`;
    CLUSTERS.forEach((c, i) => {
      let title = '', ref = '', desc = '';
      if (Array.isArray(c)) {
        // Format: [id, "TITLE · REF", "title_clean", "ref", "keywords"]
        // Or: [id, title, ref, ...]
        if (c.length >= 5) {
          title = c[2] || c[1] || '';
          ref = c[3] || '';
          desc = c[4] || '';
        } else if (c.length >= 3) {
          title = c[1] || '';
          ref = c[2] || '';
        } else if (c.length >= 2) {
          title = c[1] || '';
        }
      } else if (typeof c === 'string') {
        title = c;
      }
      clustersHTML += `<li class="cluster-item"><span class="cluster-num">${i+1}</span><div class="cluster-info"><div class="cluster-name">${title}${ref ? '<span class="ref">' + ref + '</span>' : ''}</div>${desc ? '<div class="cluster-desc">' + desc + '</div>' : ''}</div></li>`;
    });
    clustersHTML += '</ul>';
  }

  // Build why-order
  let whyOrderHTML = '';
  if (INTRO.why_order) {
    whyOrderHTML = `<h3>¿Por qué este orden?</h3><div class="why-order">${INTRO.why_order}</div>`;
  }

  // Build subtitle
  const subtitle = INTRO.subtitle || (typeof CLUSTERS !== 'undefined' && CLUSTERS ? `Estructura del mapa · ${CLUSTERS.length} grupos temáticos` : 'Estructura del mapa');

  // Replace content (keep close button and resources section)
  const closeBtn = introContent.querySelector('.close-btn');
  const resourcesSection = introContent.querySelector('.bp-section');
  const commentsNotice = introContent.querySelector('.comments-notice');

  let newHTML = '';
  if (closeBtn) newHTML += closeBtn.outerHTML;
  newHTML += `<h2>${bookName || (INTRO.title || '')}</h2>`;
  newHTML += `<div class="intro-subtitle">${subtitle}</div>`;
  if (INTRO.summary) {
    newHTML += `<p class="intro-summary">${INTRO.summary}</p>`;
  }
  newHTML += clustersHTML;
  newHTML += whyOrderHTML;
  if (commentsNotice) {
    newHTML += commentsNotice.outerHTML;
  }
  if (resourcesSection) {
    newHTML += resourcesSection.outerHTML;
  }

  introContent.innerHTML = newHTML;
}

// Run on page load
setTimeout(initIntroPanelDynamic, 50);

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
const BOOK_PUBLIC_URL = 'https://aguggia-jp.github.io/biblia-mapas-mentales/mapa-tito/';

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
    // Extract just the book and chapter (e.g., "Mateo 2:1-12" -> "Mateo 2")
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
    // Build BibleGateway URL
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
;;
;;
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
function openNodeFromHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const match = hash.match(/^#node-(.+)$/);
  if (!match) return;
  const nodeId = match[1];
  setTimeout(() => {
    const node = nodeMap[nodeId];
    if (node) {
      showNodeDetails(node);
    } else {
      console.log('Node not found:', nodeId);
    }
  }, 300);
}

window.addEventListener('hashchange', openNodeFromHash);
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
// REMAINING EXTENDED COMMENTS (Mateo)
// ============================================================

// Merge into ADDITIONAL_COMMENTS
if (typeof ADDITIONAL_COMMENTS !== 'undefined' && typeof REMAINING_COMMENTS !== 'undefined') {
  Object.keys(REMAINING_COMMENTS).forEach(key => {
    if (!ADDITIONAL_COMMENTS[key]) {
      ADDITIONAL_COMMENTS[key] = REMAINING_COMMENTS[key];
    }
  });
}

window.remaining_comments_mat_applied = true;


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
