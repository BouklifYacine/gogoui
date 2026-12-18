import type { ReactElement } from 'react'
import type { Icon } from '@phosphor-icons/react'

import { DropdownMenuItem } from '../components/dropdown-menu.tsx'

export type RowAction = {
  label: string
  icon?: Icon
  /** Deletes or stops something: shown last, apart, in red. */
  destructive?: boolean
  /** Called when the line is chosen; leave out for a link (`href`, `render`). */
  onSelect?: () => void
  disabled?: boolean
  /** Makes the line a real link (`mailto:`, `tel:`, a page): `<a href>`. */
  href?: string
  /**
   * The element to render instead of the line's button, Base UI style: a
   * router link, `render: <Link to="/clients/12" />`. Wins over `href`.
   */
  render?: ReactElement
}

/** One line of a row's « … » menu. */
export function RowActionItem({ action }: { action: RowAction }) {
  const ActionIcon = action.icon
  return (
    <DropdownMenuItem
      disabled={action.disabled}
      onClick={action.onSelect}
      render={
        action.render ?? (action.href ? <a href={action.href} /> : undefined)
      }
      variant={action.destructive ? 'destructive' : 'default'}
      className="gap-3"
    >
      {ActionIcon && (
        <ActionIcon aria-hidden="true" className="size-4 shrink-0" />
      )}
      {action.label}
    </DropdownMenuItem>
  )
}
