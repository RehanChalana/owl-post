import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LIMITS } from '../../shared/constants'
import type { Note } from '../../shared/types'
import Envelope from '../components/Envelope'
import Letter from '../components/Letter'
import Owl from '../components/Owl'
import { themeById, themeStyle } from '../lib/themes'

type LoadState = 'loading' | 'ready' | 'missing' | 'error'
type Phase = 'closed' | 'opening' | 'open'

export default function ViewNote() {
  const { id } = useParams<{ id: string }>()
  const [state, setState] = useState<LoadState>(id ? 'loading' : 'missing')
  const [note, setNote] = useState<Note | null>(null)
  const [phase, setPhase] = useState<Phase>('closed')
  const [attempt, setAttempt] = useState(0)
  const letterRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    fetch(`/api/notes/${id}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) {
          setState('missing')
          return
        }
        if (!response.ok) throw new Error('Could not load the letter.')
        const data = (await response.json()) as Note
        setNote(data)
        setState('ready')
      })
      .catch((error: unknown) => {
        if ((error as Error).name === 'AbortError') return
        setState('error')
      })

    return () => controller.abort()
  }, [id, attempt])

  useEffect(() => {
    if (phase !== 'opening') return
    const timer = window.setTimeout(() => setPhase('open'), 950)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'open') letterRef.current?.focus({ preventScroll: true })
  }, [phase])

  function retry() {
    setState('loading')
    setAttempt((value) => value + 1)
  }

  function openLetter() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('open')
      return
    }
    setPhase('opening')
  }

  const theme = themeById(note?.theme ?? 'midnight')

  return (
    <div className="app-shell" style={themeStyle(theme)}>
      <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 py-8 sm:py-12">
        <header className="flex items-center justify-between gap-4">
          <Link to="/" className="brand">
            <Owl pose={note?.owl ?? 'perched'} className="brand-owl" />
            <span>
              <strong>Owl Post</strong>
              <small>a private letter, delivered by owl</small>
            </span>
          </Link>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          {state === 'loading' && (
            <div className="reveal-stage text-center" aria-live="polite">
              <Envelope owl="perched" phase="closed" />
              <p className="hint mt-8">A letter is on its way…</p>
            </div>
          )}

          {state === 'missing' && (
            <div className="panel page-enter max-w-md p-8 text-center">
              <Owl pose="sleepy" className="mx-auto w-28" title="A sleepy owl" />
              <h1 className="title mt-4 text-2xl">This letter has flown away</h1>
              <p className="hint mt-2">
                The link may have expired, or it never carried a letter at all.
              </p>
              <Link to="/" className="btn btn-primary mt-6">
                Send your own
              </Link>
            </div>
          )}

          {state === 'error' && (
            <div className="panel page-enter max-w-md p-8 text-center">
              <Owl pose="sleepy" className="mx-auto w-28" title="A sleepy owl" />
              <h1 className="title mt-4 text-2xl">The owl got lost</h1>
              <p className="hint mt-2">Something went wrong on the way here. Try the link again.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-primary" onClick={retry}>
                  Try again
                </button>
                <Link to="/" className="btn btn-ghost">
                  Go home
                </Link>
              </div>
            </div>
          )}

          {state === 'ready' && note && phase !== 'open' && (
            <div className="reveal-stage text-center">
              <p className="sr-only" aria-live="polite">
                {phase === 'opening' ? 'Opening your letter' : ''}
              </p>
              <Envelope owl={note.owl} phase={phase} onOpen={phase === 'closed' ? openLetter : undefined} />
              <h1 className="title page-enter mt-10 text-2xl">
                {note.recipientName
                  ? note.senderName
                    ? `An owl post for ${note.recipientName}, from ${note.senderName}`
                    : `An owl post for ${note.recipientName}`
                  : 'You have an owl post'}
              </h1>
              <p className="hint mt-2">
                Sealed until{' '}
                {new Date(note.expiresAt).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
                . Open it while the owl waits.
              </p>
              {phase === 'closed' ? (
                <button type="button" className="btn btn-primary mt-6" onClick={openLetter}>
                  Open the letter
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-ghost mt-6"
                  onClick={() => setPhase('open')}
                >
                  Skip
                </button>
              )}
            </div>
          )}

          {state === 'ready' && note && phase === 'open' && (
            <div className="page-enter w-full outline-none" ref={letterRef} tabIndex={-1}>
              <h2 className="sr-only">Your letter</h2>
              <p className="sr-only" aria-live="polite">
                Letter opened
              </p>
              {note.recipientName ? (
                <p className="mb-3 text-center text-sm tracking-wide text-[color:var(--bg-muted)]">
                  To {note.recipientName}
                </p>
              ) : null}
              <Letter message={note.message} senderName={note.senderName} theme={note.theme} />
              <p className="hint mt-5 text-center">
                This letter flies away on{' '}
                {new Date(note.expiresAt).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
                .
              </p>
              <div className="mt-8 text-center">
                <Link to="/" className="btn btn-ghost">
                  Send your own owl post
                </Link>
              </div>
            </div>
          )}
        </div>

        <footer className="site-footer">
          Private link · No account · Deleted after {LIMITS.ttlDays} days.
        </footer>
      </main>
    </div>
  )
}
