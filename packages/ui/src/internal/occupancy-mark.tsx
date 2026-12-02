import { CheckIcon } from '@phosphor-icons/react'

import type { GoGoUIMessages } from '../i18n/messages.ts'
import type { DayOccupancy } from './timeline-rows.ts'

/**
 * One day of ResourceTimeline's first line: a tick when every line is
 * free, the count taken (« 1/3 ») when some are, a full dot when none is
 * left. Each a shape of its own, read out in words.
 */
function OccupancyMark({
  count,
  messages,
}: {
  count: DayOccupancy
  messages: Pick<
    GoGoUIMessages,
    'timelineAllFree' | 'timelineAllTaken' | 'timelineTaken'
  >
}) {
  if (count.taken === 0) {
    return (
      <>
        <CheckIcon
          aria-hidden="true"
          weight="bold"
          className="relative mx-auto size-3.5 text-success-fg"
        />
        <span className="sr-only">{messages.timelineAllFree}</span>
      </>
    )
  }
  if (count.taken >= count.total) {
    return (
      <>
        <span
          aria-hidden="true"
          className="relative mx-auto block size-2.5 rounded-full bg-danger"
        />
        <span className="sr-only">{messages.timelineAllTaken}</span>
      </>
    )
  }
  return (
    <span className="relative text-xs text-fg-muted tabular-nums">
      <span aria-hidden="true">
        {count.taken}/{count.total}
      </span>
      <span className="sr-only">
        {messages.timelineTaken(count.taken, count.total)}
      </span>
    </span>
  )
}

export { OccupancyMark }
