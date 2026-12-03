import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Settings row for the token-usage surface: opacity and blur of the chip bar
 * and its details panel. It shares the `surface-prefs` store with the bar's
 * right-click tuning popover, so both stay in sync and persist in `localStorage`.
 * @module dsh-token-usage/client/SurfaceSettings
 */
import { useEffect, useState } from 'react';
import { getSurfacePrefs, resetSurfacePrefs, setSurfacePrefs, subscribeSurfacePrefs, SURFACE_DEFAULTS, } from "./surface-prefs.js";
/** Shared label + control row layout. */
const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    fontSize: '13px',
    color: 'var(--dsw-alias-label-secondary)',
};
/**
 * Render the surface controls.
 * @param props - framework props; only the locale seat is used.
 * @returns the settings row content.
 */
export function SurfaceSettings({ t }) {
    const [prefs, setPrefs] = useState(getSurfacePrefs);
    useEffect(() => subscribeSurfacePrefs(setPrefs), []);
    return (_jsxs("div", { style: { display: 'grid', gap: '8px', padding: '2px 0' }, children: [_jsxs("div", { style: rowStyle, children: [_jsx("span", { style: { color: 'var(--dsw-alias-label-primary)' }, children: t('settings.title') }), _jsx("button", { type: "button", onClick: () => { resetSurfacePrefs(); }, style: {
                            border: '1px solid var(--dsw-alias-border-l1)',
                            borderRadius: '6px',
                            background: 'none',
                            color: 'var(--dsw-alias-label-tertiary)',
                            fontSize: '12px',
                            padding: '1px 8px',
                            cursor: 'pointer',
                        }, children: t('settings.reset') })] }), _jsxs("label", { style: rowStyle, children: [_jsx("span", { children: t('settings.opacity') }), _jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' }, children: [_jsx("input", { type: "range", min: 5, max: 100, step: 5, value: Math.round(prefs.opacity * 100), onChange: (event) => { setSurfacePrefs({ opacity: Number(event.target.value) / 100 }); }, style: { width: '150px' } }), _jsxs("span", { style: { minWidth: '36px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }, children: [Math.round(prefs.opacity * 100), "%"] })] })] }), _jsxs("label", { style: rowStyle, children: [_jsx("span", { children: t('settings.blur') }), _jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' }, children: [_jsx("input", { type: "range", min: 0, max: 30, step: 1, value: prefs.blur, onChange: (event) => { setSurfacePrefs({ blur: Number(event.target.value) }); }, style: { width: '150px' } }), _jsxs("span", { style: { minWidth: '36px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }, children: [prefs.blur, "px"] })] })] }), _jsx("div", { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' }, children: t('settings.hint', { value: Math.round(SURFACE_DEFAULTS.opacity * 100) }) })] }));
}
//# sourceMappingURL=SurfaceSettings.js.map