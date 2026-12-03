/**
 * dsh-token-usage plugin, browser half.
 *
 * Ported for DSH 0.2.2: the composer statistics below the composer card are
 * two list entries of `conversation.composer.dock` — `activity` (order 0,
 * turn/step counts + speed) and `usage` (order 1, token total + cache hit),
 * registered by `@deepseek-ai/dsh-client-ui-chat`. A plugin replaces one
 * control by registering the SAME id and order with a lower priority.
 *
 * This plugin takes over `activity` with its own bar and blanks `usage`, so
 * the shipped plain-text statistics disappear instead of stacking under the
 * new bar.
 * @module dsh-token-usage/client
 */
import type { Context } from '@deepseek-ai/cordis';
/** Required services: the slot registry and the copy. */
export declare const inject: string[];
/**
 * Client plugin body: take over both shipped composer statistics cells, then
 * withdraw with the fiber.
 * @param ctx - client root context.
 */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map