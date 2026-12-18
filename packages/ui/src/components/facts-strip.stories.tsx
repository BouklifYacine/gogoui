import preview from '#.storybook/preview'

import { FactCell, FactRow, FactsStrip } from './facts-strip.tsx'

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

/**
 * `FactRow`: a line across the whole band, under the cells, at every width.
 * The strip declares its columns (`md:grid-flow-row md:grid-cols-4`).
 */
export const WithWideRow = meta.story({
  render: () => (
    <FactsStrip className="max-w-4xl md:grid-flow-row md:grid-cols-4">
      <FactCell label="Date" className="max-md:col-span-2">
        <span className="text-base font-medium">Samedi 26 décembre 2026</span>
      </FactCell>
      <FactCell label="Client" className="max-md:col-span-2">
        <span className="text-base font-medium">Clara et Gabriel</span>
      </FactCell>
      <FactCell label="Invités">
        <span className="text-base font-medium">150</span>
      </FactCell>
      <FactCell label="Paiements">
        <span className="text-base font-medium">13 995 €</span>
      </FactCell>
      <FactRow label="Notes">
        <p className="text-fg">
          Arrivée du traiteur à 10:00, accès par le portail nord.
        </p>
      </FactRow>
    </FactsStrip>
  ),
})

/**
 * `as="section"`: cells that are links, outside a description list.
 */
export const AsSection = meta.story({
  render: () => (
    <FactsStrip
      as="section"
      aria-label="L’essentiel du jour"
      className="max-w-4xl"
    >
      <a href="#late" className="flex flex-col gap-1 bg-card px-6 py-4">
        <span className="text-xs font-medium text-fg-subtle">En retard</span>
        <span className="text-base font-medium">1 200 €</span>
      </a>
      <a href="#next" className="flex flex-col gap-1 bg-card px-6 py-4">
        <span className="text-xs font-medium text-fg-subtle">
          Prochaine date
        </span>
        <span className="text-base font-medium">Samedi</span>
      </a>
    </FactsStrip>
  ),
})
