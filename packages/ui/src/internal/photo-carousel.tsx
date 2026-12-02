import { useState } from 'react'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/carousel.tsx'
import type { CarouselApi } from '../components/carousel.tsx'
import { cn } from '../lib/cn.ts'
import { PHOTO_RING } from './photo-ring.ts'

/**
 * PhotoGallery on a phone: one photo at a time, swiped with a finger, the
 * arrows inside it, « 2 / 5 » in a corner. Each photo opens the lightbox
 * on itself.
 */
function PhotoCarousel({
  photos,
  title,
  openLabel,
  onOpen,
}: {
  photos: string[]
  title: string
  openLabel: (index: number, total: number) => string
  onOpen: (index: number) => void
}) {
  const [current, setCurrent] = useState(0)
  // Called once the carousel is ready: its own « select » event moves the
  // count, no effect.
  function follow(api: CarouselApi) {
    api?.on('select', () => setCurrent(api.selectedScrollSnap()))
  }

  return (
    <Carousel label={title} opts={{ align: 'start' }} setApi={follow}>
      <CarouselContent>
        {photos.map((url, index) => (
          <CarouselItem key={`${url}-${index}`}>
            <div className={cn(PHOTO_RING, 'h-100 rounded-b-2xl sm:h-112')}>
              <button
                type="button"
                aria-label={openLabel(index + 1, photos.length)}
                onClick={() => onOpen(index)}
                className="relative block size-full cursor-pointer outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
              >
                <img
                  src={url}
                  alt=""
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="size-full object-cover"
                />
              </button>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {photos.length > 1 && (
        <>
          <CarouselPrevious className="left-3" />
          <CarouselNext className="right-3" />
          {/* Read by eye only: each photo's button says its place. */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 rounded-full bg-black/70 px-2.5 py-1 text-sm font-medium text-white tabular-nums backdrop-blur-md"
          >
            {current + 1} / {photos.length}
          </span>
        </>
      )}
    </Carousel>
  )
}

export { PhotoCarousel }
