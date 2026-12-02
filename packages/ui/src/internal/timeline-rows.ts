import type { CSSProperties, ReactNode } from 'react'

/** One line of ResourceTimeline: a room, a space, a person. */
type TimelineRow = {
  id: string
  name: string
  /** Under its name, quieter: its kind (« Salle »). Hidden on a phone. */
  hint?: ReactNode
  /** Its dot's colour, any CSS colour. */
  color?: string
  /**
   * The whole place: an item on it holds every line, and its own line
   * cannot be held on a day another line is taken (hatched).
   */
  whole?: boolean
}

/** One booking drawn as a bar across its days on its line. */
type TimelineItem = {
  id: string
  rowId: string
  /** Its first and last days, `YYYY-MM-DD`, both included. */
  start: string
  end: string
  /** Its name, on two lines at most. */
  title: string
  /** Before the title: a small mark (where it comes from). */
  mark?: ReactNode
  /** Under the title, one line each: its state, its hours. Not on a phone. */
  details?: string[]
  /** Not sure yet: a dashed edge, not its colour alone. */
  option?: boolean
  /** The bar's colours: a class (`bg-…`) and a style (CSS variables). */
  barClassName?: string
  barStyle?: CSSProperties
  /** All of it, for a screen reader: « Mariage, confirmé, Salle, 5-6 juin ». */
  description: string
}

/**
 * One line on one day:
 * - free: nothing holds it;
 * - held: an item holds it. `span` is set on its first day shown (how
 *   many days in a row): its bar starts there, across them; the days
 *   after carry nothing more (`span` 0). `others` counts the other items
 *   on that same day;
 * - blocked: on a `whole` line only, a day another line is taken.
 */
type TimelineCellData =
  | { kind: 'free' }
  | { kind: 'held'; item: TimelineItem; span: number; others: number }
  | { kind: 'blocked' }

/** How many lines are taken on one day, out of how many. */
type DayOccupancy = { taken: number; total: number }

/** What each day of one line holds. */
function timelineRow(
  row: TimelineRow,
  wholeIds: ReadonlySet<string>,
  items: readonly TimelineItem[],
  days: readonly string[],
): TimelineCellData[] {
  const cells: TimelineCellData[] = days.map((day) => {
    const onDay = items.filter((item) => item.start <= day && day <= item.end)
    const own = onDay.filter(
      (item) => item.rowId === row.id || wholeIds.has(item.rowId),
    )
    const [first] = own
    if (first) {
      return { kind: 'held', item: first, span: 0, others: own.length - 1 }
    }
    return row.whole && onDay.length > 0
      ? { kind: 'blocked' }
      : { kind: 'free' }
  })

  // The bar starts on the first day shown of each item, across its days.
  cells.forEach((cell, index) => {
    if (cell.kind !== 'held') return
    const before = cells[index - 1]
    if (before?.kind === 'held' && before.item.id === cell.item.id) return
    let span = 1
    for (let next = index + 1; next < cells.length; next += 1) {
      const after = cells[next]
      if (after?.kind !== 'held' || after.item.id !== cell.item.id) break
      span += 1
    }
    cell.span = span
  })
  return cells
}

/**
 * Day by day, how many lines are taken. A `whole` line is not counted
 * beside the others (an item on it already takes each of them), unless
 * it is the only one.
 */
function dayOccupancy(
  rows: readonly TimelineRow[],
  cells: readonly TimelineCellData[][],
  days: readonly string[],
): DayOccupancy[] {
  const counted = rows.flatMap((row, index) => (row.whole ? [] : [index]))
  const lines = counted.length > 0 ? counted : rows.map((_, index) => index)
  return days.map((_, day) => ({
    taken: lines.filter((line) => cells[line]?.[day]?.kind === 'held').length,
    total: lines.length,
  }))
}

export { timelineRow, dayOccupancy }
export type { TimelineRow, TimelineItem, TimelineCellData, DayOccupancy }
