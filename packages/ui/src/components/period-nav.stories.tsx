import { useState } from 'react'

import preview from '#.storybook/preview'

import { PeriodNav } from './period-nav.tsx'

const meta = preview.meta({
  title: 'Navigation/PeriodNav',
  component: PeriodNav,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const weeks = [
  '23 – 29 nov. 2026',
  '30 nov. – 6 déc. 2026',
  '7 – 13 déc. 2026',
  '14 – 20 déc. 2026',
]

/**
 * `variant="grouped"`: outline arrows joined with « Aujourd'hui » between
 * them, always there, and no title (the page writes the period elsewhere).
 */
export const Grouped = meta.story({
  args: {
    'aria-label': 'Changer de période',
    variant: 'grouped',
    labels: {
      periodPrevious: 'Semaine précédente',
      periodNext: 'Semaine suivante',
    },
  },
})

/** A week between two arrows; « Aujourd'hui » once away from this week. */
export const Week = meta.story({
  render: function Render() {
    const [week, setWeek] = useState(1)
    return (
      <PeriodNav
        aria-label="Semaine affichée"
        className="max-w-sm"
        title={weeks[week]}
        showToday={week !== 1}
        labels={{
          periodPrevious: 'Semaine précédente',
          periodNext: 'Semaine suivante',
        }}
        onStep={(step) => {
          if (step === 'today') setWeek(1)
          else if (step === 'previous') setWeek(Math.max(0, week - 1))
          else setWeek(Math.min(weeks.length - 1, week + 1))
        }}
      />
    )
  },
})
