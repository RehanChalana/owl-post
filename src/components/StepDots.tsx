const LABELS = ['Decorate', 'Write', 'Send'] as const

export default function StepDots({ step }: { step: 1 | 2 | 3 }) {
  return (
    <ol className="step-dots" aria-label="Progress">
      {LABELS.map((label, index) => {
        const number = (index + 1) as 1 | 2 | 3
        return (
          <li key={label} aria-current={number === step ? 'step' : undefined}>
            <span className={`step-number ${number === step ? 'is-current' : ''}`}>{number}</span>
            <span className={number === step ? 'step-label is-current' : 'step-label'}>{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
