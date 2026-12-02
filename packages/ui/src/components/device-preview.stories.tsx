import { useState } from 'react'

import preview from '#.storybook/preview'

import { DevicePreview } from './device-preview.tsx'
import { DeviceToggle } from './device-toggle.tsx'
import type { PreviewDevice } from './device-toggle.tsx'

const meta = preview.meta({
  title: 'Mise en page/DevicePreview',
  component: DevicePreview,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/**
 * A page drawn at the width of the screen chosen: two columns on a
 * computer, one on a phone, shrunk to fit.
 */
export const Basic = meta.story({
  render: function Render() {
    const [device, setDevice] = useState<PreviewDevice>('computer')
    return (
      <div className="flex max-w-3xl flex-col gap-4">
        <DeviceToggle value={device} onValueChange={setDevice} />
        <DevicePreview device={device} title="Aperçu de la page" height={420}>
          <main className="grid min-h-screen gap-6 bg-surface p-8 text-fg md:grid-cols-2">
            <section className="flex flex-col gap-2">
              <h1 className="text-3xl font-medium">Domaine des Lys</h1>
              <p className="text-fg-muted">
                Un domaine au cœur des vignes, pour 150 invités.
              </p>
            </section>
            <section className="rounded-2xl bg-card p-6 shadow-sm">
              À partir de 6 500 € le week-end.
            </section>
          </main>
        </DevicePreview>
      </div>
    )
  },
})
