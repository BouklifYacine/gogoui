import type { ReactNode } from 'react'
import { useId } from 'react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'
import { Button } from './button.tsx'

/** The words CookieBanner writes, to change on one CookieBanner only. */
type CookieBannerLabels = Partial<
  Pick<GoGoUIMessages, 'cookieAccept' | 'cookieRefuse'>
>

type CookieBannerProps = {
  title: string
  /** What is measured, by whom, for how long, and a link to read more. */
  children: ReactNode
  onAccept: () => void
  onRefuse: () => void
  className?: string
  /** Its words on this one only, over GoGoUIProvider's `messages`. */
  labels?: CookieBannerLabels
}

/**
 * The question asked before setting cookies that need consent, in a card
 * at the bottom of the screen: « Refuser » and « Accepter » side by side,
 * of the same weight, so refusing is as easy as accepting.
 *
 * **Use it for** an audience measure or anything that needs consent under
 * the GDPR. Show it only until an answer is saved; the project stores it.
 *
 * **Where**: fixed at the bottom of the public pages.
 *
 * **Key props**: `title`, children (what and why, with a link),
 * `onAccept`, `onRefuse`, `labels`.
 *
 * **Accessibility**: a section named by its title; it never traps the
 * focus, the page stays usable.
 *
 * @summary The consent question before setting cookies.
 */
function CookieBanner({
  title,
  children,
  onAccept,
  onRefuse,
  className,
  labels,
}: CookieBannerProps) {
  const messages = useGoGoUIMessages(labels)
  const titleId = useId()
  return (
    <section
      data-slot="cookie-banner"
      aria-labelledby={titleId}
      className={cn(
        'fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 text-fg shadow-lg ring-1 ring-line sm:inset-x-6',
        className,
      )}
    >
      <h2 id={titleId} className="text-base font-medium">
        {title}
      </h2>
      <div className="text-sm text-fg-muted">{children}</div>
      {/* The same weight for both answers: refusing is as easy. */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={onRefuse}>
          {messages.cookieRefuse}
        </Button>
        <Button variant="outline" onClick={onAccept}>
          {messages.cookieAccept}
        </Button>
      </div>
    </section>
  )
}

export { CookieBanner }
export type { CookieBannerProps, CookieBannerLabels }
