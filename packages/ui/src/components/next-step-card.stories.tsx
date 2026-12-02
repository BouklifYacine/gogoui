import preview from '#.storybook/preview'

import { Button } from './button.tsx'
import { NextStepCard } from './next-step-card.tsx'

const meta = preview.meta({
  title: 'Affichage/NextStepCard',
  component: NextStepCard,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** A new request: answer it, its date is free. The filled button last. */
export const ToDo = meta.story({
  args: {
    id: 'next-step-todo',
    state: 'todo',
    title: 'Répondre à Sarah',
    children: 'Sans réponse depuis 2 jours. Samedi 5 juin 2027 est libre.',
    actions: (
      <>
        <Button variant="outline">Poser une option</Button>
        <Button>Réponse express</Button>
      </>
    ),
  },
})

/** Late money: the card turns red. */
export const Late = meta.story({
  args: {
    id: 'next-step-late',
    state: 'late',
    title: 'Relancer le deuxième versement',
    children: 'Attendu depuis le 25 novembre.',
    actions: <Button>Noter un paiement</Button>,
  },
})

/**
 * Quiet: a dashed frame for a page whose buttons are at its top (a
 * request at a desk).
 */
export const Quiet = meta.story({
  args: {
    id: 'next-step-quiet',
    state: 'todo',
    variant: 'quiet',
    title: 'Répondre à Camille et Thomas',
    children:
      'La date souhaitée est disponible. Préparez une réponse ou posez une option.',
  },
})
