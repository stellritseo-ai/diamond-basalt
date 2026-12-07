import { useEffect, useId, useRef, useState } from 'react'

export interface TabItem {
  title: string
  content: React.ReactNode
}

interface DiviTabsProps {
  tabs: TabItem[]
  label: string
}

export function DiviTabs({ tabs, label }: DiviTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cleanups: (() => void)[] = []
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return
      const onBeforeMatch = () => setActiveIndex(idx)
      panel.addEventListener('beforematch', onBeforeMatch)
      cleanups.push(() => panel.removeEventListener('beforematch', onBeforeMatch))
    })
    return () => cleanups.forEach((fn) => fn())
  }, [tabs.length])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = tabs.length - 1

    if (nextIdx !== null) {
      e.preventDefault()
      setActiveIndex(nextIdx)
      tabRefs.current[nextIdx]?.focus()
    }
  }

  return (
    <div className="modern-tabs">
      <div className="modern-tabs__list" role="tablist" aria-label={label}>
        {tabs.map((tab, idx) => {
          const selected = idx === activeIndex
          return (
            <button
              key={tab.title}
              ref={(el) => {
                tabRefs.current[idx] = el
              }}
              type="button"
              role="tab"
              className="modern-tabs__tab"
              id={`${baseId}-tab-${idx}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.title}
            </button>
          )
        })}
      </div>

      <div>
        {tabs.map((tab, idx) => {
          const selected = idx === activeIndex
          return (
            <div
              key={tab.title}
              ref={(el) => {
                panelRefs.current[idx] = el
              }}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${idx}`}
              tabIndex={selected ? 0 : undefined}
              hidden={selected ? undefined : ('until-found' as unknown as boolean)}
            >
              <div className="modern-tabs__panel-inner">{tab.content}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
