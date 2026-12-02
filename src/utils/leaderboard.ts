export interface ScoreEntry {
  score: number
  words: number
}

const KEY = 'palabras-encadenadas:leaderboard'
const LIMIT = 10

export function loadScores(): ScoreEntry[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed)
      ? parsed.filter(
          (entry): entry is ScoreEntry =>
            typeof entry?.score === 'number' && typeof entry?.words === 'number',
        )
      : []
  } catch {
    return []
  }
}

export function saveScore(entry: ScoreEntry): ScoreEntry[] {
  const scores = [...loadScores(), entry].sort((a, b) => b.score - a.score).slice(0, LIMIT)
  try {
    localStorage.setItem(KEY, JSON.stringify(scores))
  } catch {
    // Sin storage (modo privado o cuota llena) la partida igual termina bien.
  }
  return scores
}
