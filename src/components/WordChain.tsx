interface WordChainProps {
  words: string[]
}

function WordChain({ words }: WordChainProps) {
  if (words.length === 0) {
    return <p className="chain-empty">Todavía no hay palabras. La primera puede ser cualquiera.</p>
  }

  return (
    <ol className="chain" aria-label="Cadena de palabras válidas">
      {words.map((word) => (
        <li className="chip" key={word}>
          {word}
        </li>
      ))}
    </ol>
  )
}

export default WordChain
