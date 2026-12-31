/* Логика пятого задания */
(() => {
  const PIECE_LAYOUT = [
    { key: 'tail', offsetX: 80, offsetY: 0 },
    { key: 'body', offsetX: 0, offsetY: 0 },
    { key: 'head', offsetX: 0, offsetY: -70 },
    { key: 'leftEar', offsetX: -25, offsetY: -100 },
    { key: 'rightEar', offsetX: 25, offsetY: -100 },
    { key: 'leftPaw', offsetX: -34, offsetY: 38 },
    { key: 'rightPaw', offsetX: 34, offsetY: 38 },
  ];

  const FIELD = { width: 640, height: 370 };

  const PIECE_MARGIN = 70;
  const SNAP_RANGE = 45;

  const LANE_COUNT = 3;
  const ROW_COUNT = 3;
  const TILT_OPTIONS = [90, 180, 270];

  const restrict = (value, low, high) => {
    return Math.max(low, Math.min(value, high));
  };

  const spreadPoint = (slot, laneWidth, rowHeight) => {
    const insetX = Math.min(PIECE_MARGIN + 10, laneWidth / 4);
    const insetY = Math.min(PIECE_MARGIN + 10, rowHeight / 4);
    return {
      x: (slot % LANE_COUNT) * laneWidth + insetX + Math.random() * (laneWidth - 2 * insetX),
      y: Math.floor(slot / LANE_COUNT) * rowHeight + insetY + Math.random() * (rowHeight - 2 * insetY),
    };
  };

  const mountCatPuzzle = () => {
    const host = document.getElementById('cat-puzzle');
    if (!host) return;

    const field = host.querySelector('.cat-field');
    const turnButton = host.querySelector('[data-turn]');
    const restartButton = host.querySelector('[data-restart]');
    const progress = host.querySelector('[data-progress]');

    const pieces = PIECE_LAYOUT.map((layout, depth) => ({
      ...layout,
      depth,
      node: field.querySelector(`[data-part="${layout.key}"]`),
    }));

    const controller = new AbortController();
    const options = { signal: controller.signal };
    let clusters;
    let active;
    let grab;

    const paintPositions = (cluster) => {
      for (const piece of cluster.items) {
        const x = cluster.x + piece.offsetX;
        const y = cluster.y + piece.offsetY;
        piece.node.style.left = `${(x / FIELD.width) * 100}%`;
        piece.node.style.top = `${(y / FIELD.height) * 100}%`;
        piece.node.style.setProperty('--piece-angle', `${piece.angle}deg`);
      }
    };

    const paintState = () => {
      const solved = clusters.length === 1;
      field.classList.toggle('fieldSolved', solved);

      progress.textContent = solved
        ? 'Кошка собрана! Мяу!'
        : `Соединения: ${pieces.length - clusters.length} из ${pieces.length - 1}`;

      turnButton.setAttribute('data-disabled', String(!active || active.cluster.items.length > 1));

      clusters.forEach((cluster, order) => {
        for (const piece of cluster.items) {
          piece.node.style.zIndex = String(1 + order * pieces.length + piece.depth);
          piece.node.setAttribute('data-pressed', String(piece === active));
        }
      });
    };

    const pick = (piece) => {
      active = piece;
      clusters = clusters.filter((cluster) => cluster !== piece.cluster);
      clusters.push(piece.cluster);
      paintState();
    };

    const placeCluster = (cluster, x, y) => {
      const offsetsX = cluster.items.map((piece) => piece.offsetX);
      const offsetsY = cluster.items.map((piece) => piece.offsetY);
      cluster.x = restrict(x, PIECE_MARGIN - Math.min(...offsetsX), FIELD.width - PIECE_MARGIN - Math.max(...offsetsX));
      cluster.y = restrict(y, PIECE_MARGIN - Math.min(...offsetsY), FIELD.height - PIECE_MARGIN - Math.max(...offsetsY));
      paintPositions(cluster);
    };

    const joinableCluster = (cluster) => {
      let candidate;
      let closestGap = SNAP_RANGE;
      for (const other of clusters) {
        if (other === cluster || !other.items.every((piece) => piece.angle === 0)) continue;
        const gap = Math.hypot(cluster.x - other.x, cluster.y - other.y);
        if (gap <= closestGap) {
          candidate = other;
          closestGap = gap;
        }
      }
      return candidate;
    };

    const tryJoin = (cluster) => {
      if (cluster.items.length === 1 && cluster.items[0].angle !== 0) return;

      const target = joinableCluster(cluster);
      if (!target) return;

      for (const piece of target.items) {
        piece.cluster = cluster;
        cluster.items.push(piece);
      }
      clusters = clusters.filter((other) => other !== target);
      placeCluster(cluster, target.x, target.y);
      paintState();
    };

    const turn = () => {
      if (grab || !active || active.cluster.items.length > 1) return;
      active.angle = (active.angle + 90) % 360;
      paintPositions(active.cluster);
      tryJoin(active.cluster);
    };

    const fieldPoint = (event) => {
      const box = field.getBoundingClientRect();
      return {
        x: ((event.clientX - box.left) / box.width) * FIELD.width,
        y: ((event.clientY - box.top) / box.height) * FIELD.height,
      };
    };

    const beginGrab = (event, piece) => {
      if (grab || event.button !== 0 || !event.isPrimary) return;
      pick(piece);
      const point = fieldPoint(event);
      grab = {
        pointerId: event.pointerId,
        cluster: piece.cluster,
        node: piece.node,
        shiftX: point.x - piece.cluster.x,
        shiftY: point.y - piece.cluster.y,
      };
      piece.node.setPointerCapture(event.pointerId);
    };

    const moveGrab = (event) => {
      if (event.pointerId !== grab?.pointerId) return;
      const point = fieldPoint(event);
      placeCluster(grab.cluster, point.x - grab.shiftX, point.y - grab.shiftY);
    };

    const releaseGrab = () => {
      if (!grab) return;
      const { pointerId, node } = grab;
      grab = null;
      if (node.hasPointerCapture(pointerId)) node.releasePointerCapture(pointerId);
    };

    const finishGrab = (event) => {
      if (event.pointerId !== grab?.pointerId) return;
      const { cluster } = grab;
      if (event.type === 'pointerup') moveGrab(event);
      releaseGrab();
      if (event.type === 'pointerup') tryJoin(cluster);
    };

    const shuffle = () => {
      releaseGrab();
      active = null;

      const slots = Array.from({ length: LANE_COUNT * ROW_COUNT }, (_, index) => index);
      clusters = pieces.map((piece) => {
        const [slot] = slots.splice(Math.floor(Math.random() * slots.length), 1);
        const { x, y } = spreadPoint(slot, FIELD.width / LANE_COUNT, FIELD.height / ROW_COUNT);
        piece.angle = TILT_OPTIONS[Math.floor(Math.random() * TILT_OPTIONS.length)];
        piece.cluster = { x: x - piece.offsetX, y: y - piece.offsetY, items: [piece] };
        paintPositions(piece.cluster);
        return piece.cluster;
      });
      paintState();
    };

    for (const piece of pieces) {
      piece.node.addEventListener('click', () => pick(piece), options);
      piece.node.addEventListener('pointerdown', (event) => beginGrab(event, piece), options);
    }
    for (const type of ['pointermove', 'pointerup', 'pointercancel', 'lostpointercapture']) {
      field.addEventListener(type, type === 'pointermove' ? moveGrab : finishGrab, options);
    }
    turnButton.addEventListener('click', turn, options);
    restartButton.addEventListener('click', shuffle, options);
    shuffle();

    return () => {
      controller.abort();
      releaseGrab();
    };
  };

  mountCatPuzzle();
})();
