import type { ReactNode } from 'react'

import { ListTabsChip } from '../internal/list-tabs-chip.tsx'
import { cn } from '../lib/cn.ts'
import { PillTabsList } from './pill-tabs-list.tsx'
import type { PillTab } from './pill-tabs-list.tsx'
import { Tabs, TabsContent } from './tabs.tsx'

type ListTabsProps<TValue extends string> = {
  /** What the tabs choose, for a screen reader (« Clients à afficher »). */
  label: string
  tabs: PillTab<TValue>[]
  value: TValue
  onValueChange: (value: TValue) => void
  /** On the tabs' line, after them: a search, a filter button. */
  toolbar?: ReactNode
  /**
   * On a phone, from three tabs: one chip opening them in a drawer
   * instead of a row that scrolls sideways and hides the last ones.
   */
  phoneChip?: boolean
  children: ReactNode
}

// Two tabs fit in a row on a phone; from three, the last ones are cut.
const TABS_THAT_FIT = 2

/**
 * Tabs over one list, each showing another set of rows.
 *
 * **Use it for** « À traiter | En cours | Archivées » on a list page.
 *
 * **Key props**: `label`, `tabs` (`{ value, label, count? }[]`), `value` +
 * `onValueChange`, `toolbar` (a search or a filter on the same line),
 * `phoneChip` (one chip on a phone from three tabs), children (the list).
 *
 * @summary Tabs that switch the rows of one list.
 */
function ListTabs<TValue extends string>({
  label,
  tabs,
  value,
  onValueChange,
  toolbar,
  phoneChip = false,
  children,
}: ListTabsProps<TValue>) {
  const chip = phoneChip && tabs.length > TABS_THAT_FIT
  return (
    <Tabs
      value={value}
      onValueChange={(next) => onValueChange(next as TValue)}
      className="gap-4"
    >
      <div className="flex flex-wrap items-center gap-3 max-md:gap-2">
        <div
          className={cn(
            '-mx-1 max-w-full min-w-0 overflow-x-auto px-1 pb-1 [scrollbar-width:none]',
            chip && 'max-md:hidden',
          )}
        >
          <PillTabsList label={label} tabs={tabs} value={value} />
        </div>
        {chip && (
          <ListTabsChip
            label={label}
            tabs={tabs}
            value={value}
            onValueChange={onValueChange}
            className="md:hidden"
          />
        )}
        {toolbar}
      </div>
      <TabsContent value={value} className="flex flex-col gap-6 text-base">
        {children}
      </TabsContent>
    </Tabs>
  )
}

export { ListTabs }
export type { ListTabsProps }
