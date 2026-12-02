import { useEffect, useRef } from 'react'

interface IntroModalProps {
  onClose: () => void
}

function IntroModal({ onClose }: IntroModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
  }, [])

  return (
    <dialog ref={dialogRef} className="modal" onClose={onClose} aria-labelledby="intro-title">
      <h2 id="intro-title">Cómo se juega</h2>
      <ul>
        <li>Encadena palabras: cada una empieza con la última letra de la anterior.</li>
        <li>La primera palabra es libre</li>
        <li>No se puede repetir ninguna palabra.</li>
        <li>
          Tenés <strong>15 segundos</strong> por palabra; cada palabra válida reinicia el reloj.
        </li>
        <li>Cada letra suma 1 punto.</li>
        <li>Si el tiempo llega a 0, termina la partida.</li>
      </ul>
      <button className="button" type="button" onClick={() => dialogRef.current?.close()}>
        ¡A jugar!
      </button>
    </dialog>
  )
}

export default IntroModal
