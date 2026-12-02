import { TURN_SECONDS, type GameState } from '../utils/rules.ts'

interface TimerProps {
  status: GameState['status']
  endsAt: number | null
  now: number
}

function Timer({ status, endsAt, now }: TimerProps) {
  const seconds = status === 'finished' ? 0 : endsAt === null ? TURN_SECONDS : Math.max(0, Math.ceil((endsAt - now) / 1000))
  const percent = (seconds / TURN_SECONDS) * 100
  const danger = status === 'playing' && seconds <= 5
  const modifier = status === 'idle' ? ' timer-idle' : danger ? ' timer-danger' : ''

  return (
    <div className={`timer${modifier}`} role="timer">
      <div className="timer-top">
        <span className="stat-label">Tiempo</span>
        <span className="stat-value">{seconds}s</span>
      </div>
      <div className="timer-bar">
        <div className="timer-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default Timer
