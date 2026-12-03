/**
 * Pure display derivation for the token-usage bar.
 *
 * Ported for DSH 0.2.2: every figure rides the durable whole-log projections
 * (`sessionStats`, `tokenUsage`, `contextPressure`, `contextBreakdown`). The
 * 0.1.x window-fold fallback is gone — it read a `session` snapshot prop the
 * 0.2.x slot kit no longer hands to `conversation.composer.dock` entries.
 * @module dsh-token-usage/client/derive
 */
/** Durable cumulative provider usage for the complete session log. */
export interface TokenUsageProjection {
    uncachedInputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
}
/** Approximate context occupancy for a status display. */
export interface ContextPressureProjection {
    pressureTokens?: number;
    projectedTokens?: number;
    contextWindow?: number;
}
/** Heuristic composition of the next request's context. */
export interface ContextBreakdownProjection {
    systemTokens: number;
    toolsTokens: number;
    messageTokens: number;
}
/** Whole-log totals folded by the `sessionStats` projection unit. */
export interface SessionStatsProjection {
    turns: number;
    steps: number;
    llmMs: number;
    toolMs: number;
    ttftMs: number;
    ttftSteps: number;
    decodeMs: number;
    decodeTokens: number;
}
/** Zero totals, used until the host publishes the first `sessionStats` value. */
export declare const EMPTY_STATS: SessionStatsProjection;
/** Compact token count: 517 / 12.2K / 517K / 1.2M (one decimal under three digits). */
export declare function formatTokens(n: number): string;
/** Compact duration: 45.2s under a minute, 2m42s from there on. */
export declare function formatDuration(ms: number): string;
/** Compact decode throughput: one decimal under 10, integer from there on. */
export declare function formatTokensPerSecond(tps: number): string;
/** Sum the three disjoint prompt-side billing buckets. */
export declare function billedInputTokens(usage: TokenUsageProjection): number;
/** Cache-hit share of prompt-side input over the whole durable log. */
export declare function cacheHitPercent(usage: TokenUsageProjection): number | null;
/** Approximate context occupancy; null until both numerator and capacity are known. */
export interface ContextOccupancy {
    percent: number;
    usedTokens: number;
    contextWindow: number;
}
/**
 * Approximate context occupancy. The numerator is `projectedTokens` — the
 * provider sample carried forward over the surface's movement since — so
 * compaction shows immediately instead of waiting for the next request to
 * report usage; it falls back to the bare sample only for a log whose
 * projection predates that field.
 */
export declare function contextOccupancy(pressure: ContextPressureProjection | undefined): ContextOccupancy | null;
/** Whole-log stats source. */
export type StatsSource = SessionStatsProjection;
/** Decode throughput over usage-reporting steps; null when no sampled step exists. */
export declare function tokensPerSecondOf(stats: StatsSource): number | null;
/** Mean first-token latency over steps that recorded one; null when none did. */
export declare function ttftAverageOf(stats: StatsSource): number | null;
//# sourceMappingURL=derive.d.ts.map