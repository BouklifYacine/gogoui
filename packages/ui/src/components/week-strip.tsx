import type { ReactElement } from 'react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { NavStep } from '../internal/nav-step.tsx'
import { WeekStripDay } from '../internal/week-strip-day.tsx'
import { cn } from '../lib/cn.ts'

/** The words WeekStrip writes, to change on one WeekStrip only. */
type WeekStripLabels = Partial<
  Pick<
    GoGoUIMessages,
    'weekStrip' | 'periodPrevious' | 'periodNext' | 'weekDayWithItems'
  >
>

type WeekStripDayData = {
  /** `YYYY-MM-DD`. */
  date: string
  /** How many things that day holds: a dot under it when one or more. */
  count?: number
}

type WeekStripProps = {
  /** The week's seven days, in order. */
  days: WeekStripDayData[]
  /** The day picked, `YYYY-MM-DD`. */
  value: string
  /** Today, `YYYY-MM-DD`: its number in the brand colour. */
  today?: string
  /** Called by a day's button; leave out when `renderDayLink` gives links. */
  onValueChange?: (date: string) => void
  /** A router link for each day: `(date) => <Link search={{ date }} />`. */
  renderDayLink?: (date: string) => ReactElement
  /** Called by the arrows: the week before or after. */
  onWeekStep?: (step: 'previous' | 'next') => void
  /** A router link for each arrow instead of a button. */
  renderWeekLink?: (step: 'previous' | 'next') => ReactElement
  /**
   * What a screen reader reads for a day, in place of its date and
   * « …, avec des dates »: `name` is the full date (« samedi 5 décembre »),
   * `count` what the day holds.
   */
  dayLabel?: (day: { date: string; count: number; name: string }) => string
  className?: string
  /** Its words on this one only (« Semaine précédente »). */
  labels?: WeekStripLabels
}

// A day, read as UTC so that no time zone moves it.
const dayOf = (date: string) => new Date(`${date}T00:00:00Z`)

/**
 * A week's seven days in a row between two arrows, each its letter, its
 * number and a dot when it holds something: the way through an agenda on
 * a phone, where a month's grid is too small to tap.
 *
 * **Use it for** picking a day of a week to show its list under it.
 * **Not for** picking a date far away (`DateField`).
 *
 * **Where**: at the top of an agenda, over the day's list.
 *
 * **States**: a day rest, pointed at, picked (filled), today (brand
 * colour), with things (a dot).
 *
 * **Key props**: `days`, `value` + `onValueChange` (or `renderDayLink`),
 * `today`, `onWeekStep` (or `renderWeekLink`), `dayLabel` for the words a
 * screen reader reads for a day.
 *
 * **Accessibility**: a `nav` named « Jours de la semaine »; each day says
 * its full date and whether it holds something; the picked day is
 * `aria-current="date"` as a link, `aria-pressed` as a button.
 *
 * @summary A week's days in a row, to pick one on a phone.
 */
function WeekStrip({
  days,
  value,
  today,
  onValueChange,
  renderDayLink,
  onWeekStep,
  renderWeekLink,
  dayLabel,
  className,
  labels,
}: WeekStripProps) {
  const messages = useGoGoUIMessages(labels)
  const letter = new Intl.DateTimeFormat(messages.intlLocale, {
    weekday: 'narrow',
    timeZone: 'UTC',
  })
  const fullName = new Intl.DateTimeFormat(messages.intlLocale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  return (
    <nav
      data-slot="week-strip"
      aria-label={messages.weekStrip}
      className={cn('flex items-center', className)}
    >
      <NavStep
        render={renderWeekLink?.('previous')}
        onClick={() => onWeekStep?.('previous')}
        label={messages.periodPrevious}
      >
        <CaretLeftIcon aria-hidden="true" />
      </NavStep>
      <ol className="grid flex-1 grid-cols-7 gap-0.5">
        {days.map(({ date, count = 0 }) => {
          const name = fullName.format(dayOf(date))
          return (
            <li key={date}>
              <WeekStripDay
                date={date}
                picked={date === value}
                isToday={date === today}
                busy={count > 0}
                letter={letter.format(dayOf(date))}
                number={dayOf(date).getUTCDate()}
                name={
                  dayLabel
                    ? dayLabel({ date, count, name })
                    : count > 0
                      ? messages.weekDayWithItems(name)
                      : name
                }
                render={renderDayLink?.(date)}
                onPick={onValueChange}
              />
            </li>
          )
        })}
      </ol>
      <NavStep
        render={renderWeekLink?.('next')}
        onClick={() => onWeekStep?.('next')}
        label={messages.periodNext}
      >
        <CaretRightIcon aria-hidden="true" />
      </NavStep>
    </nav>
  )
}

export { WeekStrip }
export type { WeekStripProps, WeekStripLabels, WeekStripDayData }
