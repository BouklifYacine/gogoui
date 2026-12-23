import { CheckIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { describedBy, useFieldIds } from '../internal/field-props.ts'
import type { FieldValueProps } from '../internal/field-props.ts'
import { useControllableState } from '../internal/use-controllable-state.ts'
import { cn } from '../lib/cn.ts'
import {
  FieldDescription,
  FieldError,
  FieldLegend,
  FieldSet,
} from './field.tsx'
import { RadioGroup, RadioGroupItem } from './radio-group.tsx'

/** The words ColorField writes, to change on one ColorField only. */
type ColorFieldLabels = Partial<Pick<GoGoUIMessages, 'chosenColor'>>

type ColorFieldProps = Omit<FieldValueProps<string>, 'description'> & {
  legend: string
  description?: string
  /**
   * The colours offered: a name and the stored `value` (a CSS colour or a
   * token). `swatch` is the colour painted on the tile when it is not the
   * stored value (a project that stores an id, or draws a shade of the
   * colour); without it the tile paints `value`.
   */
  options: readonly { value: string; label: string; swatch?: string }[]
  /** Reads the legend to a screen reader only, when the title already says it. Default `false`. */
  hideLegend?: boolean
  /**
   * Shown under the tiles: any shade besides them (a picker, a code field),
   * with its own words and its own blur.
   */
  custom?: ReactNode
  /** Its words on this one only, over GoGoUIProvider's `messages`. */
  labels?: ColorFieldLabels
}

/**
 * One colour among rounded tiles.
 *
 * **Use it for** a calendar's colour, a tag's colour.
 *
 * **Key props**: `legend`, `options` (`{ value, label }[]`, value a CSS
 * colour or a token), `value` + `onValueChange` (controlled) or
 * `defaultValue` (uncontrolled), `description`, `error`,
 * `hideLegend`, `custom` (a node under the tiles), `swatch` on an option
 * (the painted colour, when it is not the stored `value`), `onBlur`,
 * `labels` to change its words.
 *
 * **Accessibility**: each colour has a name in words.
 *
 * @summary One colour among rounded tiles.
 */
function ColorField({
  id,
  name,
  legend,
  description,
  error,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  onBlur,
  options,
  labels,
  hideLegend = false,
  custom,
}: ColorFieldProps) {
  const ids = useFieldIds(id, name)
  const [value, setValue] = useControllableState({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  })
  const { chosenColor } = useGoGoUIMessages(labels)
  const legendId = `${ids.id}-legend`
  const chosen = options.find((color) => color.value === value)

  return (
    <FieldSet
      data-invalid={error ? true : undefined}
      aria-describedby={describedBy(
        description && ids.descriptionId,
        error && ids.errorId,
      )}
    >
      <FieldLegend
        id={legendId}
        className={cn(error && 'text-danger-fg', hideLegend && 'sr-only')}
      >
        {legend}
      </FieldLegend>
      {description && (
        <FieldDescription id={ids.descriptionId}>
          {description}
        </FieldDescription>
      )}
      <RadioGroup
        id={ids.id}
        name={name}
        aria-labelledby={legendId}
        value={value}
        onValueChange={(next) => setValue(next as string)}
        // Pulled left by the 4px around each tile: the first tile starts on
        // the edge of the legend.
        className="-ms-1 flex flex-wrap gap-2"
      >
        {options.map((color, index) => {
          const optionId = `${ids.id}-${index}`
          return (
            <label
              key={color.value}
              htmlFor={optionId}
              title={color.label}
              className="group relative flex size-11 cursor-pointer items-center justify-center rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
            >
              <RadioGroupItem
                id={optionId}
                value={color.value}
                onBlur={onBlur}
                // Out of the flow: kept in the row, it squeezed the tile.
                className="absolute sr-only"
              />
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-lg ring-offset-2 ring-offset-surface group-has-data-checked:ring-2 group-has-data-checked:ring-fg"
                style={{ backgroundColor: color.swatch ?? color.value }}
              >
                <CheckIcon
                  weight="bold"
                  className="hidden size-4.5 text-white drop-shadow-sm group-has-data-checked:block"
                />
              </span>
              <span className="sr-only">{color.label}</span>
            </label>
          )
        })}
      </RadioGroup>
      {custom}
      {chosen && (
        <p className="text-sm text-fg-muted">{chosenColor(chosen.label)}</p>
      )}
      {error && <FieldError id={ids.errorId}>{error}</FieldError>}
    </FieldSet>
  )
}

export { ColorField }
export type { ColorFieldProps, ColorFieldLabels }
