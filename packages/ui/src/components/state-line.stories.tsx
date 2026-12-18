import { DotsThreeIcon } from '@phosphor-icons/react'

import preview from '#.storybook/preview'

import { Button } from './button.tsx'
import { lineStateText } from './state-icon.tsx'
import { StateLine, StateLines } from './state-line.tsx'

const meta = preview.meta({
  title: 'Affichage/StateLine',
  component: StateLine,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/**
 * An event's schedule: paid, late (tinted), to come. The amounts stand in
 * one column; the buttons go under the text on a phone.
 */
export const Schedule = meta.story({
  render: () => (
    <StateLines className="max-w-3xl">
      <StateLine
        state="done"
        title="Acompte"
        amount="4 200 €"
        actions={<Button variant="outline">Voir le reçu</Button>}
      >
        <span className={lineStateText.done}>Réglé le 16 août</span>
      </StateLine>
      <StateLine
        state="late"
        tinted
        title="Deuxième versement"
        amount="3 200 €"
        actions={<Button variant="outline">Noter un paiement</Button>}
      >
        <span className={lineStateText.late}>
          Attendu depuis le 25 novembre
        </span>
      </StateLine>
      <StateLine state="upcoming" title="Solde" amount="9 800 €">
        <span className={lineStateText.upcoming}>Le 26 novembre 2027</span>
      </StateLine>
    </StateLines>
  ),
})

/**
 * What waits on a home screen: below a wide screen, one « … » at the end
 * of the title's line instead of three buttons under every line.
 */
export const PhoneMenu = meta.story({
  render: () => (
    <StateLines className="max-w-3xl">
      <StateLine
        state="todo"
        title="Séminaire Lumen Conseil"
        actionsWidth="auto"
        actionsAlign="center"
        phoneActions={
          <Button variant="ghost" size="icon" aria-label="Actions">
            <DotsThreeIcon />
          </Button>
        }
        actions={
          <>
            <Button variant="outline">Lever</Button>
            <Button variant="outline">Prolonger</Button>
            <Button variant="outline">Confirmer</Button>
          </>
        }
      >
        <span className={lineStateText.todo}>Tient jusqu’au mer. 2 déc.</span>
      </StateLine>
    </StateLines>
  ),
})

/**
 * Inside a list item that already holds it (each line folded in its own
 * item, as a home screen's groups do): `element="div"`, so no list item
 * sits inside another.
 */
export const InsideItem = meta.story({
  render: () => (
    <StateLines className="max-w-3xl">
      <li>
        <StateLine
          element="div"
          state="late"
          tinted
          title="Solde · Mariage Julie & Thomas"
          amount="8 988 €"
          actions={<Button variant="outline">Relancer</Button>}
        >
          <span className={lineStateText.late}>En retard depuis le 7 déc.</span>
        </StateLine>
      </li>
    </StateLines>
  ),
})
