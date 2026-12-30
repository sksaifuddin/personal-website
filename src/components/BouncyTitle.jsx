// Splits a title into letters so each one can pop in and wiggle on its own.
export default function BouncyTitle({ text }) {
  let index = 0
  return (
    <h1 aria-label={text} style={{ '--count': text.replaceAll(' ', '').length - 1 }}>
      {text.split(' ').map((word, w) => (
        <span className="word" aria-hidden="true" key={w}>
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
