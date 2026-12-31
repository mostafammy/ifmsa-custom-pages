import gsap from 'gsap';

export interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const FULL_VIEWBOX: ViewBox = { x: 0, y: 0, w: 640, h: 580 };
const FULL_VIEWBOX_STR = '0 0 640 580';
const DEFAULT_PIN_ID = 'sss-kasr';

const ZOOM_LIMITS = {
  minW: 70,
  minH: 64,
  maxW: 640,
  maxH: 580,
} as const;

const LABEL_REVEAL_RATIO = 0.56;
const DOUBLE_CLICK_ZOOM_FACTOR = 0.58;
const WHEEL_ZOOM_IN_FACTOR = 0.86;
const WHEEL_ZOOM_OUT_FACTOR = 1.16;
const STEP_ZOOM_IN_FACTOR = 0.72;
const STEP_ZOOM_OUT_FACTOR = 1.38;

const PIN_GEOMETRY = {
  active: {
    haloR: 15,
    ringR: 8.5,
    coreR: 4.8,
    ringStroke: 1.6,
    coreStroke: 1.8,
  },
  idle: {
    haloR: 7.5,
    ringR: 5,
    coreR: 3.1,
    ringStroke: 0.85,
    coreStroke: 0.85,
  },
} as const;

const GOV_COLORS = {
  focused: { fill: '#B71F24', stroke: '#FFFFFF', width: '1.8' },
  activeRegion: { fill: '#4A1820', stroke: 'rgba(248,113,113,0.58)', width: '1.2' },
  dimRegion: { fill: '#261217', stroke: 'rgba(248,113,113,0.22)', width: '0.9' },
  inactive: { fill: '#141A26', stroke: 'rgba(255,255,255,0.14)', width: '0.75' },
} as const;

interface MapElements {
  root: HTMLElement;
  svg: SVGSVGElement | null;
  viewport: HTMLElement | null;
  tooltip: HTMLElement | null;
  ttTitle: HTMLElement | null;
  ttSub: HTMLElement | null;
  zoomBtns: HTMLButtonElement[];
  stepBtns: HTMLButtonElement[];
  regionBtns: HTMLButtonElement[];
  govPaths: SVGPathElement[];
  pins: SVGGElement[];
  chips: HTMLButtonElement[];
  chipsList: HTMLElement | null;
  searchInput: HTMLInputElement | null;
  clearFilterBtn: HTMLButtonElement | null;
  inspectorName: HTMLElement | null;
  inspectorCity: HTMLElement | null;
  inspectorRegion: HTMLElement | null;
  inspectorBadge: HTMLElement | null;
  matchCount: HTMLElement | null;
  visiblePinCount: HTMLElement | null;
  emptyEl: HTMLElement | null;
}

interface MapState {
  currentVB: ViewBox;
  activeRegion: string;
  activeGov: string | null;
  activePinId: string;
  searchQuery: string;
}

export function parseViewBox(str: string): ViewBox {
  const [x, y, w, h] = str.split(/\s+/).map(Number);
  return {
    x: Number.isFinite(x) ? x : 0,
    y: Number.isFinite(y) ? y : 0,
    w: Number.isFinite(w) && w > 0 ? w : FULL_VIEWBOX.w,
    h: Number.isFinite(h) && h > 0 ? h : FULL_VIEWBOX.h,
  };
}

export function clampViewBox(vb: ViewBox): ViewBox {
  const w = Math.max(ZOOM_LIMITS.minW, Math.min(ZOOM_LIMITS.maxW, vb.w));
  const h = Math.max(ZOOM_LIMITS.minH, Math.min(ZOOM_LIMITS.maxH, vb.h));
  const x = Math.max(0, Math.min(FULL_VIEWBOX.w - w, vb.x));
  const y = Math.max(0, Math.min(FULL_VIEWBOX.h - h, vb.y));
  return { x, y, w, h };
}

export function formatViewBox(vb: ViewBox): string {
  return `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`;
}

export function computePinScale(zoomRatio: number): number {
  return Math.max(0.32, Math.min(1, Math.pow(zoomRatio, 0.72)));
}

