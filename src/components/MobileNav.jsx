import { useEffect, useRef, useState } from 'react'
import Progress from './Progress.jsx'
import TocList from './TocList.jsx'

// Mobile-only bottom bar that opens a section drawer (hidden at 1024px+ by CSS).
export default function MobileNav({ active }) {
  const [open, setOpen] = useState(false)
  const openButton = useRef(null)
  const closeButton = useRef(null)

  function close() {
    setOpen(false)
    openButton.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    closeButton.current?.focus()
    const onKey = (event) => event.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        ref={openButton}
        type="button"
        className="mobile-bar"
        aria-expanded={open}
        aria-controls="section-drawer"
        onClick={() => setOpen(true)}
      >
        <Progress active={active} />
        <span className="mobile-bar-open">Sections ▴</span>
      </button>

      {open && (
        <div className="drawer-backdrop" onClick={close}>
          <div
            id="section-drawer"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Sections"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-head">
              <span className="drawer-title">Sections</span>
              <button ref={closeButton} type="button" className="icon-btn" aria-label="Close sections" onClick={close}>
                ✕
              </button>
            </div>
            <nav aria-label="Sections">
              <TocList active={active} onNavigate={() => setOpen(false)} />
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
