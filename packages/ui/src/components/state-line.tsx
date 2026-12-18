import type { ComponentProps, ReactNode } from 'react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'
import { StateIcon } from './state-icon.tsx'
import type { LineState } from './state-icon.tsx'

/** The words StateLine writes, to change on one StateLine only. */
type StateLineLabels = Partial<
  Pick<
    GoGoUIMessages,
    'stateDone' | 'stateLate' | 'stateTodo' | 'stateWaiting' | 'stateUpcoming'
  >
>

type StateLineProps = {
  state: LineState
  title: ReactNode
  /** Already formatted (« 3 000 € »), at the end of the title's line. */
  amount?: ReactNode
  /** The quieter lines under the title: its state in words, a day, a note. */
  children?: ReactNode
  /** Its buttons: on the title's line at a desk, under the text below. */
  actions?: ReactNode
  /**
   * Below a wide screen (64rem), one « … » at the end of the title's line
   * in place of `actions` under the text: a row of buttons under every
   * line makes a wall.
   */
  phoneActions?: ReactNode
  /**
   * false where the whole line is the way in on a phone and its button
   * shows from a tablet up: no empty row of buttons under the text.
   */
  actionsOnPhone?: boolean
  /** Late: the line is tinted, so the eye lands on it first. */
  tinted?: boolean
  /** Cancelled: kept for the record, its title and amount struck. */
  struck?: boolean
  /**
   * « auto » where every line of the list carries the same buttons: the
   * column takes their width, no more; « fixed » keeps one width on every
   * line, so the amounts of a page stand in one column.
   */
  actionsWidth?: 'fixed' | 'auto'
  /** At a desk, the buttons on the title's line (« name ») or centred. */
  actionsAlign?: 'name' | 'center'
  /** Its words on this one only, over GoGoUIProvider's `messages`. */
  labels?: StateLineLabels
  /**
   * « div » inside a list item that already holds it (a line folded in its
   * own animated item); « li » by default, in `StateLines`.
   */
  element?: 'li' | 'div'
}

/**
 * A list of `StateLine`s in one card, a hairline between them.
 *
 * @summary A card of state lines.
 */
function StateLines({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="state-lines"
      className={cn(
        'divide-y divide-line overflow-hidden rounded-2xl bg-card shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

/**
 * One line of a record whose state matters, the same shape everywhere: a
 * round icon for its state, its title with its amount at the end, what it
 * says under them, then its buttons.
 *
 * **Use it for** a schedule's payments, a record's documents, what waits
 * on a home screen. **Not for** a plain list (`Item`).
 *
 * **Where**: in `StateLines`, one card for a section.
 *
 * **States**: done, late (`tinted` for the red ground), to do, waiting,
 * to come; `struck` for a cancelled one.
 *
 * **Key props**: `state`, `title`, `amount`, children (the quieter
 * lines), `actions`, `phoneActions` (one « … » on the title's line below
 * 64rem), `actionsOnPhone`, `actionsWidth`, `actionsAlign`.
 *
 * **Accessibility**: a list item; its state is read before its title.
 *
 * @summary One line of a record, with its state, amount and buttons.
 */
function StateLine({
  state,
  title,
  amount,
  children,
  actions,
  phoneActions,
  actionsOnPhone = true,
  tinted = false,
  struck = false,
  actionsWidth = 'fixed',
  actionsAlign = 'name',
  labels,
  element: Line = 'li',
}: StateLineProps) {
  const messages = useGoGoUIMessages(labels)
  const stateWords: Record<LineState, string> = {
    done: messages.stateDone,
    late: messages.stateLate,
    todo: messages.stateTodo,
    waiting: messages.stateWaiting,
    upcoming: messages.stateUpcoming,
  }
  return (
    <Line
      data-slot="state-line"
      className={cn(
        // Relative: a title may stretch its link over the whole line.
        'relative flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:gap-6',
        actionsAlign === 'name' ? 'lg:items-start' : 'lg:items-center',
        tinted && 'bg-danger-subtle',
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <StateIcon state={state} />
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            className={cn(
              'flex items-baseline justify-between gap-4 text-base font-medium',
              struck && 'line-through',
            )}
          >
            <span className="min-w-0">
              <span className="sr-only">{stateWords[state]} : </span>
              {title}
            </span>
            {amount && <span className="shrink-0 tabular-nums">{amount}</span>}
            {phoneActions && (
              // Its 44px target overlaps the line's padding, not the text.
              <span className="-my-3 -me-2 shrink-0 self-center lg:hidden">
                {phoneActions}
              </span>
            )}
          </div>
          {children}
        </div>
      </div>
      <div
        className={cn(
          // A 36px button centred on the 22px line of the title and amount.
          'flex flex-wrap gap-2 max-lg:ps-9 max-lg:empty:hidden lg:shrink-0 lg:justify-end',
          actionsAlign === 'name' && 'lg:-mt-[7px]',
          actionsWidth === 'fixed' && 'lg:w-[23rem]',
          phoneActions && 'max-lg:hidden',
          !actionsOnPhone && 'max-md:hidden',
        )}
      >
        {actions}
      </div>
    </Line>
  )
}

export { StateLine, StateLines }
export type { StateLineProps, StateLineLabels }
