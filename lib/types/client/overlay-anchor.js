/**
 * Anchor hand-off between the composer-scale bar and the frame-wide overlays
 * registered in `shell.overlay`. Popovers rendered inside the composer subtree
 * cannot show a real backdrop blur (the theme puts `backdrop-filter` on an
 * ancestor, which turns it into a backdrop root), so they live at frame level
 * and are positioned from the bar's measured rect.
 * @module dsh-token-usage/client/overlay-anchor
 */
/** Latest published state. */
let current = { mode: null, rect: null };
/** Listeners notified after every change. */
const listeners = new Set();
/** Read the current anchor. */
export function getOverlayAnchor() {
    return current;
}
/** Publish an anchor (pass `mode: null` to close every popover). */
export function setOverlayAnchor(next) {
    current = next;
    for (const listener of listeners)
        listener(next);
}
/** Measure the bar and publish it for one open popover. */
export function anchorFromElement(mode, element) {
    if (element === null) {
        setOverlayAnchor({ mode: null, rect: null });
        return;
    }
    const box = element.getBoundingClientRect();
    setOverlayAnchor({ mode, rect: { left: box.left, top: box.top, width: box.width } });
}
/** Subscribe to anchor changes; returns the unsubscribe function. */
export function subscribeOverlayAnchor(listener) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}
//# sourceMappingURL=overlay-anchor.js.map