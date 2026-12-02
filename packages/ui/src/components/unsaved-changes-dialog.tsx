import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { ConfirmDialog } from './confirm-dialog.tsx'

/** The words UnsavedChangesDialog writes, to change on one only. */
type UnsavedChangesDialogLabels = Partial<
  Pick<
    GoGoUIMessages,
    'unsavedTitle' | 'unsavedDescription' | 'unsavedStay' | 'unsavedLeave'
  >
>

type UnsavedChangesDialogProps = {
  /** True while a navigation waits: the router's blocker is « blocked ». */
  open: boolean
  /** Stay on the page: the router's `reset`. */
  onStay: () => void
  /** Leave and lose the changes: the router's `proceed`. */
  onLeave: () => void
  labels?: UnsavedChangesDialogLabels
}

/**
 * The question asked before leaving a page whose form holds changes not
 * saved yet: « Quitter sans enregistrer ? », stay or leave.
 *
 * **Use it for** a long form (a quote, terms of sale) left by a link or
 * « back ». Plug it to the router's blocker: TanStack Router's
 * `useBlocker({ withResolver: true })` gives `status`, `reset` and
 * `proceed`. Closing the tab is the browser's own question.
 *
 * **Key props**: `open`, `onStay`, `onLeave`, `labels`.
 *
 * **Accessibility**: an alert dialog; the focus starts on « Rester ».
 *
 * @summary The question before leaving unsaved changes.
 */
function UnsavedChangesDialog({
  open,
  onStay,
  onLeave,
  labels,
}: UnsavedChangesDialogProps) {
  const messages = useGoGoUIMessages(labels)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          onStay()
        }
      }}
      title={messages.unsavedTitle}
      description={messages.unsavedDescription}
      cancelLabel={messages.unsavedStay}
      confirmLabel={messages.unsavedLeave}
      destructive
      onConfirm={onLeave}
    />
  )
}

export { UnsavedChangesDialog }
export type { UnsavedChangesDialogProps, UnsavedChangesDialogLabels }
