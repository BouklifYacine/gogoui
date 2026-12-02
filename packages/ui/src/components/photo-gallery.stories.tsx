import preview from '#.storybook/preview'

import { demoImage } from '../blocks/demo-images.ts'
import { PhotoGallery } from './photo-gallery.tsx'

const meta = preview.meta({
  title: 'Affichage/PhotoGallery',
  component: PhotoGallery,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const photos = (
  ['vineyard', 'garden', 'lake', 'dusk', 'meadow', 'dawn'] as const
).map((scene) => demoImage(scene))

/** Six photos: the first large, four around it, the sixth in the lightbox. */
export const Six = meta.story({
  args: { photos, title: 'Photos du Domaine des Lys' },
})

/** Three photos: the large one, two in the right half. */
export const Three = meta.story({
  args: { photos: photos.slice(0, 3), title: 'Photos du Domaine des Lys' },
})
