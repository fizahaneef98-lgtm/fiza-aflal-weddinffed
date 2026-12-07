// Names in the handwritten font. Great Vibes draws its capital "A" like a small
// letter, so a word-initial "A" is set in Dancing Script, where it reads clearly.
export default function ScriptName({ text }) {
  return text.split(/(\bA)/).map((part, i) =>
    part === 'A' ? <span key={i} className="cap-a">A</span> : part,
  )
}
