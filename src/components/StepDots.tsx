const LABELS = ['Dress the Owl', 'Ink & Parchment', 'Seal & Dispatch'] as const

type Props = {
  step: 1 | 2 | 3
  onJump?: (step: 1 | 2 | 3) => void
}

export default function StepDots({ step, onJump }: Props) {
  return (
    <ol className="step-dots" aria-label="Progress">
      {LABELS.map((label, index) => {
        const number = (index + 1) as 1 | 2 | 3
        const done = number < step
        const current = number === step
        const content = (
          <>
            <span
              className={`step-number ${current ? 'is-current' : ''} ${done ? 'is-done' : ''}`}
              aria-hidden="true"
            >
              {done ? '✦' : number}
            </span>
            <span className={`step-label ${current ? 'is-current' : ''} ${done ? 'is-done' : ''}`}>
              {label}
              {done ? <span className="sr-only"> (completed)</span> : null}
            </span>
          </>
        )

        return (
          <li key={label} aria-current={current ? 'step' : undefined}>
            {done && onJump ? (
              <button
                type="button"
                className="step-dot-btn"
                onClick={() => onJump(number)}
                aria-label={`Go back to ${label}`}
              >
                {content}
              </button>
            ) : (
              <span className="step-dot-static">{content}</span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
