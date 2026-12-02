import type { ReactNode } from 'react'

/**
 * [what, its value], or [what, its value, its icon]: « Date souhaitée »,
 * « samedi 12 juin 2027 ». With an icon, the icon stands for the word.
 */
type DetailsListRow = [string, ReactNode] | [string, ReactNode, ReactNode]

type DetailsListProps = {
  rows: DetailsListRow[]
}

/**
 * A record's labels and values.
 *
 * **Use it for** what a record holds: date, guests, budget, contact.
 * **Not for** values to edit in place (`SettingValueRow`).
 *
 * **Where**: in a card or a `TitledSection`.
 *
 * **Key props**: `rows` (`[label, value][]`). Side by side when its block is
 * wide, stacked when narrow. A row given a third item, an icon, shows the
 * icon in place of its label, centred on the value's first line (a
 * client's e-mail, phone, partner): the label stays for a screen reader
 * and on hover.
 *
 * **Accessibility**: a description list (`dl`).
 *
 * @summary A record's labels and values.
 */
function DetailsList({ rows }: DetailsListProps) {
  return (
    <div data-slot="details-list" className="@container">
      <dl className="divide-y divide-line">
        {rows.map(([term, value, icon]) =>
          icon ? (
            <div
              key={term}
              className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              {/* One line tall, the icon centred in it: on the value's first
                  line, a long value wrapping under it. */}
              <dt
                title={term}
                className="flex h-[1lh] items-center text-fg-subtle [&_svg]:size-5"
              >
                <span aria-hidden="true" className="contents">
                  {icon}
                </span>
                <span className="sr-only">{term}</span>
              </dt>
              <dd className="min-w-0 break-words text-fg">{value}</dd>
            </div>
          ) : (
            <div
              key={term}
              className="grid gap-x-6 gap-y-0.5 py-2 first:pt-0 last:pb-0 @sm:grid-cols-[10rem_minmax(0,1fr)]"
            >
              <dt className="text-fg-muted">{term}</dt>
              <dd className="min-w-0 break-words text-fg">{value}</dd>
            </div>
          ),
        )}
      </dl>
    </div>
  )
}

export { DetailsList }
export type { DetailsListProps, DetailsListRow }
