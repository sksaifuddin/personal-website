import { profile } from './profile.js'

export default function App() {
  return (
    <main>
      <h1>{profile.name}</h1>
      {profile.intro.map(({ text, aside, rest }) => (
        <p key={text}>
          {text} {aside && <span className="aside">{aside}</span>}
          {rest}
        </p>
      ))}
      <p className="note">{profile.note}</p>
    </main>
  )
}
