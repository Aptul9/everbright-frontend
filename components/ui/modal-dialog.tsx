'use client'

import { type ComponentProps, useLayoutEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type ModalDialogProps = Omit<ComponentProps<'dialog'>, 'onClose' | 'onCancel'> & {
  onClose: () => void
}

// Native modal <dialog>, open for as long as it is mounted: the page behind is inert, focus moves in and
// goes back to the opener, Esc and the back gesture close it. Esc goes through onClose, so the caller's
// exit transition still plays before the unmount closes the dialog.
export function ModalDialog({ onClose, className, children, ...props }: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      {...props}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // close fires a task later: one queued by an earlier cleanup lands on a dialog that is open again
      onClose={(e) => {
        if (!e.currentTarget.open) onClose()
      }}
      className={cn(
        'm-0 size-full max-h-none max-w-none border-0 p-0 text-inherit overscroll-contain backdrop:bg-transparent',
        className
      )}
    >
      {children}
    </dialog>
  )
}
