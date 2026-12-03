/**
 * Pure display derivation for the token-usage bar.
 *
 * Ported for DSH 0.2.2: every figure rides the durable whole-log projections
 * (`sessionStats`, `tokenUsage`, `contextPressure`, `contextBreakdown`). The
 * 0.1.x window-fold fallback is gone — it read a `session` snapshot prop the
 * 0.2.x slot kit no longer hands to `conversation.composer.dock` entries.
 * @module dsh-token-usage/client/derive
 */
/** Zero totals, used until the host publishes the first `sessionStats` value. */
export const EMPTY_STATS = {
    turns: 0,
    steps: 0,
    llmMs: 0,
    toolMs: 0,
    ttftMs: 0,
    ttftSteps: 0,
    decodeMs: 0,
    decodeTokens: 0,
};
/** Compact token count: 517 / 12.2K / 517K / 1.2M (one decimal under three digits). */
export function formatTokens(n) {
    const scaled = (v) => (v >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10));
    if (n < 1e3)
        return String(n);
    if (n < 1e6)
        return `${scaled(n / 1e3)}K`;
    return `${scaled(n / 1e6)}M`;
}
/** Compact duration: 45.2s under a minute, 2m42s from there on. */
export function formatDuration(ms) {
    const s = ms / 1e3;
    if (s < 60)
        return `${Math.round(s * 10) / 10}s`;
    const whole = Math.round(s);
    return `${Math.floor(whole / 60)}m${whole % 60}s`;
}
/** Compact decode throughput: one decimal under 10, integer from there on. */
export function formatTokensPerSecond(tps) {
    const clamped = Math.max(0, tps);
    return clamped >= 10 ? String(Math.round(clamped)) : String(Math.round(clamped * 10) / 10);
}
/** Sum the three disjoint prompt-side billing buckets. */
export function billedInputTokens(usage) {
    return usage.uncachedInputTokens + usage.cacheReadTokens + usage.cacheWriteTokens;
}
/** Cache-hit share of prompt-side input over the whole durable log. */
export function cacheHitPercent(usage) {
    const denominator = billedInputTokens(usage);
    return denominator === 0 ? null : Math.round((usage.cacheReadTokens / denominator) * 100);
}
/**
 * Approximate context occupancy. The numerator is `projectedTokens` — the
 * provider sample carried forward over the surface's movement since — so
 * compaction shows immediately instead of waiting for the next request to
 * report usage; it falls back to the bare sample only for a log whose
 * projection predates that field.
 */
export function contextOccupancy(pressure) {
    const usedTokens = pressure?.projectedTokens ?? pressure?.pressureTokens;
    if (usedTokens === undefined || pressure?.contextWindow === undefined)
        return null;
    return {
        percent: Math.min(100, Math.round((usedTokens / pressure.contextWindow) * 100)),
        usedTokens,
        contextWindow: pressure.contextWindow,
    };
}
/** Decode throughput over usage-reporting steps; null when no sampled step exists. */
export function tokensPerSecondOf(stats) {
    return stats.decodeMs > 0 ? stats.decodeTokens / (stats.decodeMs / 1e3) : null;
}
/** Mean first-token latency over steps that recorded one; null when none did. */
export function ttftAverageOf(stats) {
    return stats.ttftSteps > 0 ? stats.ttftMs / stats.ttftSteps : null;
}
//# sourceMappingURL=derive.js.map