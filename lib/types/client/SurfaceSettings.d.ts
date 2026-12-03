/**
 * Settings row for the token-usage surface: opacity and blur of the chip bar
 * and its details panel. It shares the `surface-prefs` store with the bar's
 * right-click tuning popover, so both stay in sync and persist in `localStorage`.
 * @module dsh-token-usage/client/SurfaceSettings
 */
import type { TokenUsageKey } from './locales.ts';
/** Namespace-bound translate function for this plugin's copy. */
type Translate = (key: TokenUsageKey, params?: Record<string, string | number>) => string;
/**
 * Render the surface controls.
 * @param props - framework props; only the locale seat is used.
 * @returns the settings row content.
 */
export declare function SurfaceSettings({ t }: {
    t: Translate;
}): import("react").JSX.Element;
export {};
//# sourceMappingURL=SurfaceSettings.d.ts.map