const LABELS = ['Decorate', 'Write', 'Send'] as const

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
        const content = (
          <>
            <span className={`step-number ${number === step ? 'is-current' : ''}`} aria-hidden="true">
              {done ? '✓' : number}
            </span>
            <span className={number === step ? 'step-label is-current' : 'step-label'}>
              {label}
              {done ? <span className="sr-only"> (completed)</span> : null}
            </span>
          </>
        )

        return (
          <li key={label} aria-current={number === step ? 'step' : undefined}>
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
              content
            )}
          </li>
        )
      })}
    </ol>
  )
}
