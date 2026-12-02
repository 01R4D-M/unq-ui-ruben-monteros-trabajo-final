interface GameOverProps {
  score: number
  words: number
  onRestart: () => void
}

function GameOver({ score, words, onRestart }: GameOverProps) {
  return (
    <div className="game-over" role="status">
      <h2>¡Se terminó el tiempo!</h2>
      <p className="game-over-score">{score} puntos</p>
      <p>
        {words === 1 ? '1 palabra encadenada' : `${words} palabras encadenadas`}
      </p>
      <button className="button" type="button" onClick={onRestart}>
        Jugar de nuevo
      </button>
    </div>
  )
}

export default GameOver
