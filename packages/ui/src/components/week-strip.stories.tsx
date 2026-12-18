import { useState } from 'react'

import preview from '#.storybook/preview'

import { WeekStrip } from './week-strip.tsx'

const meta = preview.meta({
  title: 'Navigation/WeekStrip',
  component: WeekStrip,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const days = [
  { date: '2026-11-30', count: 0 },
  { date: '2026-12-01', count: 1 },
  { date: '2026-12-02', count: 2 },
  { date: '2026-12-03', count: 0 },
  { date: '2026-12-04', count: 0 },
  { date: '2026-12-05', count: 3 },
  { date: '2026-12-06', count: 1 },
]

/** A dot under the days with dates; today in the brand colour. */
export const Basic = meta.story({
  render: function Render() {
    const [day, setDay] = useState('2026-12-05')
    return (
      <WeekStrip
        className="max-w-sm"
        days={days}
        value={day}
        today="2026-12-02"
        onValueChange={setDay}
        onWeekStep={() => {}}
        labels={{
          periodPrevious: 'Semaine précédente',
          periodNext: 'Semaine suivante',
        }}
      />
    )
  },
})

/**
 * `dayLabel`: the words a screen reader reads for each day, here its
 * number of items instead of « avec des dates ».
 */
export const WithDayLabel = meta.story({
  render: function Render() {
    const [day, setDay] = useState('2026-12-05')
    return (
      <WeekStrip
        className="max-w-sm"
        days={days}
        value={day}
        today="2026-12-02"
        onValueChange={setDay}
        onWeekStep={() => {}}
        dayLabel={({ name, count }) =>
          count > 0 ? `${name}, ${count} éléments` : name
        }
      />
    )
  },
})
