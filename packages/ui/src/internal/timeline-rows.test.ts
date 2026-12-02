import { describe, expect, it } from 'vitest'

import { dayOccupancy, timelineRow } from './timeline-rows.ts'
import type { TimelineItem, TimelineRow } from './timeline-rows.ts'

const days = ['2026-12-01', '2026-12-02', '2026-12-03']
const rows: TimelineRow[] = [
  { id: 'all', name: 'Tout le lieu', whole: true },
  { id: 'hall', name: 'Salle' },
  { id: 'garden', name: 'Jardin' },
]
const wholeIds = new Set(['all'])
const item = (over: Partial<TimelineItem>): TimelineItem => ({
  id: 'a',
  rowId: 'hall',
  start: '2026-12-01',
  end: '2026-12-02',
  title: 'Mariage',
  description: 'Mariage',
  ...over,
})

describe('timelineRow', () => {
  it('starts a bar on its first day, across its days', () => {
    const cells = timelineRow(rows[1]!, wholeIds, [item({})], days)
    expect(cells.map((cell) => cell.kind)).toEqual(['held', 'held', 'free'])
    expect(cells[0]).toMatchObject({ span: 2, others: 0 })
    expect(cells[1]).toMatchObject({ span: 0 })
  })

  it('hatches the whole place on a day another line is taken', () => {
    const cells = timelineRow(rows[0]!, wholeIds, [item({})], days)
    expect(cells.map((cell) => cell.kind)).toEqual([
      'blocked',
      'blocked',
      'free',
    ])
  })

  it('shows an item on the whole place on every line', () => {
    const whole = item({ rowId: 'all', start: '2026-12-03', end: '2026-12-03' })
    const cells = timelineRow(rows[2]!, wholeIds, [whole], days)
    expect(cells[2]).toMatchObject({ kind: 'held', span: 1 })
  })

  it('counts the other items of the same day', () => {
    const second = item({ id: 'b', start: '2026-12-02', end: '2026-12-02' })
    const cells = timelineRow(rows[1]!, wholeIds, [item({}), second], days)
    expect(cells[1]).toMatchObject({ kind: 'held', others: 1 })
  })
})

describe('dayOccupancy', () => {
  it('leaves the whole place out of the count', () => {
    const items = [item({})]
    const cells = rows.map((row) => timelineRow(row, wholeIds, items, days))
    expect(dayOccupancy(rows, cells, days)).toEqual([
      { taken: 1, total: 2 },
      { taken: 1, total: 2 },
      { taken: 0, total: 2 },
    ])
  })
})
