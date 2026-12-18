import { ListBulletsIcon } from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'

import type { GoGoUIMessages } from '../i18n/messages.ts'
import { useFilterLayout } from '../internal/filter-layout.ts'
import { FilterRow } from '../internal/filter-row.tsx'
import { cn } from '../lib/cn.ts'
import { Checkbox } from './checkbox.tsx'

/** The words FilterCheckboxGroup writes, to change on one group only. */
type FilterCheckboxGroupLabels = Partial<Pick<GoGoUIMessages, 'activeSummary'>>

type FilterCheckboxGroupBase<TValue extends string> = {
  legend: string
  options: readonly { value: TValue; label: string }[]
  /** What is drawn between an option's box and its name: a logo, an icon. */
  mark?: (value: TValue) => ReactNode
  /** Its icon in the menu's sidebar. */
  icon?: Icon
  /** Its words on this one only, over GoGoUIProvider's `messages`. */
  labels?: FilterCheckboxGroupLabels
}

type FilterCheckboxGroupProps<TValue extends string> =
  FilterCheckboxGroupBase<TValue> &
    (
      | {
          /** One box ticked at most (default). */
          multiple?: false
          checked: TValue | undefined
          onCheckedChange: (value: TValue | undefined) => void
        }
      | {
          /**
           * Several boxes can be ticked: `checked` is the list, and the
           * boxes sit in two columns so a long list does not scroll.
           */
          multiple: true
          checked: readonly TValue[]
          onCheckedChange: (values: TValue[]) => void
        }
    )

/**
 * A filter group of boxes, one ticked at most, or several with
 * `multiple`.
 *
 * **Use it for** a status or a type where one value at a time is enough;
 * `multiple` where a row is kept when it has any of the ticked values.
 *
 * **Key props**: `legend`, `icon`, `options`, `checked` +
 * `onCheckedChange` (a value or `undefined`; with `multiple`, a list),
 * `multiple`, `mark` (a logo or icon before an option's name), `labels` to
 * change its words.
 *
 * @summary A filter group of boxes, one or several ticked.
 */
function FilterCheckboxGroup<TValue extends string>(
  props: FilterCheckboxGroupProps<TValue>,
) {
  const { legend, options, mark, icon = ListBulletsIcon, labels } = props
  const layout = useFilterLayout()
  const ticked = (value: TValue) =>
    props.multiple ? props.checked.includes(value) : props.checked === value
  if (layout.mode === 'row') {
    return (
      <FilterRow
        labels={labels}
        label={legend}
        summary={
          options
            .filter((option) => ticked(option.value))
            .map((option) => option.label)
            .join(', ') || null
        }
        onOpen={layout.open}
        icon={icon}
      />
    )
  }

  return (
    <fieldset className="flex flex-col">
      <legend className="pb-1 font-medium">{legend}</legend>
      <div className={cn(props.multiple && 'grid grid-cols-2 gap-x-1')}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-1 hover:bg-hover',
              props.multiple &&
                'min-w-0 gap-2 px-2 text-sm leading-tight md:min-h-9',
              layout.panel && 'px-3 has-data-checked:bg-selected',
            )}
          >
            <Checkbox
              checked={ticked(option.value)}
              onCheckedChange={(tick) => {
                if (props.multiple) {
                  props.onCheckedChange(
                    tick
                      ? [...props.checked, option.value]
                      : props.checked.filter((value) => value !== option.value),
                  )
                } else {
                  props.onCheckedChange(tick ? option.value : undefined)
                }
              }}
            />
            {mark?.(option.value)}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export { FilterCheckboxGroup }
export type { FilterCheckboxGroupProps, FilterCheckboxGroupLabels }
