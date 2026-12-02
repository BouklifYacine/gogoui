import type { ReactNode } from 'react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'
import { StateIcon } from './state-icon.tsx'

/** Late, to do, waiting for someone else, or done. */
type NextStepState = 'late' | 'todo' | 'waiting' | 'done'

/** The words NextStepCard writes, to change on one NextStepCard only. */
type NextStepCardLabels = Partial<
  Pick<GoGoUIMessages, 'nextStepNow' | 'nextStepWaiting' | 'nextStepDone'>
>

const tones: Record<NextStepState, string> = {
  late: 'bg-danger-subtle ring-danger-line',
  todo: 'bg-primary-subtle ring-primary-subtle-strong',
  waiting: 'bg-card ring-line',
  done: 'bg-success-subtle ring-success-line',
}

const labelTones: Record<NextStepState, string> = {
  late: 'text-danger-fg',
  todo: 'text-primary-active',
  waiting: 'text-fg-muted',
  done: 'text-success-fg',
}

type NextStepCardProps = {
  /** The id of its title, which names the card. */
  id: string
  state: NextStepState
  title: string
  /** Why, in a sentence. */
  children: ReactNode
  /** The small line over the title, when the state's own word does not fit. */
  label?: string
  /** Its buttons, the filled one last; none when someone else has the hand. */
  actions?: ReactNode
  /**
   * « quiet »: a dashed frame without icon or colour, for a page whose
   * buttons sit at its top. « banner » (default): tinted by its state.
   */
  variant?: 'banner' | 'quiet'
  className?: string
  /** Its words on this one only, over GoGoUIProvider's `messages`. */
  labels?: NextStepCardLabels
}

/**
 * What to do now on a record, and why, in one card: answer a request,
 * prepare an event's day.
 *
 * **Use it for** the one next step at the top of a record's page.
 *
 * **Where**: under the record's title, above its tabs.
 *
 * **States**: late (red), to do (blue), waiting for someone else (plain),
 * done (green); `variant="quiet"` for a dashed neutral frame.
 *
 * **Key props**: `id`, `state`, `title`, children (why), `actions`,
 * `label`, `variant`, `labels`.
 *
 * **Accessibility**: a section named by its title.
 *
 * @summary What to do now on a record, and why.
 */
function NextStepCard({
  id,
  state,
  title,
  children,
  label,
  actions,
  variant = 'banner',
  className,
  labels,
}: NextStepCardProps) {
  const messages = useGoGoUIMessages(labels)
  const word = {
    late: messages.nextStepNow,
    todo: messages.nextStepNow,
    waiting: messages.nextStepWaiting,
    done: messages.nextStepDone,
  }[state]
  if (variant === 'quiet') {
    return (
      <section
        data-slot="next-step-card"
        aria-labelledby={id}
        className={cn(
          'flex flex-col gap-4 rounded-xl border border-dashed border-line-strong bg-muted/40 px-5 py-4 lg:flex-row lg:items-center',
          className,
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <p className="text-sm text-fg-muted">{label ?? word}</p>
          <h2 id={id} className="font-medium">
            {title}
          </h2>
          <div className="text-fg-muted">{children}</div>
        </div>
        <div className="flex flex-wrap gap-2 empty:hidden max-md:flex-col-reverse max-md:*:w-full">
          {actions}
        </div>
      </section>
    )
  }
  return (
    <section
      data-slot="next-step-card"
      aria-labelledby={id}
      className={cn(
        'flex flex-col gap-4 rounded-2xl p-4 ring-1 ring-inset sm:px-6 lg:flex-row lg:items-center',
        tones[state],
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <StateIcon
          state={state}
          // On the blue card of a step that is hers, the icon is blue too.
          className={cn('mt-0.5 size-7', state === 'todo' && 'text-primary')}
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className={cn('text-xs font-medium', labelTones[state])}>
            {label ?? word}
          </p>
          <h2 id={id} className="text-lg font-medium">
            {title}
          </h2>
          <div className="text-fg-muted">{children}</div>
        </div>
      </div>
      {/* empty:hidden: buttons that all draw nothing leave no gap. */}
      <div className="flex flex-wrap gap-2 empty:hidden max-md:flex-col-reverse max-md:*:w-full">
        {actions}
      </div>
    </section>
  )
}

export { NextStepCard }
export type { NextStepCardProps, NextStepCardLabels, NextStepState }
