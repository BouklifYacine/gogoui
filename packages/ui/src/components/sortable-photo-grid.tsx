import type { ReactNode } from 'react'
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { Announcements, DragEndEvent } from '@dnd-kit/core'
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { SortablePhoto } from '../internal/sortable-photo.tsx'
import { cn } from '../lib/cn.ts'

/** The words SortablePhotoGrid writes, to change on one only. */
type SortablePhotoGridLabels = Partial<
  Pick<
    GoGoUIMessages,
    | 'photoOf'
    | 'photoDraggable'
    | 'photoMoveFirst'
    | 'photoMoveBefore'
    | 'photoMoveAfter'
    | 'photoRemove'
    | 'photoPicked'
    | 'photoMoved'
    | 'photoDropped'
    | 'photoCancelled'
    | 'photoMoveHint'
  >
>

type SortablePhotoGridProps = {
  /** The photos' addresses, in their order; each one only once. */
  photos: string[]
  /** A photo moved from one place to another (0 for the first). */
  onMove: (from: number, to: number) => void
  /** « Retirer » in each photo's menu: ask before deleting a file. */
  onRemove?: (index: number) => void
  /** The photo being removed: faded, its menu spinning. */
  removing?: string | null
  /** What its menu says while it is removed: « Retrait… ». */
  removingLabel?: string
  /** False while the order is being saved: nothing moves. */
  canMove?: boolean
  /** How many come first (shown at the top of a page): set apart. */
  firstCount?: number
  /** What being among the first means, read after their place. */
  firstNote?: string
  /** After the photos, in the grid: a tile to add more. */
  children?: ReactNode
  className?: string
  labels?: SortablePhotoGridLabels
}

/**
 * Photos in a grid, put in order by dragging them (a mouse, a finger held
 * a moment, or the keyboard) or from each one's « … » menu. Each shows its
 * number; the first ones, which a page shows first, are set apart.
 *
 * **Use it for** a gallery's order in settings. **Not for** showing photos
 * (`PhotoGallery`). Needs the optional `@dnd-kit/core`, `@dnd-kit/sortable`
 * and `@dnd-kit/utilities`.
 *
 * **Key props**: `photos`, `onMove`, `onRemove`, `removing`, `canMove`,
 * `firstCount` + `firstNote`, children (an add tile, in an `li`).
 *
 * **Accessibility**: each photo says its place; Space lifts it, the
 * arrows move it, Space sets it down, Escape cancels, each step said
 * aloud. The menu does the same with one tap.
 *
 * @summary Photos put in order by dragging them.
 */
function SortablePhotoGrid({
  photos,
  onMove,
  onRemove,
  removing = null,
  removingLabel,
  canMove = true,
  firstCount = 0,
  firstNote,
  children,
  className,
  labels,
}: SortablePhotoGridProps) {
  const messages = useGoGoUIMessages(labels)
  const sensors = useSensors(
    // A mouse moves 6 px before the photo lifts: a click stays a click.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // A finger holds the photo a moment: a swipe still scrolls the page.
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 8 },
    }),
    // Space lifts the photo, the arrows move it, Space sets it down.
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  // A photo's place as it is read: 1 for the first.
  const place = (id: string | number) => photos.indexOf(String(id)) + 1
  const announcements: Announcements = {
    onDragStart: ({ active }) => messages.photoPicked(place(active.id)),
    onDragOver: ({ over }) =>
      over ? messages.photoMoved(place(over.id)) : undefined,
    onDragEnd: ({ active, over }) =>
      messages.photoDropped(place(over ? over.id : active.id)),
    onDragCancel: () => messages.photoCancelled,
  }

  function dropped({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) {
      onMove(place(active.id) - 1, place(over.id) - 1)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={dropped}
      accessibility={{
        announcements,
        screenReaderInstructions: { draggable: messages.photoMoveHint },
      }}
    >
      <SortableContext items={photos} strategy={rectSortingStrategy}>
        <ul
          data-slot="sortable-photo-grid"
          className={cn(
            'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4',
            className,
          )}
        >
          {photos.map((url, index) => (
            <SortablePhoto
              key={url}
              url={url}
              index={index}
              count={photos.length}
              first={index < firstCount}
              placeNote={index < firstCount ? firstNote : undefined}
              canMove={canMove}
              removing={removing === url}
              removingLabel={removingLabel}
              onMove={(to) => onMove(index, to)}
              onRemove={onRemove ? () => onRemove(index) : undefined}
              messages={messages}
            />
          ))}
          {children}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

export { SortablePhotoGrid }
export type { SortablePhotoGridProps, SortablePhotoGridLabels }
