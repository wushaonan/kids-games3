export function onTap(el, callback, { deadZone = 10 } = {}) {
  let startX = 0;
  let startY = 0;

  el.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
    startY = event.clientY;
  });

  el.addEventListener('pointerup', (event) => {
    const moved = Math.hypot(event.clientX - startX, event.clientY - startY);
    if (moved <= deadZone) {
      callback(event);
    }
  });
}

export function onDrag(el, callbacks, { deadZone = 8 } = {}) {
  let pointerId;
  let startX = 0;
  let startY = 0;
  let dragging = false;

  el.addEventListener('pointerdown', (event) => {
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    dragging = false;
    el.setPointerCapture(pointerId);
    callbacks.onStart?.(event);
  });

  el.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!dragging && Math.hypot(dx, dy) < deadZone) return;

    dragging = true;
    callbacks.onMove?.(event, { dx, dy });
  });

  el.addEventListener('pointerup', (event) => {
    if (event.pointerId !== pointerId) return;
    callbacks.onEnd?.(event, { dragging });
    pointerId = undefined;
    dragging = false;
  });

  el.addEventListener('pointercancel', (event) => {
    if (event.pointerId !== pointerId) return;
    callbacks.onCancel?.(event);
    pointerId = undefined;
    dragging = false;
  });
}

export function preventScroll(el) {
  el.style.touchAction = 'none';
  el.addEventListener('touchmove', (event) => event.preventDefault(), { passive: false });
}

export function requestFullscreen(el = document.documentElement) {
  if (document.fullscreenElement) return Promise.resolve();
  if (!el.requestFullscreen) return Promise.resolve();
  return el.requestFullscreen().catch(() => {});
}
