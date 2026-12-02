import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '../lib/cn.ts'
import type { PreviewDevice } from './device-toggle.tsx'

// The screen each size stands for, in CSS pixels: the page inside lays
// itself out for that width (two columns on a computer, one on a phone).
const SCREEN_WIDTHS: Record<PreviewDevice, number> = {
  computer: 1280,
  tablet: 768,
  phone: 390,
}

type DevicePreviewProps = {
  device: PreviewDevice
  /** The frame's name, for a screen reader: « Aperçu de la page ». */
  title: string
  /** The window's height on the page, in pixels. */
  height?: number
  /** What the screen shows: drawn inside the frame, at its real width. */
  children: ReactNode
  className?: string
}

/**
 * A page drawn at the real width of a computer, a tablet or a phone, then
 * shrunk to fit its column: its own breakpoints apply, as on that screen,
 * and the whole width shows. The page's styles and theme are copied into
 * the frame once.
 *
 * **Use it for** a live preview beside the settings that change it (a
 * public page, an embedded form). **Not for** an image of a screen.
 *
 * **Compose**: `DeviceToggle` above it chooses `device`.
 *
 * **Key props**: `device`, `title`, `height`, children (React elements,
 * rendered in the frame through a portal: they keep the app's context).
 *
 * **Accessibility**: an iframe named by `title`.
 *
 * @summary A page drawn at a computer's, tablet's or phone's width.
 */
function DevicePreview({
  device,
  title,
  height = 640,
  children,
  className,
}: DevicePreviewProps) {
  // The room the column gives the frame, measured as it changes (a
  // callback ref and its observer, no effect).
  const [room, setRoom] = useState(0)
  const roomRef = useCallback((box: HTMLDivElement | null) => {
    if (!box) return undefined
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setRoom(entry.contentRect.width)
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])
  const [doc, setDoc] = useState<Document | null>(null)
  const frameRef = useCallback((frame: HTMLIFrameElement | null) => {
    if (!frame) {
      setDoc(null)
      return
    }
    const target = frame.contentDocument
    if (!target) return
    target.head.replaceChildren(
      ...Array.from(
        document.querySelectorAll('link[rel="stylesheet"], style'),
      ).map((node) => node.cloneNode(true)),
    )
    // The theme's classes, copied once, before the portal draws.
    target.documentElement.className = document.documentElement.className
    setDoc(target)
  }, [])
  // Shrunk to the column, never enlarged: a phone keeps its real size.
  const width = SCREEN_WIDTHS[device]
  const scale = room > 0 ? Math.min(1, room / width) : 1

  return (
    <div
      ref={roomRef}
      data-slot="device-preview"
      className={cn('flex min-w-0 justify-center', className)}
    >
      <div
        className="relative shrink-0 overflow-hidden rounded-xl bg-surface shadow-md ring-1 ring-line"
        style={{ width: width * scale, height }}
      >
        <iframe
          ref={frameRef}
          title={title}
          // Drawn at the screen's real size, then shrunk from its top left
          // corner: the page scrolls inside as on that screen.
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width,
            height: height / scale,
            transform: `scale(${scale})`,
          }}
        />
      </div>
      {doc && createPortal(children, doc.body)}
    </div>
  )
}

export { DevicePreview }
export type { DevicePreviewProps }
