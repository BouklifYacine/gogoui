import { useId, useState } from 'react'
import { CaretDownIcon } from '@phosphor-icons/react'

import { Button } from '../components/button.tsx'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../components/drawer.tsx'
import type { PillTab } from '../components/pill-tabs-list.tsx'
import { RadioGroup, RadioGroupItem } from '../components/radio-group.tsx'
import { cn } from '../lib/cn.ts'

type ListTabsChipProps<TValue extends string> = {
  /** What the tabs choose: the drawer's title. */
  label: string
  tabs: PillTab<TValue>[]
  value: TValue
  onValueChange: (value: TValue) => void
  className?: string
}

/**
 * ListTabs on a phone, when a row of tabs would not fit: one chip saying
 * the tab in use and its count, opening a drawer from the bottom with
 * every tab a tap away, as the sort chip beside it does.
 */
function ListTabsChip<TValue extends string>({
  label,
  tabs,
  value,
  onValueChange,
  className,
}: ListTabsChipProps<TValue>) {
  const [open, setOpen] = useState(false)
  const titleId = useId()
  const current = tabs.find((tab) => tab.value === value)

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className={cn('shrink-0 rounded-full', className)}
          />
        }
      >
        <span className="sr-only">{label} : </span>
        {/* A filter may light no tab: the chip then names what it opens. */}
        {current?.label ?? label}
        {current?.count !== undefined && (
          <span className="rounded-full bg-selected px-1.5 text-xs font-medium tabular-nums">
            {current.count}
          </span>
        )}
        <CaretDownIcon aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="pb-2 text-left">
          <DrawerTitle id={titleId} className="text-xl font-medium">
            {label}
          </DrawerTitle>
        </DrawerHeader>
        <RadioGroup
          aria-labelledby={titleId}
          value={value}
          onValueChange={(next) => {
            onValueChange(next as TValue)
            setOpen(false)
          }}
          className="min-h-0 flex-1 gap-0 overflow-y-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          {tabs.map((tab, index) => (
            // The whole line is the radio's label: a big target.
            <label
              key={tab.value}
              className={cn(
                'flex min-h-12 items-center gap-3 text-base',
                index > 0 && 'border-t border-line',
              )}
            >
              <span className="min-w-0 flex-1">{tab.label}</span>
              {tab.count !== undefined && (
                <span className="text-fg-muted tabular-nums">{tab.count}</span>
              )}
              <RadioGroupItem value={tab.value} />
            </label>
          ))}
        </RadioGroup>
      </DrawerContent>
    </Drawer>
  )
}

export { ListTabsChip }
