import { XIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { PHOTO_RING } from '../internal/photo-ring.ts'
import { cn } from '../lib/cn.ts'
import { Button } from './button.tsx'
import { Dialog, DialogClose, DialogContent, DialogTitle } from './dialog.tsx'

/** The words PhotoLightbox writes, to change on one only. */
type PhotoLightboxLabels = Partial<Pick<GoGoUIMessages, 'close' | 'photoOf'>>

type PhotoLightboxProps = {
  /** The photos' addresses, in order. */
  photos: string[]
  /** What they show, its title: « Photos du Domaine des Lys ». */
  title: string
  /** The photo it opens on; `null` while closed. */
  start: number | null
  onClose: () => void
  labels?: PhotoLightboxLabels
}

// Brings the photo touched into view when it opens: a callback ref.
function scrollIntoPlace(node: HTMLLIElement | null) {
  node?.scrollIntoView({ block: 'start' })
}

/**
 * Every photo large, one under the other, opened on the one touched;
 * « Fermer » always in sight at its top. The whole screen on a phone.
 *
 * **Use it for** a set of photos opened from a grid or a carousel
 * (`PhotoGallery` does it for you).
 *
 * **Key props**: `photos`, `title`, `start` (null: closed), `onClose`.
 *
 * **Accessibility**: a dialog named by its title; each photo says its
 * place (« 2 sur 5 ») and what it shows.
 *
 * @summary Every photo large, opened on the one touched.
 */
function PhotoLightbox({
  photos,
  title,
  start,
  onClose,
  labels,
}: PhotoLightboxProps) {
  const messages = useGoGoUIMessages(labels)
  return (
    <Dialog
      open={start !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent
        showCloseButton={false}
        // On a phone the photos take the whole screen: in a window with
        // margins they were a third smaller.
        className="max-h-[90svh] gap-0 overflow-y-auto p-0 max-sm:h-dvh max-sm:max-h-dvh max-sm:w-full max-sm:max-w-none max-sm:rounded-none sm:max-w-4xl"
      >
        {/* Stays at the top while the photos scroll under it. */}
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-popover px-4 py-3">
          <DialogClose
            render={
              <Button
                variant="soft"
                size="icon-lg"
                aria-label={messages.close}
              />
            }
          >
            <XIcon aria-hidden="true" className="size-5" />
          </DialogClose>
          <DialogTitle className="text-xl font-medium">{title}</DialogTitle>
        </div>
        <ul className="flex flex-col gap-3 p-4">
          {photos.map((url, index) => (
            <li
              key={`${url}-${index}`}
              ref={index === start ? scrollIntoPlace : undefined}
              className={cn(PHOTO_RING, 'scroll-mt-20 rounded-xl')}
            >
              {/* Its place kept before it loads: the photo touched is
                  scrolled to at once, and stays there. */}
              <img
                src={url}
                alt={messages.photoOf(index + 1, photos.length)}
                className="aspect-[4/3] w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}

export { PhotoLightbox }
export type { PhotoLightboxProps, PhotoLightboxLabels }
