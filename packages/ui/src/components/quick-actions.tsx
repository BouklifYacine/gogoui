import type { ComponentProps, ReactNode } from 'react'

import { cn } from '../lib/cn.ts'

const actionClassName =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-sm font-medium text-primary-active outline-none hover:bg-hover focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-6'

type QuickActionsProps = ComponentProps<'nav'> & {
  /** What the actions are about, for a screen reader: « Actions pratiques ». */
  'aria-label': string
}

/**
 * Two to four everyday actions in one row of equal taps, each an icon over
 * its word: call, get there, add to one's calendar.
 *
 * **Use it for** what one does with a place or a person right now, under
 * its when and where. **Not for** a record's own actions (buttons in its
 * header).
 *
 * **Where**: under a page's title block, the whole width, on a phone
 * first.
 *
 * **Compose**: `QuickActions` > `QuickAction` (an `href` makes it a link,
 * an `onClick` a button). Leave out an action without its data (no phone,
 * no address).
 *
 * **Accessibility**: a `nav` named by its `aria-label`; each action says
 * its word, give it more for a screen reader when needed (« Appeler le
 * lieu »).
 *
 * @summary A row of everyday actions: call, get there, add to a calendar.
 */
function QuickActions({ className, ...props }: QuickActionsProps) {
  return (
    <nav
      data-slot="quick-actions"
      className={cn('flex gap-1 border-y border-line py-2', className)}
      {...props}
    />
  )
}

type QuickActionProps = {
  icon: ReactNode
  children: ReactNode
  /** A link: `tel:`, a map, a page. */
  href?: string
  /** A link that opens a new tab. */
  external?: boolean
  onClick?: () => void
  className?: string
}

/**
 * One action of `QuickActions`: an icon over its word.
 *
 * @summary One action of QuickActions.
 */
function QuickAction({
  icon,
  children,
  href,
  external = false,
  onClick,
  className,
}: QuickActionProps) {
  const content = (
    <>
      <span aria-hidden="true" className="contents">
        {icon}
      </span>
      {children}
    </>
  )
  if (href) {
    return (
      <a
        data-slot="quick-action"
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={cn(actionClassName, className)}
      >
        {content}
      </a>
    )
  }
  return (
    <button
      data-slot="quick-action"
      type="button"
      onClick={onClick}
      className={cn(actionClassName, className)}
    >
      {content}
    </button>
  )
}

export { QuickActions, QuickAction }
export type { QuickActionsProps, QuickActionProps }
