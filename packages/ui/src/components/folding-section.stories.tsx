import preview from '#.storybook/preview'

import { FoldingSection } from './folding-section.tsx'

const meta = preview.meta({
  title: 'Mise en page/FoldingSection',
  component: FoldingSection,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/**
 * Open at a desk; on a phone one line with its few words, opened by a
 * tap (try the phone viewport).
 */
export const Basic = meta.story({
  args: {
    id: 'folding-money',
    title: 'Paiements reçus',
    aside: '3 800 € reçus',
    children: (
      <p className="rounded-2xl bg-card p-4 shadow-sm">
        Acompte de 3 800 € reçu le 16 août par virement.
      </p>
    ),
  },
  decorators: [(Story) => <div className="max-w-2xl">{Story()}</div>],
})
