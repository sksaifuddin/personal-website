import { useEffect, useState } from 'react'

// A very small router: real URLs, no library. Add pages in the `pages` map in App.jsx.
export function usePath() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return path.replace(/\/+$/, '') || '/'
}

export function Link({ to, onClick, ...props }) {
  function go(event) {
    onClick?.(event)
    // Leave new-tab clicks and the like to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (to !== window.location.pathname) window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return <a href={to} onClick={go} {...props} />
}
