/**
 * Shared store for the bar's surface knobs (opacity + blur). One source of
 * truth keeps the Settings row and the right-click tuning popover in sync, and
 * the values apply as `--dsh-token-usage-*` custom properties on the document
 * root so both the chip bar and its details panel follow.
 * @module dsh-token-usage/client/surface-prefs
 */
/** Defaults: a readable frosted surface. */
export const SURFACE_DEFAULTS = { opacity: 0.72, blur: 12 };
/** localStorage key owned by this plugin. */
const STORAGE_KEY = 'dsh-token-usage:surface';
/** Latest published value (lazily read from storage). */
let current;
/** Listeners notified after every change. */
const listeners = new Set();
/** Coerce a parsed object into valid preferences. */
function normalize(parsed) {
    return {
        opacity: typeof parsed.opacity === 'number' && Number.isFinite(parsed.opacity)
            ? parsed.opacity
            : SURFACE_DEFAULTS.opacity,
        blur: typeof parsed.blur === 'number' && Number.isFinite(parsed.blur)
            ? parsed.blur
            : SURFACE_DEFAULTS.blur,
    };
}
/** Read the persisted preferences, falling back to the defaults. */
function read() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw === null)
            return SURFACE_DEFAULTS;
        return normalize(JSON.parse(raw));
    }
    catch {
        return SURFACE_DEFAULTS;
    }
}
/** Publish preferences as CSS custom properties on the document root. */
export function applySurfacePrefs(prefs) {
    if (typeof document === 'undefined')
        return;
    const root = document.documentElement;
    root.style.setProperty('--dsh-token-usage-opacity', String(prefs.opacity));
    root.style.setProperty('--dsh-token-usage-blur', `${prefs.blur}px`);
}
/** Current preferences (loads from storage on first use). */
export function getSurfacePrefs() {
    if (current === undefined) {
        current = read();
        applySurfacePrefs(current);
    }
    return current;
}
/** Merge a patch, persist, publish, and notify listeners. */
export function setSurfacePrefs(patch) {
    const next = normalize({ ...getSurfacePrefs(), ...patch });
    current = next;
    applySurfacePrefs(next);
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    catch {
        // Private-mode storage failures must not break the controls.
    }
    for (const listener of listeners)
        listener(next);
    return next;
}
/** Restore the defaults. */
export function resetSurfacePrefs() {
    return setSurfacePrefs(SURFACE_DEFAULTS);
}
/** Subscribe to preference changes; returns the unsubscribe function. */
export function subscribeSurfacePrefs(listener) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}
//# sourceMappingURL=surface-prefs.js.map