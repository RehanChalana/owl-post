export type WizardStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

const GROUPS = [
  {
    label: 'Decorate',
    steps: [
      { n: 1, label: 'Owl' },
      { n: 2, label: 'Paper' },
      { n: 3, label: 'Envelope' },
      { n: 4, label: 'Seal' },
    ],
  },
  {
    label: 'Write',
    steps: [
      { n: 5, label: 'Handwriting' },
      { n: 6, label: 'Letter' },
      { n: 7, label: 'Soundtrack' },
    ],
  },
  {
    label: 'Send',
    steps: [{ n: 8, label: 'Seal & send' }],
  },
] as const

type Props = {
  step: WizardStep
  onJump?: (step: WizardStep) => void
}

export default function StepDots({ step, onJump }: Props) {
  return (
    <nav className="step-dots" aria-label="Progress">
      {GROUPS.map((group) => (
        <div className="step-group" key={group.label}>
          <span className="step-group-label">{group.label}</span>
          <ol className="step-group-list">
            {group.steps.map((item) => {
              const done = item.n < step
              const current = item.n === step
              const content = (
                <>
                  <span
                    className={`step-number ${current ? 'is-current' : ''} ${done ? 'is-done' : ''}`}
                    aria-hidden="true"
                  >
                    {done ? '✦' : item.n}
                  </span>
                  <span className={`step-label ${current ? 'is-current' : ''} ${done ? 'is-done' : ''}`}>
                    {item.label}
                    {done ? <span className="sr-only"> (completed)</span> : null}
                  </span>
                </>
              )

              return (
                <li key={item.n} aria-current={current ? 'step' : undefined}>
                  {done && onJump ? (
                    <button
                      type="button"
                      className="step-dot-btn"
                      onClick={() => onJump(item.n)}
                      aria-label={`Go back to ${item.label}`}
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
        </div>
      ))}
    </nav>
  )
}
