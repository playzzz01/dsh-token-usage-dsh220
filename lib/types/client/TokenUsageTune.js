import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Right-click tuning popover, rendered in the frame-wide `shell.overlay` slot
 * so its backdrop blur sees the page content (a composer-subtree popover would
 * be neutralized by the theme's ancestor `backdrop-filter` backdrop root).
 * Enter and exit both ease, so the popover fades/scales in and out.
 * @module dsh-token-usage/client/TokenUsageTune
 */
import { useEffect, useState } from 'react';
import { getOverlayAnchor, subscribeOverlayAnchor } from "./overlay-anchor.js";
import { getSurfacePrefs, resetSurfacePrefs, setSurfacePrefs, subscribeSurfacePrefs } from "./surface-prefs.js";
import { usePresence } from "./presence.js";
import css from './TokenUsageBar.module.css';
/**
 * Render the tuning popover while the bar keeps the `tune` anchor (and through
 * its exit animation).
 * @param props - framework props; only the locale seat is used.
 * @returns the popover, or null while fully closed.
 */
export function TokenUsageTune({ t }) {
    const [anchor, setAnchor] = useState(getOverlayAnchor);
    const [prefs, setPrefs] = useState(getSurfacePrefs);
    const [rect, setRect] = useState(anchor.rect);
    const visible = anchor.mode === 'tune';
    const presence = usePresence(visible);
    useEffect(() => subscribeOverlayAnchor(setAnchor), []);
    useEffect(() => subscribeSurfacePrefs(setPrefs), []);
    useEffect(() => {
        if (anchor.rect !== null)
            setRect(anchor.rect);
    }, [anchor.rect]);
    if (!presence.mounted || rect === null)
        return null;
    const style = {
        position: 'fixed',
        left: rect.left + rect.width / 2,
        bottom: window.innerHeight - rect.top + 8,
    };
    return (_jsxs("div", { className: css.tune, "data-token-usage-overlay": true, "data-state": presence.closing ? 'closing' : 'open', style: style, role: "dialog", "aria-label": t('settings.title'), children: [_jsxs("div", { className: css.tuneHead, children: [_jsx("span", { children: t('settings.title') }), _jsxs("span", { className: css.tuneValue, children: [Math.round(prefs.opacity * 100), "% \u00B7 ", prefs.blur, "px"] })] }), _jsxs("label", { className: css.tuneRow, children: [_jsx("span", { children: t('settings.opacity') }), _jsx("input", { type: "range", min: 5, max: 100, step: 5, value: Math.round(prefs.opacity * 100), onChange: (event) => { setSurfacePrefs({ opacity: Number(event.target.value) / 100 }); } })] }), _jsxs("label", { className: css.tuneRow, children: [_jsx("span", { children: t('settings.blur') }), _jsx("input", { type: "range", min: 0, max: 30, step: 1, value: prefs.blur, onChange: (event) => { setSurfacePrefs({ blur: Number(event.target.value) }); } })] }), _jsx("button", { type: "button", className: css.tuneReset, onClick: () => { resetSurfacePrefs(); }, children: t('settings.reset') })] }));
}
//# sourceMappingURL=TokenUsageTune.js.map