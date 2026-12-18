import type { ComponentProps, ReactNode } from 'react'

import { cn } from '../lib/cn.ts'

type FactsStripProps = ComponentProps<'dl'> & {
  /**
   * The element of the band, `dl` by default. `div` or `section` when the
   * cells are links or hold a description list of their own (a `dl` may
   * hold only `dt`/`dd`); name a `section` with `aria-label`. Cells then
   * are plain blocks: build them with your own markup instead of `FactCell`.
   */
  as?: 'dl' | 'div' | 'section'
}

/**
 * A record's few key facts in one band under its title, cells side by
 * side with a hairline between them: two by two on a phone, a row at a
 * desk.
 *
 * **Use it for** what a record is at a glance: an event's dates, its
 * client, its guests, its payments; a day's figures. **Not for** a long
 * list of details (`DetailsList`).
 *
 * **Where**: under a record's title, the whole width.
 *
 * **Key props**: `className` sets the columns at a desk
 * (`md:grid-cols-4`, or widths: `xl:grid-cols-[1.3fr_1fr_0.7fr_1fr]`). A
 * cell may span both columns on a phone (`max-md:col-span-2`). `as` turns
 * the band into a `div` or `section` for cells that are links or hold their
 * own description list. For a `FactRow` under the cells, give the columns
 * and `md:grid-flow-row` (`md:grid-flow-row md:grid-cols-4`).
 *
 * **Compose**: `FactsStrip` > `FactCell` (`label` + its value), and a
 * `FactRow` for a last line across the whole band.
 *
 * **Accessibility**: a description list (`dl`) by default.
 *
 * @summary A record's key facts in one band.
 */
function FactsStrip({ className, as = 'dl', ...props }: FactsStripProps) {
  // One tag type for all three: they take the same props.
  const Tag = as as 'div'
  return (
    <Tag
      data-slot="facts-strip"
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-sm md:auto-cols-fr md:grid-flow-col md:grid-cols-none',
        className,
      )}
      {...(props as ComponentProps<'div'>)}
    />
  )
}

type FactCellProps = {
  /** A quiet word over the value: « Invités ». */
  label: string
  children: ReactNode
  className?: string
}

/**
 * One cell of a `FactsStrip`: a quiet label over what it says.
 *
 * @summary One cell of a FactsStrip.
 */
function FactCell({ label, children, className }: FactCellProps) {
  return (
    <div
      data-slot="fact-cell"
      className={cn(
        'flex min-w-0 flex-col gap-1 bg-card px-4 py-4 sm:px-6',
        className,
      )}
    >
      <dt className="text-xs font-medium text-fg-subtle">{label}</dt>
      <dd className="flex min-w-0 flex-col gap-1">{children}</dd>
    </div>
  )
}

/**
 * A cell of a `FactsStrip` across the whole band, at every width: notes, an
 * address, anything too long for a cell. It spans every column the strip
 * declares, so the strip needs its columns in `className`
 * (`md:grid-flow-row md:grid-cols-4`).
 *
 * @summary A full-width row of a FactsStrip.
 */
function FactRow({ className, ...props }: FactCellProps) {
  return <FactCell className={cn('col-span-full', className)} {...props} />
}

export { FactsStrip, FactCell, FactRow }
export type { FactCellProps, FactsStripProps }
