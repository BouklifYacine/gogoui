import {
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
} from '@phosphor-icons/react'

import { useGoGoUIMessages } from '../i18n/messages-context.ts'
import type { GoGoUIMessages } from '../i18n/messages.ts'
import { ToggleGroup, ToggleGroupItem } from './toggle-group.tsx'

/** The screens a preview can take. */
type PreviewDevice = 'computer' | 'tablet' | 'phone'

/** The words DeviceToggle writes, to change on one only. */
type DeviceToggleLabels = Partial<
  Pick<
    GoGoUIMessages,
    'previewSize' | 'previewComputer' | 'previewTablet' | 'previewPhone'
  >
>

type DeviceToggleProps = {
  value: PreviewDevice
  onValueChange: (device: PreviewDevice) => void
  className?: string
  labels?: DeviceToggleLabels
}

/**
 * The size of a preview: computer, tablet or phone, as a segmented
 * control. It changes how the preview is drawn, not what it holds, so a
 * toggle group rather than tabs with no panel behind them.
 *
 * **Use it for** choosing `DevicePreview`'s screen.
 *
 * **Key props**: `value` + `onValueChange`, `labels`.
 *
 * **Accessibility**: a toggle group named « Taille de l'aperçu »; on a
 * phone each choice shows its icon alone, its word still read.
 *
 * @summary Computer, tablet or phone, for a preview.
 */
function DeviceToggle({
  value,
  onValueChange,
  className,
  labels,
}: DeviceToggleProps) {
  const messages = useGoGoUIMessages(labels)
  const devices = [
    {
      value: 'computer',
      icon: <DesktopIcon aria-hidden="true" />,
      label: messages.previewComputer,
    },
    {
      value: 'tablet',
      icon: <DeviceTabletIcon aria-hidden="true" />,
      label: messages.previewTablet,
    },
    {
      value: 'phone',
      icon: <DeviceMobileIcon aria-hidden="true" />,
      label: messages.previewPhone,
    },
  ] as const
  return (
    <ToggleGroup
      aria-label={messages.previewSize}
      value={[value]}
      // One size is always on: pressing the current one keeps it.
      onValueChange={(next) => {
        const device = next[0] as PreviewDevice | undefined
        if (device) {
          onValueChange(device)
        }
      }}
      className={className}
    >
      {devices.map((device) => (
        <ToggleGroupItem key={device.value} value={device.value}>
          {device.icon}
          {/* Its icon alone on a phone: three words do not fit a line. */}
          <span className="max-md:sr-only">{device.label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { DeviceToggle }
export type { DeviceToggleProps, DeviceToggleLabels, PreviewDevice }
