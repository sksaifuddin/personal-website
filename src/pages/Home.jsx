import BouncyTitle from '../components/BouncyTitle.jsx'
import ducreux from '../assets/ducreux.jpg'
import { Link } from '../router.jsx'

export default function Home({ profile }) {
  const [before, after] = profile.note.split('//')
  return (
    <>
      <BouncyTitle text={profile.name} />
      {profile.intro.map(({ text, aside, rest, flag }, i) => (
        <p className="rise" style={{ '--i': i }} key={text}>
          {text}
          {aside && <> <span className="aside">{aside}</span></>}
          {rest}
          {flag && <>{'\u00a0'}<span className="flag">{flag}</span></>}
        </p>
      ))}
      <p className="note rise" style={{ '--i': profile.intro.length + 1 }}>
        {before}
        <span className="slashes">//</span>
        {after}
        <span className="cursor" aria-hidden="true">_</span>
      </p>
      <p className="rise" style={{ '--i': profile.intro.length + 2 }}>
        <Link className="jump" to="/reading">
          {profile.reading.teaser} <span aria-hidden="true">→</span>
        </Link>
      </p>
      <figure className="meme rise" style={{ '--i': profile.intro.length + 3 }}>
        <img src={ducreux} alt={profile.meme.alt} width="598" height="760" />
        <figcaption>
          <span>{profile.meme.top}</span>
          <span>{profile.meme.bottom}</span>
        </figcaption>
      </figure>
    </>
  )
}
