import preview from '#.storybook/preview'

import { CookieBanner } from './cookie-banner.tsx'

const meta = preview.meta({
  title: 'Retours/CookieBanner',
  component: CookieBanner,
  tags: ['beta'],
  parameters: { layout: 'fullscreen' },
})

/** An audience measure: refusing weighs as much as accepting. */
export const Basic = meta.story({
  args: {
    title: 'Mesure d’audience',
    children: (
      <>
        Avec votre accord, ce site mesure sa fréquentation avec des cookies
        gardés 13 mois. Vous pouvez refuser : le site marche de la même façon.{' '}
        <a href="#cookies" className="underline underline-offset-4">
          En savoir plus
        </a>
      </>
    ),
    onAccept: () => {},
    onRefuse: () => {},
  },
  decorators: [(Story) => <div className="min-h-64">{Story()}</div>],
})
