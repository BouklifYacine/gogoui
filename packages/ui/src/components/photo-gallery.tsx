import { useState } from 'react'
import { SquaresFourIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { PhotoCarousel } from '../internal/photo-carousel.tsx'
import { PHOTO_RING } from '../internal/photo-ring.ts'
import { cn } from '../lib/cn.ts'
import { Button } from './button.tsx'
import { PhotoLightbox } from './photo-lightbox.tsx'

/** The words PhotoGallery writes, to change on one only. */
type PhotoGalleryLabels = Partial<
  Pick<GoGoUIMessages, 'photosShowAll' | 'photoOpen' | 'photoOf' | 'close'>
>

type PhotoGalleryProps = {
  /** The photos' addresses, the first one shown large. */
  photos: string[]
  /** What they show, the lightbox's title: « Photos du Domaine des Lys ». */
  title: string
  className?: string
  labels?: PhotoGalleryLabels
}

// Where each photo sits at a desk, by how many there are: the first
// always the large one on the left, up to four around it.
const LARGE = 'md:col-span-2 md:row-span-2'
const MOSAIC = 'md:grid-cols-4 md:grid-rows-2'
const layouts: Record<number, { grid: string; cells: string[] }> = {
  1: { grid: '', cells: [''] },
  2: { grid: 'md:grid-cols-2', cells: ['', ''] },
  3: { grid: MOSAIC, cells: [LARGE, 'md:col-span-2', 'md:col-span-2'] },
  4: { grid: MOSAIC, cells: [LARGE, 'md:col-span-2', '', ''] },
  5: { grid: MOSAIC, cells: [LARGE, '', '', '', ''] },
}

/**
 * A place's photos. At a desk, one block with rounded outer corners: the
 * first one large, up to four around it. On a phone, a carousel swiped
 * through. Each photo opens the lightbox on itself; « Voir les N photos »,
 * on frosted glass over the block, opens it from the first.
 *
 * **Use it for** the photos at the top of a public page (a venue, a
 * room). **Not for** photos to sort (`SortablePhotoGrid`).
 *
 * **Key props**: `photos`, `title`, `labels`.
 *
 * **Accessibility**: each photo is a button saying its place
 * (« Agrandir la photo 2 sur 5 »); the lightbox is a dialog.
 *
 * @summary A place's photos: a mosaic, a carousel on a phone, a lightbox.
 */
function PhotoGallery({ photos, title, className, labels }: PhotoGalleryProps) {
  const messages = useGoGoUIMessages(labels)
  // The photo the lightbox opens on; null while it is closed.
  const [start, setStart] = useState<number | null>(null)
  if (photos.length === 0) {
    return null
  }
  const count = Math.min(photos.length, 5)
  const layout = layouts[count] ?? { grid: '', cells: [] }
  const shown = photos.slice(0, count)

  return (
    <div data-slot="photo-gallery" className={cn('relative', className)}>
      {/* A phone swipes; the block takes over from a desk's width. */}
      <div className="md:hidden">
        <PhotoCarousel
          photos={photos}
          title={title}
          openLabel={messages.photoOpen}
          onOpen={setStart}
        />
      </div>
      <ul
        aria-label={title}
        className={cn(
          // Never past 60 % of the screen's height: the price and the date
          // stay in sight on a laptop.
          'hidden gap-2 overflow-hidden rounded-2xl shadow-md md:grid md:h-[min(30rem,60svh)] lg:h-[min(38rem,60svh)]',
          layout.grid,
        )}
      >
        {shown.map((url, index) => (
          <li
            key={`${url}-${index}`}
            className={cn(PHOTO_RING, layout.cells[index])}
          >
            <button
              type="button"
              aria-label={messages.photoOpen(index + 1, photos.length)}
              onClick={() => setStart(index)}
              className="group/photo relative block size-full cursor-pointer overflow-hidden outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
            >
              <img
                src={url}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                // Under the pointer the photo comes a little closer: it
                // says it opens.
                className="size-full object-cover transition-transform duration-300 ease-standard group-hover/photo:scale-[1.03] motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>
      {photos.length > 1 && (
        // Light on the photo in both themes: a dark chip would melt into
        // a dark photo.
        <Button
          variant="outline"
          className="absolute right-4 bottom-4 bg-white/85 text-neutral-900 shadow-md backdrop-blur-md hover:bg-white hover:text-neutral-900 [&_svg]:text-neutral-900"
          onClick={() => setStart(0)}
        >
          <SquaresFourIcon aria-hidden="true" />
          {messages.photosShowAll(photos.length)}
        </Button>
      )}
      <PhotoLightbox
        photos={photos}
        title={title}
        start={start}
        onClose={() => setStart(null)}
        labels={labels}
      />
    </div>
  )
}

export { PhotoGallery }
export type { PhotoGalleryProps, PhotoGalleryLabels }
