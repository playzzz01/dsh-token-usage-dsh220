/**
 * Anchor hand-off between the composer-scale bar and the frame-wide overlays
 * registered in `shell.overlay`. Popovers rendered inside the composer subtree
 * cannot show a real backdrop blur (the theme puts `backdrop-filter` on an
 * ancestor, which turns it into a backdrop root), so they live at frame level
 * and are positioned from the bar's measured rect.
 * @module dsh-token-usage/client/overlay-anchor
 */
/** Which popover is open. */
export type OverlayMode = 'panel' | 'tune';
/** Viewport rect of the bar. */
export interface BarRect {
    left: number;
    top: number;
    width: number;
}
/** Current anchor state. */
export interface OverlayAnchor {
    mode: OverlayMode | null;
    rect: BarRect | null;
}
/** Read the current anchor. */
export declare function getOverlayAnchor(): OverlayAnchor;
/** Publish an anchor (pass `mode: null` to close every popover). */
export declare function setOverlayAnchor(next: OverlayAnchor): void;
/** Measure the bar and publish it for one open popover. */
export declare function anchorFromElement(mode: OverlayMode, element: HTMLElement | null): void;
/** Subscribe to anchor changes; returns the unsubscribe function. */
export declare function subscribeOverlayAnchor(listener: (anchor: OverlayAnchor) => void): () => void;
//# sourceMappingURL=overlay-anchor.d.ts.map