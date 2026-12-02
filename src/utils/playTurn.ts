import { wordExists } from '../api/words.ts'
import { addWord, chainError, score, type GameState, type RuleError } from './rules.ts'

export type TurnResult =
  | { ok: true; state: GameState; points: number }
  | { ok: false; error: RuleError }

export async function playTurn(
  state: GameState,
  input: string,
  exists: (word: string) => Promise<boolean> = wordExists,
  now: number = Date.now(),
): Promise<TurnResult> {
  const error = state.status === 'finished' ? 'gameOver' : chainError(state.words, input)
  if (error) return { ok: false, error }
  if (!(await exists(input.trim()))) return { ok: false, error: 'notFound' }
  return { ok: true, state: addWord(state, input, now), points: score(input) }
}
