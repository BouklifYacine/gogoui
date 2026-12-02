import preview from '#.storybook/preview'

import { FactCell, FactsStrip } from './facts-strip.tsx'

const meta = preview.meta({
  title: 'Affichage/FactsStrip',
  component: FactsStrip,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/**
 * An event at a glance: two by two on a phone (the date the whole
 * width), one row at a desk.
 */
export const Event = meta.story({
  render: () => (
    <FactsStrip className="max-w-4xl xl:grid-cols-[1.3fr_1.2fr_0.7fr_1.1fr]">
      <FactCell label="Date" className="max-md:col-span-2">
        <span className="text-base font-medium">Samedi 26 décembre 2026</span>
        <span className="text-fg-muted">Tout le lieu, 14:00 → 12:00</span>
      </FactCell>
      <FactCell label="Client" className="max-md:col-span-2">
        <span className="text-base font-medium">Clara et Gabriel</span>
      </FactCell>
      <FactCell label="Invités">
        <span className="text-base font-medium">150</span>
        <span className="text-fg-muted">Mariage</span>
      </FactCell>
      <FactCell label="Paiements">
        <span className="text-base font-medium">13 995 €</span>
        <span className="text-fg-muted">encaissés sur 13 995 €</span>
      </FactCell>
    </FactsStrip>
  ),
})
