import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'
import { buttonVariants } from './button.tsx'

/** The words JumpNav writes, to change on one JumpNav only. */
type JumpNavLabels = Partial<Pick<GoGoUIMessages, 'jumpTo'>>

type JumpNavProps = {
  /** Each part of the page: its name and the id of its title (`#money`). */
  links: { label: string; href: string }[]
  className?: string
  /** Its words on this one only: the nav's name (« Parties de la page »). */
  labels?: JumpNavLabels
}

/**
 * Links down a long page to each of its parts, wrapped on lines as round
 * chips rather than scrolled sideways, so the last part is not hidden.
 *
 * **Use it for** a page several screens long on a phone, under its first
 * block. **Not for** switching what a list shows (`ListTabs`).
 *
 * **Where**: under the page's first block; `className="md:hidden"` when
 * the parts sit side by side at a desk.
 *
 * **Key props**: `links` (`{ label, href }[]`), `labels.jumpTo`.
 *
 * **Accessibility**: a `nav` named « Aller à » by default; plain links to
 * the parts' titles, which the browser scrolls to.
 *
 * @summary Links to each part of a long page.
 */
function JumpNav({ links, className, labels }: JumpNavProps) {
  const messages = useGoGoUIMessages(labels)
  return (
    <nav
      data-slot="jump-nav"
      aria-label={messages.jumpTo}
      className={className}
    >
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'rounded-full',
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { JumpNav }
export type { JumpNavProps, JumpNavLabels }
