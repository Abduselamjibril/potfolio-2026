'use client'

import { useEffect } from 'react'

/**
 * - Every visit (and every reload) starts at the top, on the home section
 * - In-page links (#about, #work…) scroll smoothly without writing a hash into the URL,
 *   so a reload never jumps into the middle of the page
 */
export function ScrollManager() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const id = link.getAttribute('href')!.slice(1)
      e.preventDefault()
      if (!id || id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
