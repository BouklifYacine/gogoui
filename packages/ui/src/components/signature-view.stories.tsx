import preview from '#.storybook/preview'

import { SignatureView } from './signature-view.tsx'

const meta = preview.meta({
  title: 'Affichage/SignatureView',
  component: SignatureView,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

// A signature drawn in dark ink, as a signature pad saves it.
const drawing = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80"><path d="M10 60 C 40 10, 60 10, 70 50 S 110 70, 120 30 S 170 20, 180 55 S 220 40, 230 30" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/></svg>',
)}`

/** Signed with a finger. */
export const Drawn = meta.story({
  args: { name: 'Clara Martin', drawing },
})

/** Signed by typing the name. */
export const Typed = meta.story({
  args: { name: 'Clara Martin', drawing: null },
})
