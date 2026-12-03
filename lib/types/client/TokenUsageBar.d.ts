/**
 * The token-usage dock bar: a click-to-open details panel plus a compact
 * chip row under the composer card showing context occupancy, billed
 * input/output tokens, cache-hit share, decode throughput, and first-token
 * latency. Registered into `conversation.composer.dock`, shadowing the
 * shipped plain-text stats line (cell id "stats", priority -1).
 *
 * All figures ride the durable whole-log projections (`sessionStats`,
 * `tokenUsage`, `contextPressure`, `contextBreakdown`); the window fold
 * serves only as the no-projection fallback.
 * @module dsh-token-usage/client/TokenUsageBar
 */
import type { ContextBreakdownProjection, ContextPressureProjection, SessionStatsProjection, TokenUsageProjection } from './derive.ts';
import type { TokenUsageKey } from './locales.ts';
/** Projection keys this bar reads. */
interface ProjectionMap {
    tokenUsage: TokenUsageProjection;
    contextPressure: ContextPressureProjection;
    contextBreakdown: ContextBreakdownProjection;
    sessionStats: SessionStatsProjection;
}
/** Framework hook seat: read one projection value by key (0.2.x slot kit). */
type UseProjection = <K extends keyof ProjectionMap>(key: K) => ProjectionMap[K] | undefined;
/** Namespace-bound translate function for this plugin's copy. */
type Translate = (key: TokenUsageKey, params?: Record<string, string | number>) => string;
/**
 * Component props: the framework standard kit subset this entry consumes.
 * The 0.2.x slot kit hands session-scope entries `useProjection` (and the
 * declared locale seat) only — there is no conversation snapshot prop.
 */
export interface TokenUsageBarProps {
    /** The fifth framework hook seat: key-addressed projection reader. */
    useProjection: UseProjection;
    /** Locale seat of the declared `tokenUsage` namespace. */
    t: Translate;
}
/**
 * Render the token-usage bar and its details panel.
 * @param props - framework props subset (see {@link TokenUsageBarProps}).
 * @returns the dock entry content, or null until any usage datum exists.
 */
export declare function TokenUsageBar({ useProjection, t }: TokenUsageBarProps): import("react").JSX.Element | null;
export {};
//# sourceMappingURL=TokenUsageBar.d.ts.map