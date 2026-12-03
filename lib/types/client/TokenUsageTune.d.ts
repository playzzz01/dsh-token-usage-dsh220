/**
 * Right-click tuning popover, rendered in the frame-wide `shell.overlay` slot
 * so its backdrop blur sees the page content (a composer-subtree popover would
 * be neutralized by the theme's ancestor `backdrop-filter` backdrop root).
 * Enter and exit both ease, so the popover fades/scales in and out.
 * @module dsh-token-usage/client/TokenUsageTune
 */
import type { TokenUsageKey } from './locales.ts';
/** Namespace-bound translate function for this plugin's copy. */
type Translate = (key: TokenUsageKey, params?: Record<string, string | number>) => string;
/**
 * Render the tuning popover while the bar keeps the `tune` anchor (and through
 * its exit animation).
 * @param props - framework props; only the locale seat is used.
 * @returns the popover, or null while fully closed.
 */
export declare function TokenUsageTune({ t }: {
    t: Translate;
}): import("react").JSX.Element | null;
export {};
//# sourceMappingURL=TokenUsageTune.d.ts.map