function clientToSvgPoint(
  svg: SVGSVGElement,
  vb: ViewBox,
  clientX: number,
  clientY: number
): { x: number; y: number } {
  const rect = svg.getBoundingClientRect();
  const relX = rect.width > 0 ? (clientX - rect.left) / rect.width : 0.5;
  const relY = rect.height > 0 ? (clientY - rect.top) / rect.height : 0.5;
  return {
    x: vb.x + relX * vb.w,
    y: vb.y + relY * vb.h,
  };
}

function scrollChipInsideContainer(
  container: HTMLElement | null,
  chip: HTMLButtonElement,
  prefersReduced: boolean
): void {
  if (!container || chip.hidden) return;
  const containerRect = container.getBoundingClientRect();
  const chipRect = chip.getBoundingClientRect();
  const isAbove = chipRect.top < containerRect.top + 8;
  const isBelow = chipRect.bottom > containerRect.bottom - 8;
  if (!isAbove && !isBelow) return;

  const offsetTop =
    chipRect.top - containerRect.top + container.scrollTop - containerRect.height / 2 + chipRect.height / 2;
  const targetTop = Math.max(0, offsetTop);
  container.scrollTo({
    top: targetTop,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}

function queryMapElements(root: HTMLElement): MapElements {
  return {
    root,
    svg: root.querySelector<SVGSVGElement>('[data-egypt-svg]'),
    viewport: root.querySelector<HTMLElement>('[data-map-viewport]'),
    tooltip: root.querySelector<HTMLElement>('[data-map-tooltip]'),
    ttTitle: root.querySelector<HTMLElement>('[data-tooltip-title]'),
    ttSub: root.querySelector<HTMLElement>('[data-tooltip-sub]'),
    zoomBtns: Array.from(root.querySelectorAll<HTMLButtonElement>('[data-map-zoom]')),
    stepBtns: Array.from(root.querySelectorAll<HTMLButtonElement>('[data-zoom-step]')),
    regionBtns: Array.from(root.querySelectorAll<HTMLButtonElement>('[data-map-region]')),
    govPaths: Array.from(root.querySelectorAll<SVGPathElement>('[data-gov-path]')),
    pins: Array.from(root.querySelectorAll<SVGGElement>('[data-lc-pin]')),
    chips: Array.from(root.querySelectorAll<HTMLButtonElement>('[data-lc-chip]')),
    chipsList: root.querySelector<HTMLElement>('[data-lc-chips-list]'),
    searchInput: root.querySelector<HTMLInputElement>('[data-map-search]'),
    clearFilterBtn: root.querySelector<HTMLButtonElement>('[data-map-clear-filter]'),
    inspectorName: root.querySelector<HTMLElement>('[data-inspector-name]'),
    inspectorCity: root.querySelector<HTMLElement>('[data-inspector-city]'),
    inspectorRegion: root.querySelector<HTMLElement>('[data-inspector-region]'),
    inspectorBadge: root.querySelector<HTMLElement>('[data-inspector-badge]'),
    matchCount: root.querySelector<HTMLElement>('[data-chip-match-count]'),
    visiblePinCount: root.querySelector<HTMLElement>('[data-visible-pin-count]'),
    emptyEl: root.querySelector<HTMLElement>('[data-map-empty]'),
  };
}

function toggleZoomButtonClasses(
  zoomBtns: HTMLButtonElement[],
  targetStr: string,
  activeBtn?: HTMLButtonElement | null
): void {
  zoomBtns.forEach((btn) => {
    const isAct = activeBtn ? btn === activeBtn : btn.getAttribute('data-map-zoom') === targetStr;
    btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    btn.classList.toggle('bg-ifmsa-red', isAct);
    btn.classList.toggle('text-white', isAct);
    btn.classList.toggle('shadow-md', isAct);
    btn.classList.toggle('shadow-red-900/50', isAct);
    btn.classList.toggle('bg-white/10', !isAct);
    btn.classList.toggle('text-neutral-200', !isAct);
    btn.classList.toggle('hover:bg-white/20', !isAct);
  });
}

function toggleRegionButtonClasses(regionBtns: HTMLButtonElement[], activeRegion: string): void {
  regionBtns.forEach((btn) => {
    const isAct = (btn.getAttribute('data-map-region') ?? 'all') === activeRegion;
    btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    btn.classList.toggle('bg-ifmsa-red', isAct);
    btn.classList.toggle('text-white', isAct);
    btn.classList.toggle('shadow-sm', isAct);
    btn.classList.toggle('bg-white/8', !isAct);
    btn.classList.toggle('text-neutral-200', !isAct);
    btn.classList.toggle('hover:bg-white/16', !isAct);
    btn.classList.toggle('ring-1', !isAct);
    btn.classList.toggle('ring-white/10', !isAct);
  });
}

function toggleChipClasses(chips: HTMLButtonElement[], activePinId: string): HTMLButtonElement | null {
  let matchedChip: HTMLButtonElement | null = null;

  chips.forEach((chip) => {
    const isAct = chip.getAttribute('data-lc-chip') === activePinId;
    if (isAct) matchedChip = chip;
    chip.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    chip.classList.toggle('bg-ifmsa-red', isAct);
    chip.classList.toggle('text-white', isAct);
    chip.classList.toggle('ring-ifmsa-red', isAct);
    chip.classList.toggle('shadow-md', isAct);
    chip.classList.toggle('shadow-red-900/50', isAct);
    chip.classList.toggle('bg-white/8', !isAct);
    chip.classList.toggle('text-neutral-100', !isAct);
    chip.classList.toggle('ring-white/12', !isAct);
    chip.classList.toggle('hover:bg-white/16', !isAct);
    chip.classList.toggle('hover:ring-red-400/50', !isAct);

    const dot = chip.querySelector('[data-chip-dot]');
    if (dot) {
      dot.classList.toggle('bg-white', isAct);
      dot.classList.toggle('bg-red-500', !isAct);
    }
  });

  return matchedChip;
}

function bindSingleMap(root: HTMLElement, prefersReduced: boolean): void {
  const el = queryMapElements(root);
  const state: MapState = {
    currentVB: { ...FULL_VIEWBOX },
    activeRegion: 'all',
    activeGov: null,
    activePinId: DEFAULT_PIN_ID,
    searchQuery: '',
  };

  function readLiveViewBox(): ViewBox {
    const raw = el.svg?.getAttribute('viewBox');
    return raw ? parseViewBox(raw) : state.currentVB;
  }

  function updateClearButtonVisibility(): void {
    if (!el.clearFilterBtn) return;
    const hasFilter =
      state.activeGov !== null ||
      state.activeRegion !== 'all' ||
      state.searchQuery.trim() !== '';
    el.clearFilterBtn.hidden = !hasFilter;
  }

  function updatePinGeometryAndLabels(liveVB?: ViewBox): void {
    const vb = liveVB ?? readLiveViewBox();
    const zoomRatio = vb.w / FULL_VIEWBOX.w;
    const scale = computePinScale(zoomRatio);
    const showLabels = zoomRatio <= LABEL_REVEAL_RATIO;
    const fontSize = Math.max(3.1, 10.5 * zoomRatio);
    const strokeWidth = Math.max(0.9, 2.8 * zoomRatio);

    el.pins.forEach((pin) => {
      const isAct = pin.getAttribute('data-lc-pin') === state.activePinId;
      const g = isAct ? PIN_GEOMETRY.active : PIN_GEOMETRY.idle;
      const halo = pin.querySelector<SVGCircleElement>('[data-pin-halo]');
      const ring = pin.querySelector<SVGCircleElement>('[data-pin-ring]');
      const core = pin.querySelector<SVGCircleElement>('[data-pin-core]');
      const label = pin.querySelector<SVGTextElement>('[data-pin-label]');

      if (halo) {
        halo.setAttribute('r', (g.haloR * scale).toFixed(2));
        halo.setAttribute('fill-opacity', isAct ? '0.4' : '0.18');
      }
      if (ring) {
        ring.setAttribute('r', (g.ringR * scale).toFixed(2));
        ring.setAttribute('stroke', isAct ? '#FFFFFF' : '#FCA5A5');
        ring.setAttribute('stroke-width', (g.ringStroke * scale).toFixed(2));
        ring.setAttribute('stroke-opacity', isAct ? '1' : '0.45');
      }
      if (core) {
        core.setAttribute('r', (g.coreR * scale).toFixed(2));
        core.setAttribute('fill', isAct ? '#FFFFFF' : '#EF4444');
        core.setAttribute('stroke', isAct ? '#B71F24' : '#FFFFFF');
        core.setAttribute('stroke-width', (g.coreStroke * scale).toFixed(2));
      }
      if (label) {
        const py = parseFloat(pin.getAttribute('data-lc-y') ?? '0');
        const isVisiblePin = pin.style.pointerEvents !== 'none';
        label.setAttribute('y', (py - (isAct ? 7.8 : 5.6) * scale).toFixed(2));
        label.setAttribute('font-size', fontSize.toFixed(2));
        label.style.strokeWidth = `${strokeWidth.toFixed(2)}px`;
        label.setAttribute('opacity', showLabels && isVisiblePin ? '1' : '0');
      }
    });
  }

  function setZoom(viewBoxStr: string, activeBtn?: HTMLButtonElement | null, animate = true): void {
    if (!el.svg) return;
    const svgEl = el.svg;
    const target = clampViewBox(parseViewBox(viewBoxStr));
    state.currentVB = target;
    const fmt = formatViewBox(target);

    if (prefersReduced || !animate) {
      gsap.killTweensOf(svgEl);
      svgEl.setAttribute('viewBox', fmt);
      updatePinGeometryAndLabels(target);
    } else {
      gsap.to(svgEl, {
        attr: { viewBox: fmt },
        duration: 0.68,
        ease: 'power3.inOut',
        overwrite: 'auto',
        onUpdate: () => updatePinGeometryAndLabels(),
        onComplete: () => updatePinGeometryAndLabels(target),
      });
    }

    toggleZoomButtonClasses(el.zoomBtns, viewBoxStr, activeBtn);
  }

  function highlightGovs(targetGovId: string | null): void {
    el.govPaths.forEach((path) => {
      const gid = path.getAttribute('data-gov-path');
      const hasLC = path.getAttribute('data-gov-has-lc') === 'true';
      const isRegionMatch =
        state.activeRegion === 'all' || path.getAttribute('data-gov-region') === state.activeRegion;
      const isFocused = Boolean(targetGovId && gid === targetGovId);

      const style = isFocused
        ? GOV_COLORS.focused
        : hasLC && isRegionMatch
          ? GOV_COLORS.activeRegion
          : hasLC
            ? GOV_COLORS.dimRegion
            : GOV_COLORS.inactive;

      path.setAttribute('fill', style.fill);
      path.setAttribute('stroke', style.stroke);
      path.setAttribute('stroke-width', style.width);
    });
  }

  function showTooltip(pin: SVGGElement): void {
    if (!el.tooltip || !el.svg || !el.viewport || !el.ttTitle || !el.ttSub) return;
    const liveVB = readLiveViewBox();
    const px = parseFloat(pin.getAttribute('data-lc-x') ?? '0');
    const py = parseFloat(pin.getAttribute('data-lc-y') ?? '0');
    const rect = el.svg.getBoundingClientRect();
    const relX = ((px - liveVB.x) / liveVB.w) * rect.width;
    const relY = ((py - liveVB.y) / liveVB.h) * rect.height;

    if (relX < 0 || relX > rect.width || relY < 0 || relY > rect.height) {
      el.tooltip.hidden = true;
      return;
    }

    el.ttTitle.textContent = pin.getAttribute('data-lc-name') ?? '';
    el.ttSub.textContent = pin.getAttribute('data-lc-city') ?? '';
    el.tooltip.style.left = `${Math.max(70, Math.min(rect.width - 70, relX))}px`;
    el.tooltip.style.top = `${Math.max(46, relY)}px`;
    el.tooltip.hidden = false;
  }

  function hideTooltip(): void {
    if (el.tooltip) el.tooltip.hidden = true;
  }

  function updateInspectorFromPin(pin: SVGGElement): void {
    if (el.inspectorName) el.inspectorName.textContent = pin.getAttribute('data-lc-name') ?? '';
    if (el.inspectorCity) el.inspectorCity.textContent = pin.getAttribute('data-lc-city') ?? '';
    if (el.inspectorRegion) {
      el.inspectorRegion.textContent = pin.getAttribute('data-lc-region-label') ?? '';
    }
    if (el.inspectorBadge) el.inspectorBadge.textContent = 'Local Committee';
  }

  function updateInspectorFromGov(path: SVGPathElement): void {
    const count = parseInt(path.getAttribute('data-gov-count') ?? '0', 10);
    if (el.inspectorName) {
      el.inspectorName.textContent = `${path.getAttribute('data-gov-name') ?? ''} Governorate`;
    }
    if (el.inspectorCity) {
      el.inspectorCity.textContent =
        count > 0
          ? `${count} active IFMSA-Egypt ${count === 1 ? 'chapter' : 'chapters'}`
          : 'Part of our nationwide outreach';
    }
    if (el.inspectorRegion) el.inspectorRegion.textContent = 'Governorate View';
    if (el.inspectorBadge) {
      el.inspectorBadge.textContent = count > 0 ? `${count} LC${count === 1 ? '' : 's'}` : 'Egypt';
    }
  }

  function selectPin(pinId: string, pulse = true, fly = false, scrollChip = true): void {
    state.activePinId = pinId;
    state.activeGov = null;
    updateClearButtonVisibility();

    let matchedPin: SVGGElement | null = null;
    el.pins.forEach((pin) => {
      const isAct = pin.getAttribute('data-lc-pin') === pinId;
      pin.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      if (isAct) {
        matchedPin = pin;
        pin.parentNode?.appendChild(pin);
        if (pulse && !prefersReduced) {
          gsap.fromTo(
            pin,
            { scale: 1.55 },
            { scale: 1, duration: 0.48, ease: 'back.out(2)', overwrite: 'auto' }
          );
        }
      }
    });

    updatePinGeometryAndLabels();

    if (matchedPin) {
      const mp = matchedPin as SVGGElement;
      updateInspectorFromPin(mp);
      highlightGovs(mp.getAttribute('data-lc-gov'));
      if (fly) {
        const px = parseFloat(mp.getAttribute('data-lc-x') ?? '320');
        const py = parseFloat(mp.getAttribute('data-lc-y') ?? '290');
        const isCairo = mp.getAttribute('data-lc-region') === 'cairo';
        const zw = isCairo ? 92 : 175;
        const zh = isCairo ? 84 : 158;
        setZoom(formatViewBox({ x: px - zw / 2, y: py - zh / 2, w: zw, h: zh }));
      }
    }

    const matchedChip = toggleChipClasses(el.chips, pinId);
    if (scrollChip && matchedChip) {
      scrollChipInsideContainer(el.chipsList, matchedChip, prefersReduced);
    }
  }

  function applyFilters(): void {
    const q = state.searchQuery.trim().toLowerCase();
    let count = 0;
    let singleMatchedPin: SVGGElement | null = null;

    el.pins.forEach((pin) => {
      const regOk = state.activeRegion === 'all' || pin.getAttribute('data-lc-region') === state.activeRegion;
      const govOk = !state.activeGov || pin.getAttribute('data-lc-gov') === state.activeGov;
      const qOk = !q || (pin.getAttribute('data-lc-search') ?? '').includes(q);
      const show = regOk && govOk && qOk;
      pin.style.opacity = show ? '1' : '0.12';
      pin.style.pointerEvents = show ? 'auto' : 'none';
      if (show) {
        count++;
        singleMatchedPin = pin;
      }
    });

    el.chips.forEach((chip) => {
      const regOk = state.activeRegion === 'all' || chip.getAttribute('data-lc-region') === state.activeRegion;
      const govOk = !state.activeGov || chip.getAttribute('data-lc-gov') === state.activeGov;
      const qOk = !q || (chip.getAttribute('data-lc-search') ?? '').includes(q);
      chip.hidden = !(regOk && govOk && qOk);
    });

    if (el.matchCount) el.matchCount.textContent = `${count} Shown`;
    if (el.visiblePinCount) el.visiblePinCount.textContent = String(count);
    if (el.emptyEl) el.emptyEl.hidden = count > 0;

    updateClearButtonVisibility();
    highlightGovs(state.activeGov);
    updatePinGeometryAndLabels();

    if (count === 1 && singleMatchedPin) {
      const pid = (singleMatchedPin as SVGGElement).getAttribute('data-lc-pin');
      if (pid && pid !== state.activePinId) selectPin(pid, true, true, true);
    }
  }

  function resetAllFilters(): void {
    state.activeGov = null;
    state.activeRegion = 'all';
    state.searchQuery = '';
    if (el.searchInput) el.searchInput.value = '';
    toggleRegionButtonClasses(el.regionBtns, 'all');
    applyFilters();
    setZoom(FULL_VIEWBOX_STR, el.zoomBtns[0]);
    selectPin(DEFAULT_PIN_ID, false, false, false);
  }

  function zoomAroundPoint(svgPt: { x: number; y: number }, factor: number, animate: boolean): void {
    const live = readLiveViewBox();
    const nw = live.w * factor;
    const nh = live.h * factor;
    const ratioX = (svgPt.x - live.x) / live.w;
    const ratioY = (svgPt.y - live.y) / live.h;
    const target = clampViewBox({
      x: svgPt.x - ratioX * nw,
      y: svgPt.y - ratioY * nh,
      w: nw,
      h: nh,
    });
    setZoom(formatViewBox(target), null, animate);
  }

  function bindCameraAndPan(): void {
    el.zoomBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const vb = btn.getAttribute('data-map-zoom');
        if (vb) setZoom(vb, btn);
      });
    });

    el.stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-zoom-step');
        if (action === 'reset') {
          resetAllFilters();
          return;
        }
        const factor = action === 'in' ? STEP_ZOOM_IN_FACTOR : STEP_ZOOM_OUT_FACTOR;
        const cx = state.currentVB.x + state.currentVB.w / 2;
        const cy = state.currentVB.y + state.currentVB.h / 2;
        const nw = state.currentVB.w * factor;
        const nh = state.currentVB.h * factor;
        setZoom(formatViewBox({ x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh }));
      });
    });

    const svgEl = el.svg;
    if (!svgEl) return;

    let isDragging = false;
    let dragStart = { x: 0, y: 0, vbx: 0, vby: 0 };

    svgEl.addEventListener('pointerdown', (e) => {
      if (state.currentVB.w >= FULL_VIEWBOX.w - 4) return;
      if ((e.target as Element)?.closest('[data-lc-pin]')) return;
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY, vbx: state.currentVB.x, vby: state.currentVB.y };
      svgEl.setPointerCapture(e.pointerId);
      hideTooltip();
    });

    svgEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const rect = svgEl.getBoundingClientRect();
      const dx = ((e.clientX - dragStart.x) / rect.width) * state.currentVB.w;
      const dy = ((e.clientY - dragStart.y) / rect.height) * state.currentVB.h;
      const clamped = clampViewBox({
        x: dragStart.vbx - dx,
        y: dragStart.vby - dy,
        w: state.currentVB.w,
        h: state.currentVB.h,
      });
      state.currentVB = clamped;
      svgEl.setAttribute('viewBox', formatViewBox(clamped));
    });

    const endDrag = () => {
      isDragging = false;
    };
    svgEl.addEventListener('pointerup', endDrag);
    svgEl.addEventListener('pointercancel', endDrag);

    svgEl.addEventListener('dblclick', (e) => {
      if ((e.target as Element)?.closest('[data-lc-pin]')) return;
      const pt = clientToSvgPoint(svgEl, readLiveViewBox(), e.clientX, e.clientY);
      zoomAroundPoint(pt, DOUBLE_CLICK_ZOOM_FACTOR, true);
    });

    svgEl.addEventListener(
      'wheel',
      (e) => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const pt = clientToSvgPoint(svgEl, readLiveViewBox(), e.clientX, e.clientY);
        const factor = e.deltaY < 0 ? WHEEL_ZOOM_IN_FACTOR : WHEEL_ZOOM_OUT_FACTOR;
        zoomAroundPoint(pt, factor, false);
      },
      { passive: false }
    );
  }

  function bindFiltersAndSelection(): void {
    el.clearFilterBtn?.addEventListener('click', resetAllFilters);

    el.regionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeRegion = btn.getAttribute('data-map-region') ?? 'all';
        state.activeGov = null;
        toggleRegionButtonClasses(el.regionBtns, state.activeRegion);
        applyFilters();
        const zoomVb = btn.getAttribute('data-region-zoom');
        if (state.activeRegion === 'all') setZoom(FULL_VIEWBOX_STR, el.zoomBtns[0]);
        else if (zoomVb) setZoom(zoomVb);
      });
    });

    el.govPaths.forEach((path) => {
      path.addEventListener('pointerenter', () => {
        const gid = path.getAttribute('data-gov-path');
        if (gid !== state.activeGov) {
          const hasLC = path.getAttribute('data-gov-has-lc') === 'true';
          path.setAttribute('fill', hasLC ? '#8A1C24' : '#1F293B');
        }
        updateInspectorFromGov(path);
      });
      path.addEventListener('pointerleave', () => highlightGovs(state.activeGov));
      path.addEventListener('click', () => {
        const gid = path.getAttribute('data-gov-path') ?? '';
        state.activeGov = state.activeGov === gid ? null : gid;
        state.activeRegion = 'all';
        toggleRegionButtonClasses(el.regionBtns, 'all');
        applyFilters();
        updateInspectorFromGov(path);
      });
    });

    el.pins.forEach((pin) => {
      const pid = pin.getAttribute('data-lc-pin') ?? '';
      pin.addEventListener('click', () => selectPin(pid, true, false, true));
      pin.addEventListener('pointerenter', () => {
        updateInspectorFromPin(pin);
        highlightGovs(pin.getAttribute('data-lc-gov'));
        showTooltip(pin);
      });
      pin.addEventListener('pointerleave', () => {
        hideTooltip();
        highlightGovs(state.activeGov);
      });
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPin(pid, true, true, true);
        }
      });
    });

    el.chips.forEach((chip) => {
      const pid = chip.getAttribute('data-lc-chip') ?? '';
      chip.addEventListener('click', () => selectPin(pid, true, true, false));
      chip.addEventListener('pointerenter', () => {
        const targetPin = el.pins.find((p) => p.getAttribute('data-lc-pin') === pid);
        if (targetPin) {
          updateInspectorFromPin(targetPin);
          highlightGovs(targetPin.getAttribute('data-lc-gov'));
          showTooltip(targetPin);
        }
      });
      chip.addEventListener('pointerleave', () => {
        hideTooltip();
        highlightGovs(state.activeGov);
      });
    });

    el.searchInput?.addEventListener('input', () => {
      state.searchQuery = el.searchInput?.value ?? '';
      state.activeGov = null;
      applyFilters();
    });
  }

  bindCameraAndPan();
  bindFiltersAndSelection();

  const initGov =
    root.querySelector(`[data-lc-pin="${DEFAULT_PIN_ID}"]`)?.getAttribute('data-lc-gov') ?? null;
  highlightGovs(initGov);
  updatePinGeometryAndLabels(FULL_VIEWBOX);
  updateClearButtonVisibility();

  if (!prefersReduced) {
    gsap.to(root.querySelectorAll('[data-pin-halo]'), {
      scale: 1.32,
      opacity: 0.55,
      duration: 1.8,
      stagger: { each: 0.06, repeat: -1, yoyo: true },
      ease: 'sine.inOut',
      transformOrigin: 'center center',
    });
  }
}

export function initEgyptMaps(): void {
  const roots = document.querySelectorAll<HTMLElement>('[data-egypt-map-root]');
  if (!roots.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  roots.forEach((root) => bindSingleMap(root, prefersReduced));
}
