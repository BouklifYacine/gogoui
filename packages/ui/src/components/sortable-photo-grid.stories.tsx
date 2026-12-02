import { useState } from 'react'

import preview from '#.storybook/preview'

import { demoImage } from '../blocks/demo-images.ts'
import { SortablePhotoGrid } from './sortable-photo-grid.tsx'

const meta = preview.meta({
  title: 'Formulaires/Saisie/SortablePhotoGrid',
  component: SortablePhotoGrid,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const photos = (
  ['vineyard', 'garden', 'lake', 'dusk', 'meadow', 'dawn'] as const
).map((scene) => demoImage(scene))

/**
 * A gallery put in order by dragging, or from each photo's menu; the
 * first five, at the top of the page, numbered in the brand colour.
 */
export const Basic = meta.story({
  render: function Render() {
    const [order, setOrder] = useState(photos)
    return (
      <SortablePhotoGrid
        className="max-w-2xl"
        photos={order}
        firstCount={5}
        firstNote="en haut de votre page"
        onMove={(from, to) => {
          const next = [...order]
          const [moved] = next.splice(from, 1)
          if (moved) next.splice(to, 0, moved)
          setOrder(next)
        }}
        onRemove={(index) => setOrder(order.filter((_, at) => at !== index))}
      />
    )
  },
})
