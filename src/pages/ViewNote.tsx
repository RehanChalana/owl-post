import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { MusicId } from '../../shared/constants'
import { LIMITS, NOTE_DEFAULTS } from '../../shared/constants'
import type { Note } from '../../shared/types'
import Envelope from '../components/Envelope'
import Letter from '../components/Letter'
import { CornerFlourish } from '../components/Ornaments'
import Owl from '../components/Owl'
import {
  getPlayingTrack,
  playArrivalWind,
  playSealBreakSound,
  startMusic,
  stopArrivalWind,
  stopMusic,
  subscribeAudio,
  toggleMusic,
} from '../lib/audio'
import { downloadLetterPng } from '../lib/letterExport'
import { downloadLetterPdf } from '../lib/letterPdf'
import {
  THEME_ARRIVALS,
  musicById,
  owlById,
  sealById,
  themeById,
  themeStyle,
} from '../lib/themes'

type LoadState = 'loading' | 'ready' | 'missing' | 'error'
type Phase = 'arriving' | 'closed' | 'opening' | 'open'

export default function ViewNote() {
  const { id } = useParams<{ id: string }>()
  const [state, setState] = useState<LoadState>(id ? 'loading' : 'missing')
  const [note, setNote] = useState<Note | null>(null)
  const [phase, setPhase] = useState<Phase>('closed')
  const [arrivalCaption, setArrivalCaption] = useState(-1)
  const [attempt, setAttempt] = useState(0)
  const [playingTrack, setPlayingTrack] = useState<MusicId | null>(getPlayingTrack)
  const [exportState, setExportState] = useState<'idle' | 'pdf' | 'png' | 'error'>('idle')
  const letterRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const unsub = subscribeAudio(() => setPlayingTrack(getPlayingTrack()))
    return () => {
      unsub()
      stopMusic()
    }
  }, [])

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
        const track = data.music ?? NOTE_DEFAULTS.music
        if (track !== 'none') startMusic(track)
        setNote(data)
        setState('ready')
        setArrivalCaption(-1)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setPhase(reduced ? 'closed' : 'arriving')
      })
      .catch((error: unknown) => {
        if ((error as Error).name === 'AbortError') return
        setState('error')
      })

    return () => controller.abort()
  }, [id, attempt])

  useEffect(() => {
    if (phase !== 'arriving') return
    playArrivalWind(7000)
    const first = window.setTimeout(() => setArrivalCaption(0), 500)
    const second = window.setTimeout(() => setArrivalCaption(1), 3800)
    const third = window.setTimeout(() => setArrivalCaption(2), 7100)
    const done = window.setTimeout(() => setPhase('closed'), 10400)
    return () => {
      window.clearTimeout(first)
      window.clearTimeout(second)
      window.clearTimeout(third)
      window.clearTimeout(done)
      stopArrivalWind()
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'opening') return
    const timer = window.setTimeout(() => setPhase('open'), 720)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'open') letterRef.current?.focus({ preventScroll: true })
  }, [phase])

  function retry() {
    setPhase('closed')
    setState('loading')
    setAttempt((value) => value + 1)
  }

  function letterArtworkOptions() {
    if (!note) return null
    return {
      message: note.message,
      recipientName: note.recipientName,
      senderName: note.senderName,
      theme: note.theme,
      handwriting: note.handwriting ?? NOTE_DEFAULTS.handwriting,
    }
  }

  async function downloadPdf() {
    const options = letterArtworkOptions()
    if (!options) return
    setExportState('pdf')
    try {
      await downloadLetterPdf(options)
      setExportState('idle')
    } catch {
      setExportState('error')
    }
  }

  async function downloadPng() {
    const options = letterArtworkOptions()
    if (!options) return
    setExportState('png')
    try {
      await downloadLetterPng(options)
      setExportState('idle')
    } catch {
      setExportState('error')
    }
  }

  function openLetter() {
    const track = note?.music ?? NOTE_DEFAULTS.music
    if (track !== 'none') {
      playSealBreakSound()
      startMusic(track)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('open')
      return
    }
    setPhase('opening')
  }

  const theme = themeById(note?.theme ?? NOTE_DEFAULTS.theme)
  const courier = owlById(note?.owl ?? NOTE_DEFAULTS.owl)
  const noteMusic = note?.music ?? NOTE_DEFAULTS.music
  const musicMeta = musicById(noteMusic)
  const arrival = THEME_ARRIVALS[theme.id]
  const seal = sealById(note?.seal ?? NOTE_DEFAULTS.seal)

  return (
    <div className="app-shell" style={themeStyle(theme, note?.seal ?? NOTE_DEFAULTS.seal)}>
      <div className="ambient-motes" aria-hidden="true">
        <span className="mote mote-1" />
        <span className="mote mote-2" />
        <span className="mote mote-3" />
        <span className="mote mote-4" />
        <span className="mote mote-5" />
      </div>

      <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 py-8 sm:py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="brand">
            <Owl pose={note?.owl ?? 'perched'} className="brand-owl" />
            <span>
              <strong>Owl Post</strong>
              <small>dispatched by enchanted owl</small>
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {note && noteMusic !== 'none' && phase !== 'arriving' ? (
              <button
                type="button"
                className="pill pill-interactive"
                onClick={() => toggleMusic(noteMusic)}
              >
                <span className="pill-star" aria-hidden="true">
                  ♫
                </span>{' '}
                {playingTrack === noteMusic ? `${musicMeta.name} · Pause` : `Play ${musicMeta.name}`}
              </button>
            ) : null}
            {note ? (
              <span className="pill">
                <span className="pill-star" aria-hidden="true">
                  ✦
                </span>{' '}
                carried by {courier.name}
              </span>
            ) : null}
          </div>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          {state === 'loading' && (
            <div className="reveal-stage text-center" aria-live="polite">
              <Envelope owl="flying" phase="closed" />
              <p className="hint mt-10">Listening for wings in the night…</p>
            </div>
          )}

          {state === 'missing' && (
            <div className="panel panel-ornate page-enter max-w-md p-8 text-center">
              <CornerFlourish position="tl" className="panel-corner is-tl" />
              <CornerFlourish position="tr" className="panel-corner is-tr" />
              <Owl pose="sleepy" className="mx-auto w-36" title="Bramble, a sleepy owl" />
              <h1 className="title mt-4 text-2xl">This letter has flown away</h1>
              <p className="hint mt-2">
                The parchment may have vanished after thirty days, or this link never carried an owl.
              </p>
              <Link to="/" className="btn btn-primary mt-6">
                Send your own owl
              </Link>
            </div>
          )}

          {state === 'error' && (
            <div className="panel panel-ornate page-enter max-w-md p-8 text-center">
              <CornerFlourish position="tl" className="panel-corner is-tl" />
              <CornerFlourish position="tr" className="panel-corner is-tr" />
              <Owl pose="sleepy" className="mx-auto w-36" title="Bramble, a sleepy owl" />
              <h1 className="title mt-4 text-2xl">The owl got lost in the fog</h1>
              <p className="hint mt-2">Something went wrong along the flight path. Try calling the owl again.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-primary" onClick={retry}>
                  Call the owl again
                </button>
                <Link to="/" className="btn btn-ghost">
                  Return to Owlery
                </Link>
              </div>
            </div>
          )}

          {state === 'ready' && note && phase === 'arriving' && (
            <div className={`arrival-stage arrival-${arrival.variant}`} aria-live="polite">
              <p className="sr-only">An owl is arriving with your letter.</p>
              <div className="arrival-scene" aria-hidden="true">
                <div className="arrival-trail">
                  {Array.from({ length: 32 }, (_, index) => (
                    <span key={index} className="arrival-particle" />
                  ))}
                </div>
                <div className="arrival-flyer">
                  <Envelope
                    owl={note.owl}
                    seal={note.seal ?? NOTE_DEFAULTS.seal}
                    envelope={note.envelope ?? NOTE_DEFAULTS.envelope}
                    phase="closed"
                    recipientName={note.recipientName}
                  />
                </div>
              </div>
              <p key={arrivalCaption} className="arrival-caption">
                {arrivalCaption >= 0
                  ? arrival.captions[arrivalCaption]
                      .replace('{owl}', courier.name)
                      .replace('{wax}', seal.description.toLowerCase())
                  : '\u00A0'}
              </p>
              <button
                type="button"
                className="btn btn-ghost btn-sm arrival-skip"
                onClick={() => setPhase('closed')}
              >
                Skip ahead
              </button>
            </div>
          )}

          {state === 'ready' && note && phase !== 'open' && phase !== 'arriving' && (
            <div className="reveal-stage page-enter text-center">
              <p className="sr-only" aria-live="polite">
                {phase === 'opening' ? 'Breaking the wax seal and opening your letter' : ''}
              </p>
              <Envelope
                owl={note.owl}
                seal={note.seal ?? NOTE_DEFAULTS.seal}
                envelope={note.envelope ?? NOTE_DEFAULTS.envelope}
                phase={phase}
                recipientName={note.recipientName}
                quote={courier.quote}
                onOpen={phase === 'closed' ? openLetter : undefined}
              />
              <h1 className="title page-enter mt-10 text-2xl sm:text-3xl">
                {note.recipientName
                  ? note.senderName
                    ? `An owl post for ${note.recipientName}, from ${note.senderName}`
                    : `An owl post for ${note.recipientName}`
                  : 'An owl has arrived for you'}
              </h1>
              <p className="hint mt-2">
                {courier.name} waits by the window
                {noteMusic !== 'none' ? ` · With ${musicMeta.name}` : ''}. Sealed until{' '}
                {new Date(note.expiresAt).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
                .
              </p>
              {phase === 'closed' ? (
                <button type="button" className="btn btn-primary mt-6" onClick={openLetter}>
                  Break the wax seal
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-ghost mt-6"
                  onClick={() => setPhase('open')}
                >
                  Skip animation
                </button>
              )}
            </div>
          )}

          {state === 'ready' && note && phase === 'open' && (
            <div className="letter-reveal w-full outline-none" ref={letterRef} tabIndex={-1}>
              <h2 className="sr-only">Your letter</h2>
              <p className="sr-only" aria-live="polite">
                Letter opened
              </p>
              <div
                className="letter-keepsake"
                role="img"
                aria-label="The open envelope your letter arrived in"
              >
                <Envelope
                  owl={note.owl}
                  seal={null}
                  envelope={note.envelope ?? NOTE_DEFAULTS.envelope}
                  phase="open"
                  recipientName={note.recipientName}
                  className="envelope-keepsake"
                  compact
                />
              </div>
              <Letter
                message={note.message}
                recipientName={note.recipientName}
                senderName={note.senderName}
                theme={note.theme}
                handwriting={note.handwriting ?? NOTE_DEFAULTS.handwriting}
              />
              <p className="hint mt-5 text-center">
                Delivered by {courier.name} · Vanishes into starlight on{' '}
                {new Date(note.expiresAt).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
                .
              </p>
              {exportState === 'error' ? (
                <p className="error mx-auto mt-5 max-w-sm text-center" role="alert">
                  Could not prepare the letter file. Try again.
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={exportState === 'pdf' || exportState === 'png'}
                  onClick={downloadPdf}
                >
                  {exportState === 'pdf' ? 'Preparing PDF…' : 'Download PDF'}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={exportState === 'pdf' || exportState === 'png'}
                  onClick={downloadPng}
                >
                  {exportState === 'png' ? 'Preparing PNG…' : 'Download PNG'}
                </button>
                <Link to="/" className="btn btn-ghost">
                  Send an owl back
                </Link>
              </div>
            </div>
          )}
        </div>

        <footer className="site-footer">
          Private Owlery · Unlisted link · Deleted after {LIMITS.ttlDays} days.
        </footer>
      </main>
    </div>
  )
}
