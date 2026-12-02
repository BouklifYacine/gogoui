import preview from '#.storybook/preview'

import { JumpNav } from './jump-nav.tsx'

const meta = preview.meta({
  title: 'Navigation/JumpNav',
  component: JumpNav,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** A long page's parts, wrapped on two lines on a phone. */
export const Basic = meta.story({
  args: {
    className: 'max-w-sm',
    labels: { jumpTo: 'Parties de la page' },
    links: [
      { label: 'Argent reçu', href: '#money' },
      { label: 'Sources', href: '#sources' },
      { label: 'Parcours', href: '#funnel' },
      { label: 'Demandes perdues', href: '#lost' },
      { label: 'Argent à venir', href: '#upcoming' },
    ],
  },
})
