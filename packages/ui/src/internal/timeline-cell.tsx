import { cn } from '../lib/cn.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import type { TimelineCellData, TimelineItem } from './timeline-rows.ts'

type TimelineCellProps = {
  cell: TimelineCellData
  /** Today: a line down its column. */
  today: boolean
  /** Gone by: neither free nor to hold. */
  past: boolean
  weekend: boolean
  /** Its line's and its day's names, for a screen reader. */
  rowName: string
  dayName: string
  onFree?: () => void
  onItem?: (item: TimelineItem, anchor: Element) => void
  messages: Pick<
    GoGoUIMessages,
    'timelineFreeDay' | 'timelineBlocked' | 'timelineOthers'
  >
}

/** Today, a line down its column, under the bars. */
function todayLine(shown: boolean) {
  if (!shown) return null
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-primary/60"
    />
  )
}

/**
 * One line on one day of ResourceTimeline: hatched when it cannot be
 * held, a button to hold it when free, else the item that takes it.
 */
function TimelineCell({
  cell,
  today,
  past,
  weekend,
  rowName,
  dayName,
  onFree,
  onItem,
  messages,
}: TimelineCellProps) {
  const cellClass = cn(
    'relative h-24 border-s border-b border-line p-0',
    weekend && 'bg-subtle/60',
  )
  if (cell.kind === 'blocked') {
    return (
      // Hatched: neither free nor held, and read as such without colour.
      <td
        className={cn(
          cellClass,
          'bg-[repeating-linear-gradient(135deg,transparent_0_5px,var(--line)_5px_6px)]',
        )}
      >
        {todayLine(today)}
        <span className="sr-only">{messages.timelineBlocked}</span>
      </td>
    )
  }
  if (cell.kind === 'free') {
    return (
      <td className={cellClass}>
        {todayLine(today)}
        {!past && onFree && (
          <button
            type="button"
            className="group/free relative flex size-full items-center justify-center outline-none hover:bg-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
            onClick={onFree}
          >
            {/* A « + » on the day pointed at: two bars in its exact
                middle, not a « + » of the font, which sits off centre. */}
            <span
              aria-hidden="true"
              className="block size-5 shrink-0 rounded-full bg-primary bg-[linear-gradient(var(--primary-foreground),var(--primary-foreground)),linear-gradient(var(--primary-foreground),var(--primary-foreground))] bg-size-[10px_2px,2px_10px] bg-center bg-no-repeat opacity-0 transition-opacity group-hover/free:opacity-100 motion-reduce:transition-none"
            />
            <span className="sr-only">
              {messages.timelineFreeDay(rowName, dayName)}
            </span>
          </button>
        )}
      </td>
    )
  }
  const { item, span, others } = cell
  return (
    <td className={cellClass}>
      {todayLine(today)}
      <button
        type="button"
        // Its whole name on the pointer, when the bar cuts it.
        title={item.title}
        className="relative block size-full outline-none focus-visible:z-20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        onClick={(event) => onItem?.(item, event.currentTarget)}
      >
        {/* The bar once, from its first day, across its days. */}
        {span > 0 && (
          <span
            aria-hidden="true"
            className={cn(
              // As tall as on a line of its own size, centred when the
              // lines grow to fill the screen.
              'pointer-events-none absolute inset-y-1.5 left-0.5 z-10 my-auto flex max-h-[5.25rem] items-center overflow-hidden rounded-md px-2 py-1 text-sm leading-tight font-medium shadow-xs',
              item.option && 'border border-dashed border-current',
              item.barClassName ?? 'bg-primary-subtle text-primary-active',
            )}
            style={{
              // Its days and the lines between them, less some air.
              width: `calc(${span * 100}% + ${span - 1}px - 0.25rem)`,
              ...item.barStyle,
            }}
          >
            <span className="flex min-w-0 flex-col text-start">
              {/* A name wraps to two lines: a one-day item is read whole. */}
              <span className="line-clamp-2 break-words whitespace-normal">
                {item.mark}
                {item.title}
                {others > 0 && ` +${others}`}
              </span>
              {item.details?.map((detail) => (
                <span
                  key={detail}
                  className="truncate font-normal opacity-80 max-sm:hidden"
                >
                  {detail}
                </span>
              ))}
            </span>
          </span>
        )}
        <span className="sr-only">
          {item.description}
          {others > 0 && `, ${messages.timelineOthers(others)}`}
        </span>
      </button>
    </td>
  )
}

export { TimelineCell }
