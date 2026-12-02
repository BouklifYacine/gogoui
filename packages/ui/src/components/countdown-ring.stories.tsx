import preview from '#.storybook/preview'

import { CountdownRing } from './countdown-ring.tsx'

const meta = preview.meta({
  title: 'Affichage/CountdownRing',
  component: CountdownRing,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** A trial's days left. */
export const Basic = meta.story({
  args: { 'aria-label': 'Jours d’essai restants', value: 18, max: 30 },
})

/** The last week: orange. */
export const Urgent = meta.story({
  args: {
    'aria-label': 'Jours d’essai restants',
    value: 3,
    max: 30,
    urgent: true,
  },
})
