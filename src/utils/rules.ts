export const TURN_SECONDS = 15

export type RuleError = 'empty' | 'notFound' | 'alreadyUsed' | 'wrongChain' | 'gameOver'

export const RULE_MESSAGES: Record<RuleError, string> = {
  empty: 'Ingresá una palabra.',
  notFound: 'La palabra no existe.',
  alreadyUsed: 'La palabra ya fue utilizada.',
  wrongChain: 'La palabra no respeta la cadena.',
  gameOver: 'La partida terminó.',
}

export interface GameState {
  status: 'idle' | 'playing' | 'finished'
  words: string[]
  score: number
  turnEndsAt: number | null
}

export const initialGame: GameState = { status: 'idle', words: [], score: 0, turnEndsAt: null }

const normalize = (word: string) => word.trim().toLowerCase()

const key = (word: string) => normalize(word).normalize('NFD').replace(/\p{Diacritic}/gu, '')

const letters = (word: string) => Array.from(key(word))

export const score = (word: string) => Array.from(normalize(word)).length

export const nextLetter = (word: string) => letters(word).at(-1) ?? ''

export function chainError(words: string[], word: string): RuleError | null {
  if (!normalize(word)) return 'empty'
  if (words.some((used) => key(used) === key(word))) return 'alreadyUsed'
  const last = nextLetter(words.at(-1) ?? '')
  if (last && letters(word)[0] !== last) return 'wrongChain'
  return null
}

export function addWord(state: GameState, word: string, now: number): GameState {
  const clean = normalize(word)
  return {
    ...state,
    status: 'playing',
    words: [...state.words, clean],
    score: state.score + score(clean),
    turnEndsAt: now + TURN_SECONDS * 1000,
  }
}

export function finish(state: GameState): GameState {
  return state.status === 'finished' ? state : { ...state, status: 'finished', turnEndsAt: null }
}

export function tick(state: GameState, now: number): GameState {
  return state.status === 'playing' && state.turnEndsAt !== null && now >= state.turnEndsAt
    ? finish(state)
    : state
}
