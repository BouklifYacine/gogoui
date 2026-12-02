import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import {
  internationalText,
  parseInternational,
} from '../internal/phone-countries.ts'
import { PhoneFlag } from '../internal/phone-flag.tsx'
import { cn } from '../lib/cn.ts'

type PhoneNumberProps = {
  /** As saved: « +33612345678 », « 0033 6 12… ». */
  value: string
  /** A `tel:` link that calls it; plain text with false. */
  link?: boolean
  className?: string
}

/**
 * A phone number written for reading: its country's flag, then the number
 * in its country's shape (« +33 6 12 34 56 78 »).
 *
 * **Use it for** a number shown on a record: a client's card, a contact.
 * **Not for** a number to type (`PhoneField`).
 *
 * **Key props**: `value` (international, « + » or « 00 »), `link` (a
 * `tel:` link, on by default).
 *
 * **States**: a number whose country GoGoUI does not know (or written
 * without its calling code) shows as it is, without a flag: never a wrong
 * one.
 *
 * **Accessibility**: the flag is a picture for the eye; the country's
 * name is read before the number.
 *
 * @summary A phone number with its country's flag.
 */
function PhoneNumber({ value, link = true, className }: PhoneNumberProps) {
  const messages = useGoGoUIMessages()
  const parsed = parseInternational(value)
  // The trunk put back: internationalText takes the number as typed at
  // home (« 06… ») and drops it again.
  const shown = parsed
    ? internationalText(
        parsed.country,
        parsed.country.trunk + parsed.national,
      ) || value
    : value
  const name = parsed
    ? new Intl.DisplayNames([messages.intlLocale], { type: 'region' }).of(
        parsed.country.iso,
      )
    : undefined
  const text = (
    <>
      {name && <span className="sr-only">{name} : </span>}
      {shown}
    </>
  )
  return (
    <span
      data-slot="phone-number"
      className={cn('inline-flex items-center gap-2', className)}
    >
      {parsed && <PhoneFlag iso={parsed.country.iso} />}
      {link ? (
        <a
          href={`tel:${value.replaceAll(/[^\d+]/g, '')}`}
          className="tabular-nums underline-offset-4 hover:underline"
        >
          {text}
        </a>
      ) : (
        <span className="tabular-nums">{text}</span>
      )}
    </span>
  )
}

export { PhoneNumber }
export type { PhoneNumberProps }
