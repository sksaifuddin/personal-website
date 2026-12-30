import BouncyTitle from '../components/BouncyTitle.jsx'

// The reading list: one index card per article, newest first, each with a bookmark.
export default function Reading({ profile }) {
  const list = profile.reading
  const total = list.items.length
  const number = (n) => `no. ${String(n).padStart(3, '0')}`

  return (
    <>
      <BouncyTitle text={list.title} />
      <p>{list.blurb}</p>
      <ol className="shelf">
        {list.items.map((item, i) => (
          <li key={item.url}>
            <a className="card" href={item.url} target="_blank" rel="noreferrer">
              <span className="ribbon" aria-hidden="true" />
              <span className="card-meta">{number(total - i)} · saved {item.saved}</span>
              <span className="card-title">{item.title}</span>
              <span className="card-byline">{item.author} · {item.year}</span>
              <span className="card-note">{item.note}</span>
              <span className="card-go">
                read it <span aria-hidden="true">↗</span>
              </span>
            </a>
          </li>
        ))}
        <li className="card card-empty">
          <span className="card-meta">{number(total + 1)}</span>
          <span className="card-note">
            {list.next}
            <span className="cursor" aria-hidden="true">_</span>
          </span>
        </li>
      </ol>
    </>
  )
}
