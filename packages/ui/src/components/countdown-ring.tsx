import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'

/** The words CountdownRing writes, to change on one only. */
type CountdownRingLabels = Partial<Pick<GoGoUIMessages, 'daysLeft'>>

type CountdownRingProps = {
  /** What is counted, for a screen reader: « Jours d'essai restants ». */
  'aria-label': string
  /** What is left, in its middle. */
  value: number
  /** The whole: the ring is full at `max`. */
  max: number
  /** The end is near: the ring turns orange. */
  urgent?: boolean
  className?: string
  /** `daysLeft` says the value to a screen reader (« 3 jours sur 30 »). */
  labels?: CountdownRingLabels
}

// The ring's radius and its length all the way round, in a 56px box.
const RADIUS = 24
const ROUND = 2 * Math.PI * RADIUS

/**
 * What is left of a period as a ring that empties, the number in its
 * middle: read at a glance, from across the screen.
 *
 * **Use it for** a trial's days left, on a plan's card. **Not for** a
 * task's progress (`ProgressBar`).
 *
 * **States**: full to empty; `urgent` in orange.
 *
 * **Key props**: `value`, `max`, `urgent`, `aria-label`, `labels.daysLeft`.
 *
 * **Accessibility**: a `meter`, said as days rather than as a share.
 *
 * @summary A ring that empties as days run out.
 */
function CountdownRing({
  value,
  max,
  urgent = false,
  className,
  labels,
  ...props
}: CountdownRingProps) {
  const messages = useGoGoUIMessages(labels)
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  return (
    <span
      data-slot="countdown-ring"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={messages.daysLeft(value, max)}
      className={cn(
        'relative flex size-11 shrink-0 items-center justify-center',
        className,
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 56 56"
        // Starts at the top, as a clock.
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="5"
          className="stroke-line"
        />
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={ROUND}
          strokeDashoffset={ROUND * (1 - share)}
          className={cn(
            'transition-[stroke-dashoffset] duration-300 ease-standard motion-reduce:transition-none',
            urgent ? 'stroke-warning' : 'stroke-primary',
          )}
        />
      </svg>
      <span className="text-base leading-none font-medium tabular-nums">
        {value}
      </span>
    </span>
  )
}

export { CountdownRing }
export type { CountdownRingProps, CountdownRingLabels }
