import type { ReactNode } from 'react'

import { subtle } from '../internal/colors.ts'
import type { Color } from '../internal/colors.ts'
import { cn } from '../lib/cn.ts'

type PageBannerProps = {
  /** The sentence. */
  children: ReactNode
  /** One way to act on it, after the sentence: a link or a button. */
  action?: ReactNode
  /** « info » by default; « warning » when something must be done soon. */
  color?: Color
  className?: string
}

/**
 * One line across the top of every screen while something concerns the
 * whole account: a trial's last days, a failed payment, an address to
 * confirm, an example account.
 *
 * **Use it for** a state of the account, until it changes. **Not for**
 * the result of an action (`toast`) nor a message inside a page (`Alert`).
 *
 * **Where**: under the app's header, the whole width; one at a time.
 *
 * **Key props**: children (the sentence), `action`, `color`.
 *
 * **Accessibility**: `role="status"`: read once when it appears, without
 * taking the focus.
 *
 * @summary One line across the top of the app about the account.
 */
function PageBanner({
  children,
  action,
  color = 'info',
  className,
}: PageBannerProps) {
  return (
    <div
      data-slot="page-banner"
      role="status"
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1 rounded-none border-b px-4 py-2 text-sm ring-0 md:px-8',
        subtle[color],
        className,
      )}
    >
      <span>{children}</span>
      {action}
    </div>
  )
}

export { PageBanner }
export type { PageBannerProps }
