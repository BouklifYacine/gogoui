import type { ReactElement, ReactNode } from 'react'
import { useRender } from '@base-ui/react/use-render'

import { cn } from '../lib/cn.ts'
import { buttonVariants } from '../components/button.tsx'

type NavStepProps = {
  /** A router link to render instead of a button. */
  render?: ReactElement
  onClick?: () => void
  /** What it does, for a screen reader when the children are an icon. */
  label?: string
  variant?: 'ghost' | 'outline'
  size?: 'icon-sm' | 'sm'
  className?: string
  /** Marks it as a `button` slot, so a `ButtonGroup` joins its corners. */
  grouped?: boolean
  children: ReactNode
}

/**
 * One step of a navigation (an arrow, « Aujourd'hui »): a router link when
 * `render` is given, a button otherwise. Shared by PeriodNav and WeekStrip.
 */
function NavStep({
  render,
  onClick,
  label,
  variant = 'ghost',
  size = 'icon-sm',
  className,
  grouped = false,
  children,
}: NavStepProps) {
  const slot = grouped ? { 'data-slot': 'button' } : {}
  const content = (
    <>
      {children}
      {label && <span className="sr-only">{label}</span>}
    </>
  )
  const element = useRender({
    defaultTagName: 'button',
    render,
    props: render
      ? {
          ...slot,
          className: cn(buttonVariants({ variant, size }), className),
          children: content,
        }
      : {
          ...slot,
          type: 'button',
          onClick,
          className: cn(buttonVariants({ variant, size }), className),
          children: content,
        },
  })
  return element
}

export { NavStep }
