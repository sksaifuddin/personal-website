import { profile } from './profile.js'

export default function App() {
  return (
    <main>
      <h1>{profile.name}</h1>
      {profile.intro.map(({ text, aside }) => (
        <p key={text}>
          {text} {aside && <span className="aside">{aside}</span>}
        </p>
      ))}
      <p className="note">{profile.note}</p>
    </main>
  )
}
