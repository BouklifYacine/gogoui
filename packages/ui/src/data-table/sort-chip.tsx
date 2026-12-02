import { useId, useState } from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowsDownUpIcon,
} from '@phosphor-icons/react'

import { Button } from '../components/button.tsx'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../components/drawer.tsx'
import { RadioGroup, RadioGroupItem } from '../components/radio-group.tsx'
import { ToggleGroup, ToggleGroupItem } from '../components/toggle-group.tsx'
import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import { cn } from '../lib/cn.ts'
import { columnLabel } from './hideable-columns.ts'
import { sortKindOf } from './sort-ways.ts'
import type { DataTableInstance } from './table-hook.ts'

type Way = 'asc' | 'desc'

/**
 * A list's order on a phone, where headers do not fit: a chip saying the
 * order in use, opening a drawer that asks two things apart. The way
 * first, applied at once (the drawer stays open), in the column's words:
 * « Plus ancien / Plus récent » for a date, « Plus petit / Plus grand »
 * for a number, « Croissant / Décroissant » for anything else. Then the
 * column: a tap sorts the list by it, in that way, and closes the drawer.
 * Listing every column twice (« croissant », « décroissant ») made twelve
 * lines for six columns.
 */
export function SortChip<TData extends { id: string }>({
  table,
  className,
}: {
  table: DataTableInstance<TData>
  /** On the chip: `md:hidden` keeps it to a phone. */
  className?: string
}) {
  const messages = useGoGoUIMessages()
  const [open, setOpen] = useState(false)
  // The way chosen before any column: the list is not sorted yet.
  const [wayBeforeColumn, setWayBeforeColumn] = useState<Way>('asc')
  const titleId = useId()
  const columnsId = useId()
  const sortable = table
    .getAllLeafColumns()
    .filter((column) => column.getCanSort())
  if (sortable.length === 0) {
    return null
  }
  const [sorting] = table.state.sorting
  const current = sortable.find((column) => column.id === sorting?.id)
  let way: Way = wayBeforeColumn
  if (sorting) {
    way = sorting.desc ? 'desc' : 'asc'
  }
  const kind = sortKindOf(
    current
      ? table.getRowModel().rows.map((row) => row.getValue(current.id))
      : [],
  )
  const ways = {
    date: { asc: messages.sortOldest, desc: messages.sortNewest },
    number: { asc: messages.sortSmallest, desc: messages.sortLargest },
    other: { asc: messages.sortAscending, desc: messages.sortDescending },
  }[kind]

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className={cn('shrink-0 rounded-full', className)}
            aria-label={
              current && sorting
                ? messages.sortedBy(
                    columnLabel(current),
                    ways[way].toLowerCase(),
                  )
                : undefined
            }
          />
        }
      >
        {current && sorting ? (
          <>
            {columnLabel(current)}
            {sorting.desc ? (
              <ArrowDownIcon aria-hidden="true" />
            ) : (
              <ArrowUpIcon aria-hidden="true" />
            )}
          </>
        ) : (
          <>
            <ArrowsDownUpIcon aria-hidden="true" />
            {messages.sort}
          </>
        )}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="pb-2 text-left">
          <DrawerTitle id={titleId} className="text-xl font-medium">
            {messages.sort}
          </DrawerTitle>
        </DrawerHeader>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <ToggleGroup
            aria-label={messages.sortWay}
            value={[way]}
            // One way is always on: pressing the current one keeps it.
            onValueChange={(next) => {
              const chosen = next[0] as Way | undefined
              if (!chosen) {
                return
              }
              if (sorting) {
                table.setSorting([{ id: sorting.id, desc: chosen === 'desc' }])
              } else {
                setWayBeforeColumn(chosen)
              }
            }}
            className="grid w-full grid-cols-2"
          >
            <ToggleGroupItem value="asc">
              <ArrowUpIcon aria-hidden="true" />
              {ways.asc}
            </ToggleGroupItem>
            <ToggleGroupItem value="desc">
              <ArrowDownIcon aria-hidden="true" />
              {ways.desc}
            </ToggleGroupItem>
          </ToggleGroup>
          <div className="flex flex-col">
            <p id={columnsId} className="text-sm text-fg-muted">
              {messages.sortColumn}
            </p>
            <RadioGroup
              aria-labelledby={columnsId}
              value={sorting?.id ?? ''}
              onValueChange={(next) => {
                table.setSorting([{ id: String(next), desc: way === 'desc' }])
                setOpen(false)
              }}
              className="gap-0"
            >
              {sortable.map((column, index) => (
                // The whole line is the radio's label: a big target.
                <label
                  key={column.id}
                  className={cn(
                    'flex min-h-12 items-center justify-between gap-3',
                    index > 0 && 'border-t border-line',
                  )}
                >
                  {columnLabel(column)}
                  <RadioGroupItem value={column.id} />
                </label>
              ))}
            </RadioGroup>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
