import type { ReactElement, ReactNode } from 'react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { NavStep } from '../internal/nav-step.tsx'
import { cn } from '../lib/cn.ts'
import { ButtonGroup } from './button-group.tsx'

/** The words PeriodNav writes, to change on one PeriodNav only. */
type PeriodNavLabels = Partial<
  Pick<GoGoUIMessages, 'periodPrevious' | 'periodNext' | 'periodToday'>
>

/** Where a step goes: a button's click, or a router link. */
type PeriodStep = 'previous' | 'next' | 'today'

type PeriodNavProps = {
  /** What is shown, for a screen reader: « Semaine affichée ». */
  'aria-label': string
  /**
   * The period shown, between the arrows: « 30 nov. – 6 déc. 2026 ». Leave
   * it out when the page already writes the period elsewhere: the nav stays
   * named by its `aria-label`.
   */
  title?: ReactNode
  /**
   * `default`: ghost arrows around the title. `grouped`: one outline
   * `ButtonGroup` « ‹ Aujourd'hui › » with « Aujourd'hui » between the
   * arrows; the title, if any, follows it.
   */
  variant?: 'default' | 'grouped'
  /** Called by a button; leave out when `renderLink` gives links. */
  onStep?: (step: PeriodStep) => void
  /**
   * A router link for each step instead of a button:
   * `renderLink={(step) => <Link to="." search={…} />}`.
   */
  renderLink?: (step: PeriodStep) => ReactElement
  /**
   * « Aujourd'hui » after the arrows (between them when `grouped`): only
   * when today is not shown. Off by default; on by default when `grouped`,
   * where it is always there.
   */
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
 * **Key props**: `title` (optional), `variant` (`grouped`: outline arrows
 * joined with « Aujourd'hui » between them), `onStep` or `renderLink`,
 * `showToday`, `labels` (name the period: « Semaine précédente »).
 *
 * **Accessibility**: a `nav` named by its `aria-label`; each arrow says
 * where it goes.
 *
 * @summary A period between two arrows, with « Aujourd'hui ».
 */
function PeriodNav({
  title,
  variant = 'default',
  onStep,
  renderLink,
  showToday,
  className,
  labels,
  ...props
}: PeriodNavProps) {
  const messages = useGoGoUIMessages(labels)
  if (variant === 'grouped') {
    return (
      <nav
        data-slot="period-nav"
        className={cn('flex items-center gap-2', className)}
        {...props}
      >
        <ButtonGroup>
          <NavStep
            grouped
            variant="outline"
            render={renderLink?.('previous')}
            onClick={() => onStep?.('previous')}
            label={messages.periodPrevious}
          >
            <CaretLeftIcon aria-hidden="true" />
          </NavStep>
          {showToday !== false && (
            <NavStep
              grouped
              variant="outline"
              size="sm"
              render={renderLink?.('today')}
              onClick={() => onStep?.('today')}
            >
              {messages.periodToday}
            </NavStep>
          )}
          <NavStep
            grouped
            variant="outline"
            render={renderLink?.('next')}
            onClick={() => onStep?.('next')}
            label={messages.periodNext}
          >
            <CaretRightIcon aria-hidden="true" />
          </NavStep>
        </ButtonGroup>
        {title && (
          <span className="min-w-0 flex-1 truncate text-sm font-medium">
            {title}
          </span>
        )}
      </nav>
    )
  }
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
      {title ? (
        <span className="min-w-0 flex-1 truncate text-center text-sm font-medium">
          {title}
        </span>
      ) : (
        <span aria-hidden="true" className="flex-1" />
      )}
      <NavStep
        render={renderLink?.('next')}
        onClick={() => onStep?.('next')}
        label={messages.periodNext}
      >
        <CaretRightIcon aria-hidden="true" />
      </NavStep>
      {(showToday ?? false) && (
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
