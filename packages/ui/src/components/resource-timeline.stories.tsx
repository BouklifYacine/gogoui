import preview from '#.storybook/preview'

import { ResourceTimeline } from './resource-timeline.tsx'

const meta = preview.meta({
  title: 'Listes et tableaux/ResourceTimeline',
  component: ResourceTimeline,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const days = [
  { date: '2026-12-07' },
  { date: '2026-12-08' },
  { date: '2026-12-09' },
  { date: '2026-12-10' },
  { date: '2026-12-11' },
  { date: '2026-12-12', tinted: true },
  { date: '2026-12-13', tinted: true },
]

/**
 * A venue's week: the whole place hatched while a room is taken, an
 * option with a dashed edge, today's line, a free day to hold.
 */
export const Week = meta.story({
  args: {
    caption: 'Les dates du 7 au 13 décembre 2026, une ligne par espace',
    today: '2026-12-09',
    days,
    rows: [
      { id: 'all', name: 'Tout le lieu', whole: true, color: '#6366f1' },
      { id: 'hall', name: 'Salle des Chais', hint: 'Salle', color: '#0ea5e9' },
      { id: 'garden', name: 'Jardin', hint: 'Extérieur', color: '#22c55e' },
      { id: 'rooms', name: 'Chambres', hint: 'Hébergement', color: '#f59e0b' },
    ],
    items: [
      {
        id: 'seminar',
        rowId: 'hall',
        start: '2026-12-08',
        end: '2026-12-09',
        title: 'Séminaire Lumen Conseil',
        details: ['Confirmé', '9:00 → 18:00'],
        description:
          'Séminaire Lumen Conseil, confirmé, Salle des Chais, 8-9 déc.',
      },
      {
        id: 'wedding',
        rowId: 'all',
        start: '2026-12-12',
        end: '2026-12-13',
        title: 'Mariage Clara et Gabriel',
        details: ['Option'],
        option: true,
        description:
          'Mariage Clara et Gabriel, option, Tout le lieu, 12-13 déc.',
      },
    ],
    onFreeClick: () => {},
    onItemClick: () => {},
  },
})
