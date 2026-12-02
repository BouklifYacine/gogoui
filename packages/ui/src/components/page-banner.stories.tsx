import preview from '#.storybook/preview'

import { Button } from './button.tsx'
import { PageBanner } from './page-banner.tsx'

const meta = preview.meta({
  title: 'Retours/PageBanner',
  component: PageBanner,
  tags: ['beta'],
  parameters: { layout: 'fullscreen' },
})

/** A trial's last days, and the way to keep going. */
export const Trial = meta.story({
  args: {
    color: 'info',
    children:
      'Votre essai se termine dans 3 jours : ensuite, vos nouvelles demandes seront verrouillées.',
    action: (
      <Button variant="link" size="sm" className="h-auto px-0">
        Choisir ma formule
      </Button>
    ),
  },
})

/** A failed payment: to deal with soon. */
export const Warning = meta.story({
  args: {
    color: 'warning',
    children: 'Le dernier paiement de votre abonnement n’a pas abouti.',
  },
})
