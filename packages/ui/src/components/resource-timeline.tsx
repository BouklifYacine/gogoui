import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { OccupancyMark } from '../internal/occupancy-mark.tsx'
import { TimelineCell } from '../internal/timeline-cell.tsx'
import { TimelineDayHead } from '../internal/timeline-day-head.tsx'
import { dayOccupancy, timelineRow } from '../internal/timeline-rows.ts'
import type { TimelineItem, TimelineRow } from '../internal/timeline-rows.ts'
import { cn } from '../lib/cn.ts'

/** The words ResourceTimeline writes, to change on one only. */
type ResourceTimelineLabels = Partial<
  Pick<
    GoGoUIMessages,
    | 'timelineAvailability'
    | 'timelineResources'
    | 'timelineAllFree'
    | 'timelineAllTaken'
    | 'timelineTaken'
    | 'timelineFreeDay'
    | 'timelineBlocked'
    | 'timelineOthers'
    | 'periodToday'
  >
>

/** One column of ResourceTimeline. */
type TimelineDay = {
  /** `YYYY-MM-DD`. */
  date: string
  /** A day apart, named and tinted: a public holiday. */
  note?: string
  /** Tinted more lightly: a day of school holidays. */
  tinted?: boolean
}

type ResourceTimelineProps = {
  /** What the table shows, for a screen reader. */
  caption: string
  days: TimelineDay[]
  rows: TimelineRow[]
  items: TimelineItem[]
  /** Today, `YYYY-MM-DD`: a line down its column; the days before are past. */
  today: string
  /** The page's whole height: the lines share it. */
  fill?: boolean
  /** A free day touched: hold it, on that line and that day. */
  onFreeClick?: (date: string, rowId: string) => void
  /** An item clicked, and its element: a popover stands beside it. */
  onItemClick?: (item: TimelineItem, anchor: Element) => void
  className?: string
  labels?: ResourceTimelineLabels
}

// A day, read as UTC so that no time zone moves it.
const dayOf = (date: string) => new Date(`${date}T00:00:00Z`)

/**
 * A week or more with one line per resource and one column per day, to
 * see at a glance which room is taken when. Above the lines, how many are
 * taken each day: a tick when all are free, « 1/3 », a dot when none is
 * left. An item is a rounded bar across its days, an option with a dashed
 * edge. A free day is a button to hold it. On a narrow screen the days
 * scroll, the names stay in place, today in the middle.
 *
 * **Use it for** a venue's rooms, a team's people, cars to rent: who
 * holds what, day by day. **Not for** one calendar of events (`Calendar`).
 *
 * **Key props**: `days` (with `note` and `tinted`), `rows` (a `whole`
 * line holds them all), `items` (`start`, `end`, `title`, `details`,
 * `option`, the bar's colours, `description`), `today`, `onFreeClick`,
 * `onItemClick`, `fill`.
 *
 * **Accessibility**: a real table with a caption: a screen reader says
 * the line and the day of each cell, and each item in full.
 *
 * @summary Resources by day: who holds what, at a glance.
 */
function ResourceTimeline({
  caption,
  days,
  rows,
  items,
  today,
  fill = false,
  onFreeClick,
  onItemClick,
  className,
  labels,
}: ResourceTimelineProps) {
  const messages = useGoGoUIMessages(labels)
  const dates = days.map((day) => day.date)
  const wholeIds = new Set(rows.filter((row) => row.whole).map((row) => row.id))
  const cells = rows.map((row) => timelineRow(row, wholeIds, items, dates))
  const occupancy = dayOccupancy(rows, cells, dates)
  const weekday = new Intl.DateTimeFormat(messages.intlLocale, {
    weekday: 'short',
    timeZone: 'UTC',
  })
  const fullDay = new Intl.DateTimeFormat(messages.intlLocale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  // Saturday and Sunday, a little apart from the week.
  const isWeekend = (date: string) => [0, 6].includes(dayOf(date).getUTCDay())

  return (
    <div
      data-slot="resource-timeline"
      className={cn('flex flex-col gap-3', fill && 'h-full', className)}
    >
      <div
        data-slot="resource-timeline-scroller"
        className={cn(
          'overflow-x-auto rounded-xl border border-line bg-card',
          fill && 'min-h-0 flex-1 overflow-y-auto',
        )}
      >
        {/* The days share the width, each at least as wide as its head:
            on a phone they scroll. Filling the screen, the lines grow. */}
        <table
          className={cn('w-full border-collapse text-sm', fill && 'h-full')}
        >
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-30 w-24 min-w-24 border-b border-line bg-card px-3 py-2 text-start font-medium text-fg-muted sm:w-36 sm:min-w-36"
              >
                {messages.timelineResources}
              </th>
              {days.map((day) => {
                const parts = [fullDay.format(dayOf(day.date))]
                if (day.note) parts.push(day.note)
                if (day.date === today)
                  parts.push(messages.periodToday.toLowerCase())
                return (
                  <TimelineDayHead
                    key={day.date}
                    weekday={weekday.format(dayOf(day.date))}
                    number={dayOf(day.date).getUTCDate()}
                    name={parts.join(', ')}
                    today={day.date === today}
                    weekend={isWeekend(day.date)}
                    noted={Boolean(day.note)}
                    tinted={Boolean(day.tinted)}
                  />
                )
              })}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th
                scope="row"
                className="sticky left-0 z-30 border-b-2 border-line bg-card px-3 py-2 text-start text-xs font-medium text-fg-muted"
              >
                {messages.timelineAvailability}
              </th>
              {occupancy.map((count, index) => {
                const date = dates[index] ?? ''
                return (
                  <td
                    key={date}
                    className={cn(
                      'relative h-9 border-s border-b-2 border-line p-0 text-center',
                      isWeekend(date) && 'bg-subtle/60',
                    )}
                  >
                    {date === today && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-primary/60"
                      />
                    )}
                    {/* A day gone by is neither free nor to hold. */}
                    {date >= today && (
                      <OccupancyMark count={count} messages={messages} />
                    )}
                  </td>
                )
              })}
            </tr>
            {rows.map((row, line) => (
              <tr
                key={row.id}
                // Filling the screen, the lines share what is left.
                style={fill ? { height: `${100 / rows.length}%` } : undefined}
              >
                <th
                  scope="row"
                  className="sticky left-0 z-30 border-b border-line bg-card px-3 py-2 text-start font-medium"
                >
                  <span className="flex w-18 items-center gap-2 sm:w-30">
                    {row.color && (
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: row.color }}
                      />
                    )}
                    <span className="flex min-w-0 flex-col leading-tight">
                      {/* Two lines rather than « Salle des Ch… ». */}
                      <span className="line-clamp-3 break-words sm:line-clamp-2">
                        {row.name}
                      </span>
                      {row.hint && (
                        <span className="text-xs font-normal text-fg-muted max-sm:hidden">
                          {row.hint}
                        </span>
                      )}
                    </span>
                  </span>
                </th>
                {(cells[line] ?? []).map((cell, index) => {
                  const date = dates[index] ?? ''
                  return (
                    <TimelineCell
                      key={date}
                      cell={cell}
                      today={date === today}
                      past={date < today}
                      weekend={isWeekend(date)}
                      rowName={row.name}
                      dayName={fullDay.format(dayOf(date))}
                      onFree={
                        onFreeClick
                          ? () => onFreeClick(date, row.id)
                          : undefined
                      }
                      onItem={onItemClick}
                      messages={messages}
                    />
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export { ResourceTimeline }
export type {
  ResourceTimelineProps,
  ResourceTimelineLabels,
  TimelineDay,
  TimelineItem,
  TimelineRow,
}
