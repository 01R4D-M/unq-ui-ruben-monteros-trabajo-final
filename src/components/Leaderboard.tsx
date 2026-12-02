import type { ScoreEntry } from '../utils/leaderboard.ts'

interface LeaderboardProps {
  scores: ScoreEntry[]
}

function Leaderboard({ scores }: LeaderboardProps) {
  return (
    <section className="leaderboard" aria-label="Mejores puntajes">
      <h2>Mejores puntajes</h2>
      {scores.length === 0 ? (
        <p className="chain-empty">Todavía no hay partidas terminadas.</p>
      ) : (
        <ol>
          {scores.map((entry, index) => (
            <li key={`${entry.score}-${entry.words}-${index}`}>
              <span className="rank">{index + 1}</span>
              <span className="lb-score">{entry.score} pts</span>
              <span className="lb-words">
                {entry.words === 1 ? '1 palabra' : `${entry.words} palabras`}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default Leaderboard
