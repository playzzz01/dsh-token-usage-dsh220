/**
 * Mount/unmount presence with an exit animation window. A popover that unmounts
 * the instant its boolean flips can only animate on the way in; this hook keeps
 * it mounted for `exitMs` so the closing keyframes can play.
 * @module dsh-token-usage/client/presence
 */
/** Presence state for a popover. */
export interface Presence {
    /** Render the element at all (stays true through the exit animation). */
    mounted: boolean;
    /** True while the exit animation runs. */
    closing: boolean;
}
/**
 * Keep an element mounted across a short exit window.
 * @param visible - whether the element should be shown.
 * @param exitMs - exit animation duration; keep in sync with the CSS.
 * @returns mount/closing flags.
 */
export declare function usePresence(visible: boolean, exitMs?: number): Presence;
//# sourceMappingURL=presence.d.ts.map