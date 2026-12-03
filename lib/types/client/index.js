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
import { NS, en, zh } from "./locales.js";
import { applySurfacePrefs, getSurfacePrefs } from "./surface-prefs.js";
import { SurfaceSettings } from "./SurfaceSettings.js";
import { TokenUsageBar } from "./TokenUsageBar.js";
import { TokenUsageTune } from "./TokenUsageTune.js";
/** Replacement for the shipped `usage` pill: keep the cell, drop the content. */
function HiddenStatPill() {
    return null;
}
/** Required services: the slot registry and the copy. */
export const inject = ['slots', 'locale'];
/**
 * Hide the shipped composer ContextMeter ring. It is not a slot entry — the
 * conversation InputBar renders it directly next to the dock — so the only
 * way to retire it from a plugin is a stylesheet rule. Its root span is the
 * only element carrying an `--dsh-context-*` anchor name.
 */
const HIDE_BUILTIN_CONTEXT_METER = [
    'div[data-composer-dock] > span[style*="--dsh-context"] { display: none !important; }',
].join('\n');
/**
 * Client plugin body: take over both shipped composer statistics cells, then
 * withdraw with the fiber.
 * @param ctx - client root context.
 */
export function apply(ctx) {
    const locale = ctx.locale;
    const slots = ctx.slots;
    ctx.effect(() => locale.register(NS, { zh, en }), 'dsh-token-usage: dictionaries');
    // Publish the persisted surface knobs before the bar first renders.
    ctx.effect(() => {
        applySurfacePrefs(getSurfacePrefs());
        return () => { };
    }, 'dsh-token-usage: surface preferences');
    ctx.effect(() => {
        if (typeof document === 'undefined')
            return () => { };
        const tag = document.createElement('style');
        tag.dataset.plugin = 'dsh-token-usage';
        tag.dataset.pluginCss = 'dsh-token-usage/hide-builtin-context-meter';
        tag.textContent = HIDE_BUILTIN_CONTEXT_METER;
        document.head.appendChild(tag);
        return () => { tag.remove(); };
    }, 'dsh-token-usage: hide built-in context meter');
    // The dock slot is declared by ui-conversation; registering before the
    // declaration would throw, so wait for the inject hook. Same id + order as
    // the shipped pills, lower priority — the replacement wins.
    slots.inject('conversation.composer.dock', function* () {
        yield slots.register({ name: 'conversation.composer.dock', id: 'activity', order: 0, priority: -1, locale: NS }, TokenUsageBar);
        yield slots.register({ name: 'conversation.composer.dock', id: 'usage', order: 1, priority: -1, locale: NS }, HiddenStatPill);
    });
    // Right-click tuning popover lives at frame level (shell.overlay), outside
    // the composer subtree, so its backdrop blur is not neutralized.
    slots.inject('shell.overlay', function* () {
        yield slots.register({ name: 'shell.overlay', id: 'token-usage-tune', locale: NS }, TokenUsageTune);
    });
    // Surface controls (opacity / blur) ride the General settings list, so a
    // theme plugin flooding theme surfaces to transparent stays tunable.
    slots.inject('settings.general.item', function* () {
        yield slots.register({ name: 'settings.general.item', id: 'token-usage-surface', order: 80, locale: NS }, SurfaceSettings);
    });
}
//# sourceMappingURL=index.js.map