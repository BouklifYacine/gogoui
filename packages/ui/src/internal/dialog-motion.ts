/*
 * How every centred dialog (Dialog, AlertDialog, so ConfirmDialog and
 * SettingDialog too) comes and goes, after Arc UI (https://uiarc.dev, MIT
 * licence, Elia Kuratli).
 *
 * In CSS only, on Base UI's `data-starting-style` / `data-ending-style`:
 * transitions, not keyframes, so a close that interrupts the opening leaves
 * from where the window is. The veil fades in over 200ms; the window rises
 * 8px and grows from .96 on a spring that never overshoots, its opacity
 * quicker (150ms). The exit is shorter and quieter: 4px, .98, 150ms.
 *
 * Reduced motion: the global rule of styles.css (and GoGoUIProvider
 * motion="off") brings every transition to nothing, so it simply appears.
 */

/** The veil behind a dialog. */
export const dialogOverlayMotion =
  'transition-opacity duration-(--motion-standard) ease-enter data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-(--motion-fast) data-ending-style:ease-standard'

/**
 * The window, centred with translate -50%: the entrance only moves
 * translate's y and scale, so the centring stays.
 */
export const dialogPopupMotion =
  '[transition-property:opacity,translate,scale] [transition-duration:var(--motion-fast),var(--motion-spring),var(--motion-spring)] [transition-timing-function:var(--motion-ease-enter),var(--motion-ease-spring),var(--motion-ease-spring)] md:data-starting-style:translate-y-[calc(-50%+8px)] md:data-starting-style:scale-96 data-starting-style:opacity-0 md:data-ending-style:translate-y-[calc(-50%+4px)] md:data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-(--motion-fast) data-ending-style:ease-standard max-md:data-starting-style:translate-y-full max-md:data-ending-style:translate-y-full'

/**
 * On a phone (under 48rem) the window is a sheet that rises from the
 * bottom, where the thumb is, the whole width; a long one scrolls inside.
 * It slides up as it opens and down as it closes, on the same spring
 * (dialogPopupMotion's phone half). At a desk nothing changes: centred.
 */
export const dialogPhoneSheet =
  'max-md:top-auto max-md:bottom-0 max-md:left-0 max-md:max-h-[calc(100dvh-2.5rem)] max-md:w-full max-md:max-w-none! max-md:translate-x-0 max-md:translate-y-0 max-md:overflow-y-auto max-md:rounded-t-3xl max-md:rounded-b-none max-md:pb-[calc(1.5rem+env(safe-area-inset-bottom))]'

/**
 * A footer's buttons on a phone: the whole width each, even a submit
 * button wrapped in its own box; the footer's corners square, on the
 * screen's edge.
 */
export const dialogPhoneFooter =
  'max-md:rounded-none max-md:[&>*>[data-slot=button]]:w-full'
