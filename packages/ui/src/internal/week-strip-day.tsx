import type { ReactElement } from 'react'
import { useRender } from '@base-ui/react/use-render'

import { cn } from '../lib/cn.ts'

type WeekStripDayProps = {
  /** The day, `YYYY-MM-DD`. */
  date: string
  picked: boolean
  isToday: boolean
  /** Something on that day: a dot under its number. */
  busy: boolean
  /** Its letter, its number and its full name, in the page's language. */
  letter: string
  number: number
  name: string
  render?: ReactElement
  onPick?: (date: string) => void
}

/** One day of WeekStrip: its letter, its number, a dot. */
function WeekStripDay({
  date,
  picked,
  isToday,
  busy,
  letter,
  number,
  name,
  render,
  onPick,
}: WeekStripDayProps) {
  let dot = 'bg-primary'
  if (!busy) dot = 'invisible'
  else if (picked) dot = 'bg-primary-foreground'
  const className = cn(
    'flex min-h-14 w-full flex-col items-center justify-center gap-0.5 rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-focus',
    picked ? 'bg-primary text-primary-foreground' : 'hover:bg-hover',
    !picked && isToday && 'text-primary-active',
  )
  const children = (
    <>
      <span
        aria-hidden="true"
        className={cn('text-xs uppercase', !picked && 'text-fg-muted')}
      >
        {letter}
      </span>
      <span aria-hidden="true" className="text-base font-medium tabular-nums">
        {number}
      </span>
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', dot)} />
      <span className="sr-only">{name}</span>
    </>
  )
  return useRender({
    defaultTagName: 'button',
    render,
    props: render
      ? {
          'aria-current': picked ? 'date' : undefined,
          className,
          children,
        }
      : {
          type: 'button',
          'aria-pressed': picked,
          onClick: () => onPick?.(date),
          className,
          children,
        },
  })
}

export { WeekStripDay }
