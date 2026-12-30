import { Link } from '../router.jsx'

export default function Nav({ links, path }) {
  return (
    <nav aria-label="pages">
      {links.map(({ to, label }) => (
        <Link key={to} to={to} aria-current={path === to ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
