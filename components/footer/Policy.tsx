'use client'

import { useRef, type ReactNode } from 'react'

type PolicyProps = { label: string; title: string; children: ReactNode }

export function Policy({ label, title, children }: PolicyProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const close = () => dialog.current!.close()

  // Focus would go to the button at the end and open the text already scrolled.
  function open() {
    dialog.current!.showModal()
    heading.current!.focus()
  }

  return (
    <>
      <button type="button" onClick={open}>
        {label}
      </button>
      {/* The inner box covers the dialog, so a click on the dialog itself is on the backdrop. */}
      <dialog
        ref={dialog}
        className="policy"
        aria-label={title}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div>
          <h2 ref={heading} tabIndex={-1}>
            {title}
          </h2>
          {children}
          <button type="button" className="btn" onClick={close}>
            Chiudi
          </button>
        </div>
      </dialog>
    </>
  )
}
