import { useState } from 'react'

import preview from '#.storybook/preview'

import { Button } from './button.tsx'
import { UnsavedChangesDialog } from './unsaved-changes-dialog.tsx'

const meta = preview.meta({
  title: 'Confirmations/UnsavedChangesDialog',
  component: UnsavedChangesDialog,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** Leaving a quote with changes not saved: stay, or leave and lose them. */
export const Basic = meta.story({
  render: function Render() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Retour aux devis
        </Button>
        <UnsavedChangesDialog
          open={open}
          onStay={() => setOpen(false)}
          onLeave={() => setOpen(false)}
        />
      </>
    )
  },
})
