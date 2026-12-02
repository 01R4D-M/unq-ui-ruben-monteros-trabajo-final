import { useEffect, useRef, useState, type FormEvent } from 'react'
import { wordExists } from './api/words.ts'
import GameOver from './components/GameOver.tsx'
import IntroModal from './components/IntroModal.tsx'
import Leaderboard from './components/Leaderboard.tsx'
import Timer from './components/Timer.tsx'
import WordChain from './components/WordChain.tsx'
import { loadScores, saveScore } from './utils/leaderboard.ts'
import { playTurn } from './utils/playTurn.ts'
import { initialGame, nextLetter, RULE_MESSAGES, tick, type GameState } from './utils/rules.ts'

const INTRO_KEY = 'palabras-encadenadas:intro-vista'

function introAlreadySeen() {
  try {
    return localStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

function App() {
  const [showIntro, setShowIntro] = useState(() => !introAlreadySeen())
  const [game, setGame] = useState<GameState>(initialGame)
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const [scores, setScores] = useState(loadScores)
  const inputRef = useRef<HTMLInputElement>(null)
  const saved = useRef(false)

  useEffect(() => {
    if (game.status !== 'playing') return
    const id = setInterval(() => {
      const time = Date.now()
      setNow(time)
      setGame((current) => tick(current, time))
    }, 200)
    return () => clearInterval(id)
  }, [game.status])

  useEffect(() => {
    if (!showIntro && !loading && game.status !== 'finished') inputRef.current?.focus()
  }, [loading, game.status, showIntro])

  useEffect(() => {
    if (game.status !== 'finished' || saved.current) return
    saved.current = true
    setScores(saveScore({ score: game.score, words: game.words.length }))
  }, [game.status, game.score, game.words.length])

  const hint = game.words.length > 0 ? nextLetter(game.words[game.words.length - 1]) : null

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const time = Date.now()
    setLoading(true)
    setError(null)
    try {
      const result = await playTurn(game, input, wordExists, time)
      if (!result.ok) {
        setError(RULE_MESSAGES[result.error])
        return
      }
      setNow(time)
      setInput('')
      setGame((current) => (current.status === 'finished' ? current : result.state))
    } catch {
      setError('No se pudo validar la palabra. Intentá de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  function closeIntro() {
    setShowIntro(false)
    try {
      localStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Sin storage solo vuelve a aparecer la próxima vez.
    }
  }

  function restart() {
    saved.current = false
    setGame(initialGame)
    setInput('')
    setError(null)
    setNow(Date.now())
  }

  return (
    <main className="app">
      <h1>Palabras Encadenadas</h1>

      <section className="board">
        <div className="stats">
          <p className="stat">
            <span className="stat-label">Puntaje</span>
            <span className="stat-value">{game.score}</span>
          </p>
          <p className="stat">
            <span className="stat-label">Palabras</span>
            <span className="stat-value">{game.words.length}</span>
          </p>
          <Timer status={game.status} endsAt={game.turnEndsAt} now={now} />
        </div>

        <WordChain words={game.words} />

        {game.status === 'finished' ? (
          <GameOver score={game.score} words={game.words.length} onRestart={restart} />
        ) : (
          <form className="form" onSubmit={handleSubmit} autoComplete="off">
            <label className="form-label" htmlFor="word">
              {hint ? (
                <>
                  Siguiente palabra (empieza con <strong>{hint}</strong>)
                </>
              ) : (
                'Primera palabra'
              )}
            </label>
            <div className="form-row">
              <input
                id="word"
                ref={inputRef}
                className="input"
                value={input}
                onChange={(event) => {
                  setInput(event.target.value)
                  setError(null)
                }}
                placeholder={hint ? `${hint}...` : 'cualquier palabra'}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                disabled={loading}
              />
              <button className="button" type="submit" disabled={loading}>
                {loading ? 'Validando…' : 'Enviar'}
              </button>
            </div>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
          </form>
        )}
      </section>

      <Leaderboard scores={scores} />

      {showIntro && <IntroModal onClose={closeIntro} />}
    </main>
  )
}

export default App
