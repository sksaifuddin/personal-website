import { useEffect } from 'react'
import { profile } from './profile.js'
import { usePath } from './router.jsx'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import Reading from './pages/Reading.jsx'
import NotFound from './pages/NotFound.jsx'

// To add a page: make it in src/pages, then list it here. `label` puts it in the menu.
const pages = {
  '/': { label: 'home', Page: Home },
  '/reading': { label: 'reading', Page: Reading, title: 'reading' },
}

const links = [
  ...Object.entries(pages).map(([to, { label }]) => ({ to, label })),
  // The portfolio is a separate app, so this one loads as a new page.
  { to: '/work', label: 'work', external: true },
]

export default function App() {
  const path = usePath()
  const { Page, title } = pages[path] ?? { Page: NotFound, title: 'not found' }

  useEffect(() => {
    document.title = title ? `${title} · Shaik Saifuddin` : 'Shaik Saifuddin'
  }, [title])

  return (
    <>
      <Nav links={links} path={path} />
      <main key={path}>
        <Page profile={profile} />
      </main>
    </>
  )
}
