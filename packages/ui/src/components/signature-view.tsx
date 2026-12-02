import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { cn } from '../lib/cn.ts'

/** The words SignatureView writes, to change on one only. */
type SignatureViewLabels = Partial<
  Pick<GoGoUIMessages, 'signatureOf' | 'signatureTyped'>
>

type SignatureViewProps = {
  /** Who signed. */
  name: string
  /** The drawing, as an image address (a PNG data URL); `null` if typed. */
  drawing: string | null
  className?: string
  labels?: SignatureViewLabels
}

/**
 * How someone signed: the signature drawn with a finger, or the name
 * typed in its place. The drawing sits on white whatever the theme: it was
 * drawn in dark ink on white.
 *
 * **Use it for** a signed document's proof, beside who signed and when.
 *
 * **Key props**: `name`, `drawing`, `labels`.
 *
 * **Accessibility**: the drawing's text says whose signature it is.
 *
 * @summary A drawn signature, or the name typed in its place.
 */
function SignatureView({
  name,
  drawing,
  className,
  labels,
}: SignatureViewProps) {
  const messages = useGoGoUIMessages(labels)
  if (drawing === null) {
    return (
      <span data-slot="signature-view" className={className}>
        <span className="italic">{name}</span>{' '}
        <span className="text-fg-muted">({messages.signatureTyped})</span>
      </span>
    )
  }
  return (
    <img
      data-slot="signature-view"
      src={drawing}
      alt={messages.signatureOf(name)}
      className={cn(
        'h-20 w-auto max-w-full rounded-lg bg-white object-contain p-1 ring-1 ring-line',
        className,
      )}
    />
  )
}

export { SignatureView }
export type { SignatureViewProps, SignatureViewLabels }
