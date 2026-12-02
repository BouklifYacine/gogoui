import { useRef } from 'react'
import type { ComponentProps } from 'react'
import { PlusIcon } from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'
import { Button } from './button.tsx'

/** The words TemplateTextarea writes, to change on one only. */
type TemplateTextareaLabels = Partial<Pick<GoGoUIMessages, 'templateInsert'>>

type TemplateVariable = {
  /** Its name, without braces: « prenom ». */
  name: string
  /** Its button's word: « Prénom ». */
  label: string
}

type TemplateTextareaProps = Omit<
  ComponentProps<'textarea'>,
  'value' | 'onChange'
> & {
  value: string
  onValueChange: (value: string) => void
  /** The variables the project fills in; any other is shown in red. */
  variables: readonly TemplateVariable[]
  /** One button per variable under the text, inserting it at the caret. */
  showInsertButtons?: boolean
  labels?: TemplateTextareaLabels
}

// The same box for the textarea and the coloured copy behind it, so that
// they line up letter for letter. Both keep the scrollbar's room even
// without one: a long text would otherwise wrap narrower in one of them.
const BOX =
  'w-full rounded-lg px-3 py-2 text-sm max-md:text-[16px] whitespace-pre-wrap break-words [scrollbar-gutter:stable]'

/**
 * A text with {variables} filled in later (a reminder, a reply), each one
 * coloured where it is typed: blue when known, red when not, so a typo in
 * a name shows before the message goes. Optional buttons insert a
 * variable at the caret: no braces to type nor to spell right.
 *
 * **Use it for** a message template. **Not for** a plain text (`Textarea`).
 *
 * **Key props**: `value` + `onValueChange`, `variables` (`{ name, label
 * }[]`), `showInsertButtons`, and a textarea's props (`id`, `rows`,
 * `aria-invalid`…) to put it in a `FieldShell`.
 *
 * **Accessibility**: the colours are drawn behind a real textarea whose
 * own letters are transparent: the caret, the selection, the keyboard and
 * the screen reader are the textarea's.
 *
 * @summary A text whose {variables} are coloured as typed.
 */
function TemplateTextarea({
  value,
  onValueChange,
  variables,
  showInsertButtons = false,
  labels,
  className,
  rows = 3,
  onScroll,
  ...props
}: TemplateTextareaProps) {
  const messages = useGoGoUIMessages(labels)
  const behind = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  const known = variables.map((variable) => variable.name)

  function insert(name: string) {
    const textarea = box.current
    const at = textarea?.selectionStart ?? value.length
    const token = `{${name}}`
    onValueChange(value.slice(0, at) + token + value.slice(at))
    // Back in the text, right after what was inserted, once React wrote it.
    requestAnimationFrame(() => {
      textarea?.focus()
      textarea?.setSelectionRange(at + token.length, at + token.length)
    })
  }

  return (
    <div data-slot="template-textarea" className="flex flex-col gap-2">
      <div className="relative rounded-lg bg-field shadow-field">
        <div
          ref={behind}
          aria-hidden="true"
          className={cn(BOX, 'absolute inset-0 overflow-hidden text-fg')}
        >
          {value.split(/(\{[^{}]*\})/).map((part, index) => {
            const name = /^\{([^{}]*)\}$/.exec(part)?.[1]
            if (name === undefined) return part
            return (
              <mark
                // The text's own order: a part never moves.
                key={`${index}-${part}`}
                className={cn(
                  'rounded-sm',
                  known.includes(name)
                    ? 'bg-primary-subtle text-primary-active'
                    : 'bg-danger-subtle text-danger-fg',
                )}
              >
                {part}
              </mark>
            )
          })}
          {/* A last empty line still takes its height. */}
          &#8203;
        </div>
        <textarea
          ref={box}
          rows={rows}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onScroll={(event) => {
            if (behind.current) {
              behind.current.scrollTop = event.currentTarget.scrollTop
            }
            onScroll?.(event)
          }}
          className={cn(
            BOX,
            'relative block min-h-16 resize-y bg-transparent text-transparent caret-fg ring-1 ring-field-line outline-none ring-inset selection:bg-primary/25 selection:text-transparent hover:ring-fg-subtle focus-visible:ring-line-focus aria-invalid:ring-danger',
            className,
          )}
          {...props}
        />
      </div>
      {showInsertButtons && (
        <div
          role="group"
          aria-label={messages.templateInsert}
          className="flex flex-wrap gap-2"
        >
          {variables.map((variable) => (
            <Button
              key={variable.name}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => insert(variable.name)}
            >
              <PlusIcon aria-hidden="true" />
              {variable.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

export { TemplateTextarea }
export type { TemplateTextareaProps, TemplateTextareaLabels, TemplateVariable }
