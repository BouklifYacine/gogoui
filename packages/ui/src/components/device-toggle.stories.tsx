import { useState } from 'react'

import preview from '#.storybook/preview'

import { DeviceToggle } from './device-toggle.tsx'
import type { PreviewDevice } from './device-toggle.tsx'

const meta = preview.meta({
  title: 'Actions/DeviceToggle',
  component: DeviceToggle,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** Icons alone on a phone, their words at a desk. */
export const Basic = meta.story({
  render: function Render() {
    const [device, setDevice] = useState<PreviewDevice>('computer')
    return <DeviceToggle value={device} onValueChange={setDevice} />
  },
})
