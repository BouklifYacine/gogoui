import preview from '#.storybook/preview'

import { PhoneNumber } from './phone-number.tsx'

const meta = preview.meta({
  title: 'Affichage/PhoneNumber',
  component: PhoneNumber,
  parameters: { layout: 'padded' },
})

/** A French number as saved, written with its flag and its spaces. */
export const Basic = meta.story({
  args: { value: '+33612345678', link: true },
})

/**
 * Numbers from several countries, and one without its calling code:
 * shown as it is, without a flag.
 */
export const Countries = meta.story({
  render: () => (
    <ul className="flex flex-col gap-3">
      <li>
        <PhoneNumber value="+33612345678" />
      </li>
      <li>
        <PhoneNumber value="+32470123456" />
      </li>
      <li>
        <PhoneNumber value="0041 79 123 45 67" />
      </li>
      <li>
        <PhoneNumber value="+447400123456" />
      </li>
      <li>
        <PhoneNumber value="06 12 34 56 78" link={false} />
      </li>
    </ul>
  ),
})
