import { cn } from '../lib/cn.ts'

type TimelineDayHeadProps = {
  /** « sam. » and « 14 », in sight. */
  weekday: string
  number: number
  /** The whole day, read out: « samedi 14 juin, Pentecôte, aujourd'hui ». */
  name: string
  today: boolean
  weekend: boolean
  /** A day apart (a public holiday): tinted. */
  noted: boolean
  /** A period apart (school holidays): tinted more lightly. */
  tinted: boolean
}

/**
 * The week opens on today, in the middle of the days in sight, when the
 * days scroll (on a phone): a callback ref on today's column. Only the
 * table scrolls, never the page.
 */
function centerToday(node: HTMLTableCellElement | null) {
  const scroller = node?.closest('[data-slot=resource-timeline-scroller]')
  if (!node || !(scroller instanceof HTMLElement)) return
  // Centred in what the lines' names, stuck on the left, leave.
  const names = scroller.querySelector('th')?.offsetWidth ?? 0
  scroller.scrollLeft =
    node.offsetLeft -
    names -
    (scroller.clientWidth - names) / 2 +
    node.offsetWidth / 2
}

/** One day's column head of ResourceTimeline: « Sam. 14 ». */
function TimelineDayHead({
  weekday,
  number,
  name,
  today,
  weekend,
  noted,
  tinted,
}: TimelineDayHeadProps) {
  return (
    <th
      ref={today ? centerToday : undefined}
      scope="col"
      className={cn(
        // relative: its words read out stay inside the table, which
        // scrolls, instead of widening the page on a phone.
        'relative border-s border-b border-line px-0 py-1.5 text-center font-normal',
        weekend && 'bg-subtle',
        tinted && 'bg-info-subtle/50',
        noted && 'bg-warning-subtle/70',
        today && 'font-medium text-fg',
      )}
    >
      {/* Its width holds the column's on a phone: a table cell ignores its
          own min-width. */}
      <span
        aria-hidden="true"
        className="flex min-w-16 items-center justify-center gap-1.5 py-1 leading-tight"
      >
        <span className="text-sm text-fg-muted first-letter:uppercase">
          {weekday}
        </span>
        <span
          className={cn(
            'flex size-6 items-center justify-center rounded-full tabular-nums',
            today && 'bg-primary text-primary-foreground',
          )}
        >
          {number}
        </span>
      </span>
      <span className="sr-only">{name}</span>
    </th>
  )
}

export { TimelineDayHead }
