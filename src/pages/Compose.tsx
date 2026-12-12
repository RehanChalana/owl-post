import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { OwlId, ThemeId } from '../../shared/constants'
import { LIMITS } from '../../shared/constants'
import Letter from '../components/Letter'
import Owl from '../components/Owl'
import StepDots from '../components/StepDots'
import { createNote } from '../lib/api'
import type { CreatedNote } from '../lib/api'
import { OWLS, THEMES, themeById, themeStyle } from '../lib/themes'

type Step = 1 | 2 | 3
type Status = 'idle' | 'sending' | 'sent'

export default function Compose() {
  const [step, setStep] = useState<Step>(1)
  const [themeId, setThemeId] = useState<ThemeId>('midnight')
  const [owlId, setOwlId] = useState<OwlId>('perched')
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [created, setCreated] = useState<CreatedNote | null>(null)
  const [copied, setCopied] = useState(false)

  const theme = themeById(themeId)
  const trimmed = message.trim()

  async function seal() {
    setStatus('sending')
    setError('')
    try {
      const note = await createNote({
        message,
        senderName: senderName.trim() || undefined,
        recipientName: recipientName.trim() || undefined,
        theme: themeId,
        owl: owlId,
      })
      setCreated(note)
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not seal the letter.')
      setStatus('idle')
    }
  }

  async function copyLink() {
    if (!created) return
    try {
      await navigator.clipboard.writeText(created.url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Copy failed. Select the link and copy it manually.')
    }
  }

  async function shareLink() {
    if (!created) return
    if (!navigator.share) {
      await copyLink()
      return
    }
    try {
      await navigator.share({ title: 'An owl post for you', url: created.url })
    } catch {
      // The share sheet was dismissed.
    }
  }

  function startOver() {
    setStep(1)
    setMessage('')
    setSenderName('')
    setRecipientName('')
    setStatus('idle')
    setError('')
    setCreated(null)
    setCopied(false)
  }

  return (
    <div className="app-shell" style={themeStyle(theme)}>
      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="brand">
            <Owl pose="perched" className="brand-owl" />
            <span>
              <strong>Owl Post</strong>
              <small>a private letter, delivered by owl</small>
            </span>
          </Link>
          <span className="pill">expires in {LIMITS.ttlDays} days</span>
        </header>

        <StepDots step={step} />

        {step === 1 && (
          <section className="page-enter mt-8" aria-labelledby="step-1-title">
            <h1 id="step-1-title" className="title">
              Choose an owl and a paper
            </h1>
            <p className="subtitle">The owl carries it. The paper keeps it.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {THEMES.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={option.id === themeId}
                  onClick={() => setThemeId(option.id)}
                  className="theme-card"
                  style={themeStyle(option)}
                >
                  <span className="theme-swatch" aria-hidden="true">
                    <span className="swatch-paper">
                      <span />
                      <span />
                      <span />
                    </span>
                    <Owl pose={owlId} className="swatch-owl" />
                  </span>
                  <span className="theme-copy">
                    <strong>{option.name}</strong>
                    <span>{option.description}</span>
                  </span>
                </button>
              ))}
            </div>

            <h2 className="section-title">Pick a pose</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {OWLS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={option.id === owlId}
                  onClick={() => setOwlId(option.id)}
                  className="owl-choice"
                  style={themeStyle(theme)}
                >
                  <Owl pose={option.id} className="owl-choice-art" />
                  <span>{option.name}</span>
                </button>
              ))}
            </div>

            <div className="wizard-nav">
              <span />
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                Write the letter
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="page-enter mt-8" aria-labelledby="step-2-title">
            <h1 id="step-2-title" className="title">
              Write the letter
            </h1>
            <p className="subtitle">Short and honest beats long and polished.</p>

            <div className="panel mt-6 p-5 sm:p-7">
              <label className="field-label" htmlFor="message">
                <span>Your message</span>
                <span className="counter">
                  {message.length}/{LIMITS.message}
                </span>
              </label>
              <textarea
                id="message"
                className="field min-h-[12rem] resize-y"
                maxLength={LIMITS.message}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Dear friend,&#10;&#10;I was thinking about you today..."
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="field-label" htmlFor="recipient">
                  <span>Their name (optional)</span>
                  <input
                    id="recipient"
                    className="field"
                    maxLength={LIMITS.name}
                    value={recipientName}
                    onChange={(event) => setRecipientName(event.target.value)}
                    placeholder="Mia"
                  />
                </label>
                <label className="field-label" htmlFor="sender">
                  <span>Your name (optional)</span>
                  <input
                    id="sender"
                    className="field"
                    maxLength={LIMITS.name}
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="Rehan"
                  />
                </label>
              </div>
              <p className="hint mt-3">Plain text only. Line breaks are kept.</p>
            </div>

            <div className="wizard-nav">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                Back
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!trimmed}
                onClick={() => setStep(3)}
              >
                Preview
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="page-enter mt-8" aria-labelledby="step-3-title">
            <h1 id="step-3-title" className="title">
              {created ? 'Sealed and sent' : 'One last look'}
            </h1>
            <p className="subtitle">
              {created
                ? recipientName.trim()
                  ? `Send this private link to ${recipientName.trim()}.`
                  : 'Send this private link to the person it is for.'
                : recipientName.trim()
                  ? `For ${recipientName.trim()}.`
                  : 'A letter, just for them.'}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <Letter
                message={trimmed}
                senderName={senderName.trim() || null}
                theme={themeId}
              />

              <aside className="panel self-start p-5 sm:p-6">
                {!created ? (
                  <>
                    <h2 className="section-title mt-0">Ready to send?</h2>
                    <p className="hint">
                      You will get a private link. Anyone with it can read the letter until it expires.
                    </p>
                    {error ? <p className="error">{error}</p> : null}
                    <button
                      type="button"
                      className="btn btn-primary mt-5 w-full"
                      disabled={status === 'sending'}
                      onClick={seal}
                    >
                      {status === 'sending' ? 'Sealing…' : 'Seal & send'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost mt-3 w-full"
                      onClick={() => setStep(2)}
                    >
                      Back to writing
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="section-title mt-0">Your owl is away</h2>
                    <p className="hint">Send this link to the person it is for.</p>
                    <input
                      className="field mt-4"
                      readOnly
                      value={created.url}
                      onFocus={(event) => event.target.select()}
                      aria-label="Share link"
                    />
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <button type="button" className="btn btn-primary flex-1" onClick={copyLink}>
                        {copied ? 'Copied' : 'Copy link'}
                      </button>
                      <button type="button" className="btn btn-ghost flex-1" onClick={shareLink}>
                        Share
                      </button>
                    </div>
                    <p className="hint mt-4">
                      It flies away on{' '}
                      {new Date(created.expiresAt).toLocaleDateString(undefined, {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      .
                    </p>
                    <button type="button" className="btn btn-ghost mt-3 w-full" onClick={startOver}>
                      Write another
                    </button>
                  </>
                )}
              </aside>
            </div>

          </section>
        )}

        <footer className="site-footer">
          Private links · No account · No public feed · Notes are deleted after {LIMITS.ttlDays} days.
        </footer>
      </main>
    </div>
  )
}
