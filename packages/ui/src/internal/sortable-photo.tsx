import {
  ArrowLeftIcon,
  ArrowLineLeftIcon,
  ArrowRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { RowActionsMenu } from '../components/row-actions-menu.tsx'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'

type SortablePhotoProps = {
  url: string
  index: number
  count: number
  /** What its place means, after « Photo 2 sur 9 »: « en haut de la page ». */
  placeNote?: string
  /** Among the first ones: its number in the brand colour. */
  first: boolean
  canMove: boolean
  removing: boolean
  removingLabel?: string
  onMove: (to: number) => void
  onRemove?: () => void
  messages: Pick<
    GoGoUIMessages,
    | 'photoOf'
    | 'photoDraggable'
    | 'photoMoveFirst'
    | 'photoMoveBefore'
    | 'photoMoveAfter'
    | 'photoRemove'
  >
}

/**
 * One photo of SortablePhotoGrid: the photo itself is what moves (a
 * mouse, a finger, or the keyboard once it has the focus), its number in a
 * corner, its « … » menu in the other. The menu sits beside the photo, not
 * inside it: a button in a button is read badly.
 */
function SortablePhoto({
  url,
  index,
  count,
  placeNote,
  first,
  canMove,
  removing,
  removingLabel,
  onMove,
  onRemove,
  messages,
}: SortablePhotoProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: url,
    disabled: !canMove || removing,
    attributes: { roleDescription: messages.photoDraggable },
  })
  const place = messages.photoOf(index + 1, count)

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn('relative', isDragging && 'z-10')}
    >
      <div
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={placeNote ? `${place}, ${placeNote}` : place}
        className={cn(
          'block cursor-grab touch-manipulation overflow-hidden rounded-xl ring-1 ring-line outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus aria-disabled:cursor-default',
          isDragging &&
            'cursor-grabbing shadow-xl ring-2 ring-primary motion-safe:scale-[1.03]',
        )}
      >
        <img
          src={url}
          alt=""
          loading="lazy"
          draggable={false}
          className={cn(
            'aspect-square w-full object-cover transition-opacity motion-reduce:transition-none',
            removing && 'opacity-40',
          )}
        />
      </div>
      {/* Its place: the first ones in the brand colour, the others quieter. */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-2 left-2 flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums shadow-sm',
          first
            ? 'bg-primary text-primary-foreground'
            : 'bg-surface/90 text-fg',
        )}
      >
        {index + 1}
      </span>
      <div className="absolute top-1.5 right-1.5 rounded-lg bg-surface/90 shadow-sm">
        <RowActionsMenu
          name={place}
          pending={removing ? removingLabel : undefined}
          actions={[
            {
              label: messages.photoMoveFirst,
              icon: ArrowLineLeftIcon,
              disabled: index === 0 || !canMove,
              onSelect: () => onMove(0),
            },
            {
              label: messages.photoMoveBefore,
              icon: ArrowLeftIcon,
              disabled: index === 0 || !canMove,
              onSelect: () => onMove(index - 1),
            },
            {
              label: messages.photoMoveAfter,
              icon: ArrowRightIcon,
              disabled: index === count - 1 || !canMove,
              onSelect: () => onMove(index + 1),
            },
            ...(onRemove
              ? [
                  {
                    label: messages.photoRemove,
                    icon: TrashIcon,
                    destructive: true,
                    onSelect: onRemove,
                  },
                ]
              : []),
          ]}
        />
      </div>
    </li>
  )
}

export { SortablePhoto }
