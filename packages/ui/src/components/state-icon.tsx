import {
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'

import { cn } from '../lib/cn.ts'

/** Where a line stands: done, late, to do, waiting for someone else, to come. */
type LineState = 'done' | 'late' | 'todo' | 'waiting' | 'upcoming'

// Each state has its own shape as well as its colour (a tick, an
// exclamation mark, a clock, an empty ring): never told by colour alone.
const icons: Record<LineState, { icon: Icon; fill: boolean; tone: string }> = {
  done: { icon: CheckCircleIcon, fill: true, tone: 'text-success-fg' },
  late: { icon: WarningCircleIcon, fill: true, tone: 'text-danger' },
  todo: { icon: WarningCircleIcon, fill: true, tone: 'text-warning' },
  waiting: { icon: ClockIcon, fill: false, tone: 'text-info-fg' },
  upcoming: { icon: CircleIcon, fill: false, tone: 'text-fg-subtle' },
}

/** The colour of a line's words in its state (« En retard depuis le… »). */
const lineStateText: Record<LineState, string> = {
  done: 'text-success-fg',
  late: 'text-danger-fg',
  todo: 'text-warning-fg',
  waiting: 'text-info-fg',
  upcoming: 'text-fg-muted',
}

type StateIconProps = {
  state: LineState
  className?: string
}

/**
 * A line's state as a round icon: a tick (done), an exclamation mark (late
 * in red, to do in orange), a clock (waiting), an empty ring (to come).
 *
 * **Use it for** the start of a line whose state matters: a payment, a
 * step, a document.
 *
 * **Key props**: `state`. `lineStateText` gives the matching colour for
 * the words beside it.
 *
 * **Accessibility**: a picture for the eye; say the state in words beside
 * it (`StateLine` does).
 *
 * @summary A line's state as a round icon.
 */
function StateIcon({ state, className }: StateIconProps) {
  const { icon: Glyph, fill, tone } = icons[state]
  return (
    <Glyph
      data-slot="state-icon"
      aria-hidden="true"
      weight={fill ? 'fill' : 'regular'}
      className={cn('size-6 shrink-0', tone, className)}
    />
  )
}

export { StateIcon, lineStateText }
export type { LineState, StateIconProps }
