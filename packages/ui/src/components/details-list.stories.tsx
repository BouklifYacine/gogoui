import {
  EnvelopeSimpleIcon,
  PhoneIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'

import preview from '#.storybook/preview'

import { PhoneNumber } from './phone-number.tsx'

import { DetailsList } from './details-list.tsx'

const meta = preview.meta({
  title: 'Affichage/DetailsList',
  component: DetailsList,
  decorators: [(Story) => <div className="w-[32rem]">{Story()}</div>],
})

/**
 * Labels and values side by side; one under the other in a narrow block.
 */
export const Basic = meta.story({
  args: {
    rows: [
      ['Date souhaitée', 'samedi 12 juin 2027'],
      ['Invités', '120'],
      ['Budget', '18 000 €'],
      ['E-mail', 'marie.durand@exemple.fr'],
    ],
  },
})

/**
 * An icon in place of each label (a client's card): the icon sits on the
 * value's first line, the label is read and shown on hover.
 */
export const WithIcons = meta.story({
  args: {
    rows: [
      ['E-mail', 'clara.lefebvre@exemple.fr', <EnvelopeSimpleIcon key="e" />],
      [
        'Téléphone',
        <PhoneNumber key="p" value="+33622424634" />,
        <PhoneIcon key="t" />,
      ],
      ['Personne', 'Clara Lefebvre', <UserIcon key="u" />],
      ['Partenaire', 'Gabriel Garcia', <UsersIcon key="s" />],
    ],
  },
})
