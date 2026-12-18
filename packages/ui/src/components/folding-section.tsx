import type { ReactNode } from 'react'
import { CaretDownIcon } from '@phosphor-icons/react'

import { cn } from '../lib/cn.ts'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible.tsx'

type FoldingSectionProps = {
  /** The heading's id: the section is named by it for screen readers. */
  id: string
  title: string
  /**
   * The section in a few words, beside its title: what stays in sight
   * while it is folded on a phone (« 3 800 € reçus »).
   */
  aside?: ReactNode
  /** Open on a phone at first. */
  defaultOpen?: boolean
  children: ReactNode
  className?: string
}

/**
 * A part of a long page that folds on a phone: an open titled section at
 * a desk, one line with its title and its few words on a phone, opened by
 * a tap.
 *
 * **Use it for** the parts read now and then, under the one people came
 * for (a record's money, its history). **Not for** content everyone needs
 * (keep it open), nor an FAQ (`Accordion`).
 *
 * **Where**: in a page's column, as a `TitledSection`.
 *
 * **States**: at a desk always open; on a phone folded (or `defaultOpen`)
 * and open. Its content stays mounted, so a form inside keeps its state.
 *
 * **Key props**: `id`, `title`, `aside` (what it holds, in sight while
 * folded), `defaultOpen`.
 *
 * **Accessibility**: a section named by its heading; on a phone the
 * heading holds the button that opens it (`aria-expanded`).
 *
 * @summary A section that folds on a phone.
 */
function FoldingSection({
  id,
  title,
  aside,
  defaultOpen = false,
  children,
  className,
}: FoldingSectionProps) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      render={
        <section
          data-slot="folding-section"
          aria-labelledby={id}
          className={cn('flex flex-col', className)}
        />
      }
    >
      {/* At a desk: a section's title, its words beside it. It names the
          section on a phone too, hidden: a name may come from a hidden
          element. */}
      <div className="flex items-baseline justify-between gap-4 pb-4 max-md:hidden">
        <h2 id={id} className="text-xl font-medium">
          {title}
        </h2>
        {aside && <div className="text-sm text-fg-muted">{aside}</div>}
      </div>
      {/* On a phone: the title is the button. Gone at a desk, where there
          is nothing to fold. */}
      <h2 className="md:hidden">
        <CollapsibleTrigger className="group flex min-h-13 w-full items-center gap-3 rounded-2xl bg-card px-4 py-3 text-start shadow-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-base font-medium text-fg">{title}</span>
            {aside && <span className="text-sm font-normal">{aside}</span>}
          </span>
          <CaretDownIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-fg-subtle transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
          />
        </CollapsibleTrigger>
      </h2>
      {/* Always shown at a desk, whatever the phone's fold says. Folded,
          the panel is hidden="until-found": Tailwind's reset hides plain
          [hidden] with !important in its base layer, which no utility can
          undo, so `md:block!` left the content hidden at a desk. Until-found
          is only content-visibility: hidden, which a utility can undo, and
          the browser's find-in-page opens it on a phone. */}
      <CollapsibleContent
        hiddenUntilFound
        className="md:[content-visibility:visible]"
      >
        <div className="flex flex-col gap-4 max-md:pt-3">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export { FoldingSection }
export type { FoldingSectionProps }
