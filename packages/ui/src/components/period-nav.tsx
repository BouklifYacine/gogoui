import type { ReactElement, ReactNode } from 'react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { NavStep } from '../internal/nav-step.tsx'
import { cn } from '../lib/cn.ts'

/** The words PeriodNav writes, to change on one PeriodNav only. */
type PeriodNavLabels = Partial<
  Pick<GoGoUIMessages, 'periodPrevious' | 'periodNext' | 'periodToday'>
>

/** Where a step goes: a button's click, or a router link. */
type PeriodStep = 'previous' | 'next' | 'today'

type PeriodNavProps = {
  /** What is shown, for a screen reader: « Semaine affichée ». */
  'aria-label': string
  /** The period shown, between the arrows: « 30 nov. – 6 déc. 2026 ». */
  title: ReactNode
  /** Called by a button; leave out when `renderLink` gives links. */
  onStep?: (step: PeriodStep) => void
  /**
   * A router link for each step instead of a button:
   * `renderLink={(step) => <Link to="." search={…} />}`.
   */
  renderLink?: (step: PeriodStep) => ReactElement
  /** « Aujourd'hui » after the arrows: only when today is not shown. */
  showToday?: boolean
  className?: string
  /** Its words on this one only (« Semaine précédente »). */
  labels?: PeriodNavLabels
}

/**
 * A period between two arrows, and « Aujourd'hui » when today is out of
 * it: a week of a planning, a month of a calendar, on a phone first.
 *
 * **Use it for** stepping through dates one period at a time. **Not for**
 * picking a date far away (`DateField`) nor pages of a list
 * (`Pagination`).
 *
 * **Where**: over what the period shows, the whole width.
 *
 * **Key props**: `title`, `onStep` or `renderLink`, `showToday`,
 * `labels` (name the period: « Semaine précédente »).
 *
 * **Accessibility**: a `nav` named by its `aria-label`; each arrow says
 * where it goes.
 *
 * @summary A period between two arrows, with « Aujourd'hui ».
 */
function PeriodNav({
  title,
  onStep,
  renderLink,
  showToday = false,
  className,
  labels,
  ...props
}: PeriodNavProps) {
  const messages = useGoGoUIMessages(labels)
  return (
    <nav
      data-slot="period-nav"
      className={cn('flex items-center gap-1', className)}
      {...props}
    >
      <NavStep
        render={renderLink?.('previous')}
        onClick={() => onStep?.('previous')}
        label={messages.periodPrevious}
      >
        <CaretLeftIcon aria-hidden="true" />
      </NavStep>
      <span className="min-w-0 flex-1 truncate text-center text-sm font-medium">
        {title}
      </span>
      <NavStep
        render={renderLink?.('next')}
        onClick={() => onStep?.('next')}
        label={messages.periodNext}
      >
        <CaretRightIcon aria-hidden="true" />
      </NavStep>
      {showToday && (
        <NavStep
          render={renderLink?.('today')}
          onClick={() => onStep?.('today')}
          variant="outline"
          size="sm"
        >
          {messages.periodToday}
        </NavStep>
      )}
    </nav>
  )
}

export { PeriodNav }
export type { PeriodNavProps, PeriodNavLabels, PeriodStep }
