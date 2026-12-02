import type { ComponentProps, ReactNode } from 'react'

import { cn } from '../lib/cn.ts'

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
 * cell may span both columns on a phone (`max-md:col-span-2`).
 *
 * **Compose**: `FactsStrip` > `FactCell` (`label` + its value).
 *
 * **Accessibility**: a description list (`dl`).
 *
 * @summary A record's key facts in one band.
 */
function FactsStrip({ className, ...props }: ComponentProps<'dl'>) {
  return (
    <dl
      data-slot="facts-strip"
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-sm md:auto-cols-fr md:grid-flow-col md:grid-cols-none',
        className,
      )}
      {...props}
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

export { FactsStrip, FactCell }
export type { FactCellProps }
