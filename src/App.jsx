import { profile } from './profile.js'
import ducreux from './assets/ducreux.jpg'

// Splits the name into letters so each one can pop in and wiggle on its own.
function BouncyName({ name }) {
  let index = 0
  return (
    <h1 aria-label={name} style={{ '--count': name.replaceAll(' ', '').length - 1 }}>
      {name.split(' ').map((word) => (
        <span className="word" aria-hidden="true" key={word}>
          {[...word].map((letter, i) => (
            <span className="letter" style={{ '--i': index++ }} key={i}>
              <span>{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default function App() {
  const [before, after] = profile.note.split('//')
  return (
    <main>
      <BouncyName name={profile.name} />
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
      <figure className="meme rise" style={{ '--i': profile.intro.length + 2 }}>
        <img src={ducreux} alt={profile.meme.alt} width="598" height="760" />
        <figcaption>
          <span>{profile.meme.top}</span>
          <span>{profile.meme.bottom}</span>
        </figcaption>
      </figure>
    </main>
  )
}
