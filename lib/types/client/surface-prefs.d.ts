/**
 * Shared store for the bar's surface knobs (opacity + blur). One source of
 * truth keeps the Settings row and the right-click tuning popover in sync, and
 * the values apply as `--dsh-token-usage-*` custom properties on the document
 * root so both the chip bar and its details panel follow.
 * @module dsh-token-usage/client/surface-prefs
 */
/** Persisted surface preferences. */
export interface SurfacePrefs {
    /** Background alpha, 0.05–1. */
    opacity: number;
    /** Backdrop blur in px, 0–30. */
    blur: number;
}
/** Defaults: a readable frosted surface. */
export declare const SURFACE_DEFAULTS: SurfacePrefs;
/** Publish preferences as CSS custom properties on the document root. */
export declare function applySurfacePrefs(prefs: SurfacePrefs): void;
/** Current preferences (loads from storage on first use). */
export declare function getSurfacePrefs(): SurfacePrefs;
/** Merge a patch, persist, publish, and notify listeners. */
export declare function setSurfacePrefs(patch: Partial<SurfacePrefs>): SurfacePrefs;
/** Restore the defaults. */
export declare function resetSurfacePrefs(): SurfacePrefs;
/** Subscribe to preference changes; returns the unsubscribe function. */
export declare function subscribeSurfacePrefs(listener: (prefs: SurfacePrefs) => void): () => void;
//# sourceMappingURL=surface-prefs.d.ts.map