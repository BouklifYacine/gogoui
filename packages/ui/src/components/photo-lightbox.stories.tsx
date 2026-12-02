import { useState } from 'react'

import preview from '#.storybook/preview'

import { demoImage } from '../blocks/demo-images.ts'
import { Button } from './button.tsx'
import { PhotoLightbox } from './photo-lightbox.tsx'

const meta = preview.meta({
  title: 'Fenêtres/PhotoLightbox',
  component: PhotoLightbox,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const photos = (
  ['vineyard', 'garden', 'lake', 'dusk', 'meadow', 'dawn'] as const
).map((scene) => demoImage(scene))

/** Opened on the third photo, the others above and under it. */
export const Basic = meta.story({
  render: function Render() {
    const [start, setStart] = useState<number | null>(null)
    return (
      <>
        <Button variant="outline" onClick={() => setStart(2)}>
          Voir la photo 3
        </Button>
        <PhotoLightbox
          photos={photos}
          title="Photos du Domaine des Lys"
          start={start}
          onClose={() => setStart(null)}
        />
      </>
    )
  },
})
