import {
  CalendarPlusIcon,
  NavigationArrowIcon,
  PhoneIcon,
} from '@phosphor-icons/react'

import preview from '#.storybook/preview'

import { QuickAction, QuickActions } from './quick-actions.tsx'

const meta = preview.meta({
  title: 'Actions/QuickActions',
  component: QuickActions,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** `render` makes an action a router link (here a plain `<a>` stands in). */
export const RouterLink = meta.story({
  render: () => (
    <QuickActions aria-label="Actions pratiques" className="max-w-md">
      <QuickAction icon={<PhoneIcon />} render={<a href="#ecrire" />}>
        Écrire
      </QuickAction>
      <QuickAction icon={<CalendarPlusIcon />} onClick={() => {}}>
        Agenda
      </QuickAction>
    </QuickActions>
  ),
})

/** Under a visit's when and where: call, get there, keep it. */
export const Place = meta.story({
  render: () => (
    <QuickActions aria-label="Actions pratiques" className="max-w-md">
      <QuickAction icon={<PhoneIcon />} href="tel:+33612345678">
        Appeler
        <span className="sr-only"> le lieu</span>
      </QuickAction>
      <QuickAction
        icon={<NavigationArrowIcon />}
        href="https://www.google.com/maps"
        external
      >
        Itinéraire
      </QuickAction>
      <QuickAction icon={<CalendarPlusIcon />} onClick={() => {}}>
        Agenda
      </QuickAction>
    </QuickActions>
  ),
})
