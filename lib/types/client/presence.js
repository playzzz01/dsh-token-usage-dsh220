/**
 * Mount/unmount presence with an exit animation window. A popover that unmounts
 * the instant its boolean flips can only animate on the way in; this hook keeps
 * it mounted for `exitMs` so the closing keyframes can play.
 * @module dsh-token-usage/client/presence
 */
import { useEffect, useState } from 'react';
/**
 * Keep an element mounted across a short exit window.
 * @param visible - whether the element should be shown.
 * @param exitMs - exit animation duration; keep in sync with the CSS.
 * @returns mount/closing flags.
 */
export function usePresence(visible, exitMs = 160) {
    const [mounted, setMounted] = useState(visible);
    const [closing, setClosing] = useState(false);
    useEffect(() => {
        if (visible) {
            setMounted(true);
            setClosing(false);
            return;
        }
        if (!mounted)
            return;
        setClosing(true);
        const timer = setTimeout(() => {
            setMounted(false);
            setClosing(false);
        }, exitMs);
        return () => { clearTimeout(timer); };
    }, [visible, mounted, exitMs]);
    return { mounted, closing };
}
//# sourceMappingURL=presence.js.map