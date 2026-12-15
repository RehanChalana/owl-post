import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type {
  EnvelopeId,
  HandwritingId,
  MusicId,
  OwlId,
  SealId,
  ThemeId,
} from '../../shared/constants'
import {
  ENVELOPE_IDS,
  HANDWRITING_IDS,
  LIMITS,
  MUSIC_IDS,
  NOTE_DEFAULTS,
  OWL_IDS,
  SEAL_IDS,
  THEME_IDS,
} from '../../shared/constants'
import Envelope from '../components/Envelope'
import Letter from '../components/Letter'
import { CornerFlourish, OwlPostmark, QuillInkwell } from '../components/Ornaments'
import Owl from '../components/Owl'
import StepDots from '../components/StepDots'
import WaxSeal from '../components/WaxSeal'
import { createNote } from '../lib/api'
import type { CreatedNote } from '../lib/api'
import {
  getPlayingTrack,
  playOwlHootVoice,
  playSealBreakSound,
  stopMusic,
  subscribeAudio,
  toggleMusic,
} from '../lib/audio'
import {
  ENVELOPES,
  HANDWRITINGS,
  MUSICS,
  OWLS,
  SEALS,
  THEMES,
  handwritingById,
  musicById,
  owlById,
  sealById,
  themeById,
  themeStyle,
} from '../lib/themes'

type Step = 1 | 2 | 3
type Status = 'idle' | 'sending' | 'sent'

const DRAFT_KEY = 'owl-post-draft-v2'

const STARTER_PROMPTS = [
  'I lit a candle by the window tonight and found myself thinking of you.\n\nTell me everything when next we meet by the fire.',
  'A small charm for your week ahead: may your tea stay warm, your pockets stay full of good surprises, and your evenings stay unhurried.',
  'Meet me at dusk where the lantern light meets the cobbles. I have a story that could not wait until morning.',
  'Thank you for being the sort of friend who makes even an ordinary Tuesday feel like a little bit of magic.',
]

type Draft = {
  themeId: ThemeId
  owlId: OwlId
  sealId: SealId
  handwritingId: HandwritingId
  envelopeId: EnvelopeId
  musicId: MusicId
  message: string
  senderName: string
  recipientName: string
}

function pickEnum<T extends string>(val: unknown, allowed: readonly T[], fallback: T): T {
  return typeof val === 'string' && allowed.includes(val as T) ? (val as T) : fallback
}

function loadDraft(): Draft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Draft>
    return {
      themeId: pickEnum(parsed.themeId, THEME_IDS, NOTE_DEFAULTS.theme),
      owlId: pickEnum(parsed.owlId, OWL_IDS, NOTE_DEFAULTS.owl),
      sealId: pickEnum(parsed.sealId, SEAL_IDS, NOTE_DEFAULTS.seal),
      handwritingId: pickEnum(parsed.handwritingId, HANDWRITING_IDS, NOTE_DEFAULTS.handwriting),
      envelopeId: pickEnum(parsed.envelopeId, ENVELOPE_IDS, NOTE_DEFAULTS.envelope),
      musicId: pickEnum(parsed.musicId, MUSIC_IDS, NOTE_DEFAULTS.music),
      message: typeof parsed.message === 'string' ? parsed.message : '',
      senderName: typeof parsed.senderName === 'string' ? parsed.senderName : '',
      recipientName: typeof parsed.recipientName === 'string' ? parsed.recipientName : '',
    }
  } catch {
    return null
  }
}

export default function Compose() {
  const [initialDraft] = useState(loadDraft)
  const [step, setStep] = useState<Step>(1)
  const [themeId, setThemeId] = useState<ThemeId>(initialDraft?.themeId ?? NOTE_DEFAULTS.theme)
  const [owlId, setOwlId] = useState<OwlId>(initialDraft?.owlId ?? NOTE_DEFAULTS.owl)
  const [sealId, setSealId] = useState<SealId>(initialDraft?.sealId ?? NOTE_DEFAULTS.seal)
  const [handwritingId, setHandwritingId] = useState<HandwritingId>(
    initialDraft?.handwritingId ?? NOTE_DEFAULTS.handwriting,
  )
  const [envelopeId, setEnvelopeId] = useState<EnvelopeId>(
    initialDraft?.envelopeId ?? NOTE_DEFAULTS.envelope,
  )
  const [musicId, setMusicId] = useState<MusicId>(initialDraft?.musicId ?? NOTE_DEFAULTS.music)
  const [message, setMessage] = useState(initialDraft?.message ?? '')
  const [senderName, setSenderName] = useState(initialDraft?.senderName ?? '')
  const [recipientName, setRecipientName] = useState(initialDraft?.recipientName ?? '')
  const [promptIndex, setPromptIndex] = useState(0)
  const [playingTrack, setPlayingTrack] = useState<MusicId | null>(getPlayingTrack)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [created, setCreated] = useState<CreatedNote | null>(null)
  const [copied, setCopied] = useState(false)
  const [showRestored, setShowRestored] = useState(
    Boolean(initialDraft?.message.trim() || initialDraft?.senderName.trim()),
  )
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const mountedRef = useRef(false)

  const theme = themeById(themeId)
  const selectedOwl = owlById(owlId)
  const selectedSeal = sealById(sealId)
  const selectedHw = handwritingById(handwritingId)
  const selectedMusic = musicById(musicId)
  const trimmed = message.trim()
  const canWhisperPrompt = !trimmed || STARTER_PROMPTS.includes(message)
  const [expiryLabel] = useState(() =>
    new Date(Date.now() + LIMITS.ttlDays * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  )

  useEffect(() => {
    const unsub = subscribeAudio(() => setPlayingTrack(getPlayingTrack()))
    return () => {
      unsub()
      stopMusic()
    }
  }, [])

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      return
    }
    headingRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [step])

  useEffect(() => {
    if (status === 'sent') {
      try {
        window.localStorage.removeItem(DRAFT_KEY)
      } catch {
        // Storage unavailable; the letter itself is already sealed.
      }
      return
    }
    const timer = window.setTimeout(() => {
      try {
        if (message.trim() || senderName.trim() || recipientName.trim()) {
          window.localStorage.setItem(
            DRAFT_KEY,
            JSON.stringify({
              themeId,
              owlId,
              sealId,
              handwritingId,
              envelopeId,
              musicId,
              message,
              senderName,
              recipientName,
            }),
          )
        } else {
          window.localStorage.removeItem(DRAFT_KEY)
        }
      } catch {
        // Storage unavailable; drafting continues in memory.
      }
    }, 400)
    return () => window.clearTimeout(timer)
  }, [
    themeId,
    owlId,
    sealId,
    handwritingId,
    envelopeId,
    musicId,
    message,
    senderName,
    recipientName,
    status,
  ])

  function whisperPrompt() {
    if (!canWhisperPrompt) return
    const next = STARTER_PROMPTS[promptIndex % STARTER_PROMPTS.length]
    setMessage(next)
    setPromptIndex((i) => i + 1)
  }

  function handleSelectOwl(id: OwlId) {
    setOwlId(id)
    playOwlHootVoice(id)
  }

  function handleSelectMusic(id: MusicId) {
    setMusicId(id)
    if (id === 'none') {
      stopMusic()
    } else if (playingTrack) {
      toggleMusic(id)
    }
  }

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
        seal: sealId,
        handwriting: handwritingId,
        envelope: envelopeId,
        music: musicId,
      })
      if (musicId !== 'none') {
        playSealBreakSound()
      }
      setCreated(note)
      setStatus('sent')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'The owl could not reach the Owlery. Check your connection and try again.',
      )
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
    stopMusic()
    setStep(1)
    setThemeId(NOTE_DEFAULTS.theme)
    setOwlId(NOTE_DEFAULTS.owl)
    setSealId(NOTE_DEFAULTS.seal)
    setHandwritingId(NOTE_DEFAULTS.handwriting)
    setEnvelopeId(NOTE_DEFAULTS.envelope)
    setMusicId(NOTE_DEFAULTS.music)
    setMessage('')
    setSenderName('')
    setRecipientName('')
    setStatus('idle')
    setError('')
    setCreated(null)
    setCopied(false)
    setShowRestored(false)
    try {
      window.localStorage.removeItem(DRAFT_KEY)
    } catch {
      // Storage unavailable; nothing else to clean up.
    }
  }

  return (
    <div className="app-shell" style={themeStyle(theme, sealId)}>
      <div className="ambient-motes" aria-hidden="true">
        <span className="mote mote-1" />
        <span className="mote mote-2" />
        <span className="mote mote-3" />
        <span className="mote mote-4" />
        <span className="mote mote-5" />
      </div>

      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="brand">
            <Owl pose={owlId} className="brand-owl" />
            <span>
              <strong>Owl Post</strong>
              <small>dispatched by enchanted owl</small>
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {playingTrack ? (
              <button
                type="button"
                className="pill pill-interactive"
                onClick={stopMusic}
                aria-label="Stop music preview"
              >
                <span className="pill-star" aria-hidden="true">
                  ♫
                </span>{' '}
                {musicById(playingTrack).name} · Stop
              </button>
            ) : null}
            <span className="pill">
              <span className="pill-star" aria-hidden="true">
                ✦
              </span>{' '}
              vanishes in {LIMITS.ttlDays} days
            </span>
          </div>
        </header>

        <StepDots step={step} onJump={created ? undefined : (next) => setStep(next)} />

        {showRestored && step !== 3 && (
          <div className="panel mt-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3" role="status">
            <p className="hint">Your unfinished parchment was kept safe on this desk.</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowRestored(false)}>
              Dismiss
            </button>
          </div>
        )}

        {step === 1 && (
          <section className="page-enter mt-8" aria-labelledby="step-1-title">
            <h1 id="step-1-title" className="title" ref={headingRef} tabIndex={-1}>
              Dress your owl, envelope &amp; wax seal
            </h1>
            <p className="subtitle">
              Pick the atmosphere, your owl courier, the envelope fold, and the wax crest that seals it.
            </p>
            <p className="hint mt-2">
              You will receive a secret unlisted link to send anywhere — no sign-in required.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div>
                <h2 className="section-title mt-0">1. Atmosphere &amp; paper</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {THEMES.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={option.id === themeId}
                      onClick={() => setThemeId(option.id)}
                      className="theme-card"
                      style={themeStyle(option, sealId)}
                    >
                      <span className="theme-swatch" aria-hidden="true">
                        <span className="swatch-star swatch-star-1">✦</span>
                        <span className="swatch-star swatch-star-2">✦</span>
                        <span className="swatch-paper">
                          <span className="swatch-paper-crest">✦</span>
                          <span className="swatch-line" />
                          <span className="swatch-line is-mid" />
                          <span className="swatch-line is-short" />
                          <span className="swatch-wax" />
                        </span>
                        <Owl pose={owlId} className="swatch-owl" />
                      </span>
                      <span className="theme-copy">
                        <span className="theme-heading">
                          <strong>{option.name}</strong>
                          <em>{option.subtitle}</em>
                        </span>
                        <span className="theme-desc">{option.description}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <h2 className="section-title">2. Choose your owl courier</h2>
                <p className="hint mb-3">Tap an owl to hear their hoot and pick your companion.</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {OWLS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={option.id === owlId}
                      onClick={() => handleSelectOwl(option.id)}
                      className="owl-choice"
                      style={themeStyle(theme, sealId)}
                    >
                      <Owl pose={option.id} className="owl-choice-art" />
                      <strong className="owl-choice-name">{option.name}</strong>
                      <span className="owl-choice-pose">{option.species}</span>
                      <span className="owl-choice-tag">{option.tagline}</span>
                    </button>
                  ))}
                </div>

                <h2 className="section-title">3. Envelope style</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {ENVELOPES.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={option.id === envelopeId}
                      onClick={() => setEnvelopeId(option.id)}
                      className="custom-choice"
                    >
                      <span className={`mini-env mini-env-${option.id}`} aria-hidden="true" />
                      <span className="custom-choice-copy">
                        <strong>{option.name}</strong>
                        <span>{option.description}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <h2 className="section-title">4. Wax seal crest</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {SEALS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={option.id === sealId}
                      onClick={() => setSealId(option.id)}
                      className="seal-choice"
                    >
                      <WaxSeal seal={option.id} size="md" />
                      <strong>{option.name}</strong>
                      <span>{option.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              <aside className="panel panel-ornate p-5 lg:sticky lg:top-6">
                <CornerFlourish position="tl" className="panel-corner is-tl" />
                <CornerFlourish position="tr" className="panel-corner is-tr" />
                <h2 className="section-title mt-0">Ready at the Owlery</h2>
                <Envelope
                  owl={owlId}
                  seal={sealId}
                  envelope={envelopeId}
                  phase="closed"
                  recipientName={recipientName}
                  className="envelope-sm mx-auto mt-6"
                  compact
                />
                <div className="sample-letter mt-6" style={themeStyle(theme, sealId)}>
                  <p className="sample-to">Dear friend,</p>
                  <p
                    style={{
                      fontFamily: selectedHw.fontFamily,
                      ...(selectedHw.emeraldInk ? { color: 'var(--ink-emerald, #1c5d41)' } : {}),
                    }}
                  >
                    Meet me by the clocktower when the moon rises. I saved you a treacle tart and a warm
                    seat by the fire.
                  </p>
                  <p className="sample-from">— R</p>
                </div>
                <p className="hint mt-4">
                  <strong className="font-semibold text-[color:var(--bg-ink)]">{selectedOwl.name}</strong> ·{' '}
                  {selectedSeal.name} seal · {theme.name}
                </p>
              </aside>
            </div>

            <div className="wizard-nav">
              <span />
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                Take up your quill
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="page-enter mt-8" aria-labelledby="step-2-title">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 id="step-2-title" className="title" ref={headingRef} tabIndex={-1}>
                  Ink, Handwriting &amp; Soundtrack
                </h1>
                <p className="subtitle">
                  Choose your quill hand, compose your letter, and set the mood for when the seal breaks.
                </p>
              </div>
              <QuillInkwell className="hidden h-20 w-20 sm:block" />
            </div>

            <h2 className="section-title">Handwriting style</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HANDWRITINGS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={option.id === handwritingId}
                  onClick={() => setHandwritingId(option.id)}
                  className="font-choice"
                >
                  <span
                    className="font-choice-sample"
                    style={{
                      fontFamily: option.fontFamily,
                      color: option.emeraldInk ? '#4dc48c' : undefined,
                    }}
                  >
                    {option.sample}
                  </span>
                  <strong>{option.name}</strong>
                  <span>{option.description}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="panel panel-ornate p-5 sm:p-7">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label className="field-label mb-0" htmlFor="message">
                    <span>Your letter</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {canWhisperPrompt && (
                      <button
                        type="button"
                        className="spark-btn"
                        onClick={whisperPrompt}
                        title="Fill with a sample starter line"
                      >
                        ✦ Whisper an opener
                      </button>
                    )}
                    <span className="counter-inline">
                      {message.length}/{LIMITS.message}
                    </span>
                  </div>
                </div>
                <textarea
                  id="message"
                  className="field min-h-[13rem] resize-y"
                  maxLength={LIMITS.message}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Dear friend,&#10;&#10;I lit a candle tonight and thought of you..."
                />

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="field-label" htmlFor="recipient">
                    <span>Addressed to (optional)</span>
                    <input
                      id="recipient"
                      className="field"
                      maxLength={LIMITS.name}
                      value={recipientName}
                      onChange={(event) => setRecipientName(event.target.value)}
                      placeholder="Luna"
                    />
                  </label>
                  <label className="field-label" htmlFor="sender">
                    <span>Signed by (optional)</span>
                    <input
                      id="sender"
                      className="field"
                      maxLength={LIMITS.name}
                      value={senderName}
                      onChange={(event) => setSenderName(event.target.value)}
                      placeholder="Arthur"
                    />
                  </label>
                </div>
                <p className="hint mt-3">Plain text only. Line breaks and spacing are faithfully kept.</p>
              </div>

              <div className="lg:sticky lg:top-6">
                <p className="section-title mt-0">Parchment preview</p>
                <Letter
                  message={trimmed || 'Your words will appear here, inked onto enchanted parchment.'}
                  recipientName={recipientName.trim() || null}
                  senderName={senderName.trim() || null}
                  theme={themeId}
                  handwriting={handwritingId}
                  compact
                />
              </div>
            </div>

            <h2 className="section-title">Enchanted music &amp; ambience</h2>
            <p className="hint mb-3">
              Plays automatically when your recipient breaks the wax seal. Tap Listen to preview.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {MUSICS.map((option) => {
                const isSelected = option.id === musicId
                const isPlaying = playingTrack === option.id
                return (
                  <div
                    key={option.id}
                    className={`music-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectMusic(option.id)}
                      className="music-select-btn"
                    >
                      <span className="music-icon" aria-hidden="true">
                        {option.id === 'none' ? '◌' : '♫'}
                      </span>
                      <strong>{option.name}</strong>
                      <span>{option.description}</span>
                    </button>
                    {option.id !== 'none' ? (
                      <button
                        type="button"
                        className={`music-preview-btn ${isPlaying ? 'is-playing' : ''}`}
                        onClick={() => {
                          setMusicId(option.id)
                          toggleMusic(option.id)
                        }}
                      >
                        {isPlaying ? '■ Stop' : '▶ Listen'}
                      </button>
                    ) : null}
                  </div>
                )
              })}
            </div>

            <div className="wizard-nav">
              <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                Back to Owlery
              </button>
              {!trimmed ? <span className="hint">Write a few words to seal your letter</span> : <span />}
              <button
                type="button"
                className="btn btn-primary"
                disabled={!trimmed}
                onClick={() => setStep(3)}
              >
                Inspect &amp; Seal
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="page-enter mt-8" aria-labelledby="step-3-title">
            <h1 id="step-3-title" className="title" ref={headingRef} tabIndex={-1}>
              {created ? 'Wax sealed & dispatched' : 'One last look before sealing'}
            </h1>
            <p className="subtitle">
              {created
                ? recipientName.trim()
                  ? `Pass this secret link to ${recipientName.trim()} so ${selectedOwl.name} can deliver it.`
                  : `Pass this secret link along so ${selectedOwl.name} can deliver it.`
                : recipientName.trim()
                  ? `Addressed to ${recipientName.trim()}, carried by ${selectedOwl.name}.`
                  : `Carried by ${selectedOwl.name} in ${theme.name} stationery.`}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="mb-8 mt-6 flex justify-center">
                  <Envelope
                    owl={owlId}
                    seal={sealId}
                    envelope={envelopeId}
                    phase="closed"
                    recipientName={recipientName.trim() || null}
                    className="envelope-sm"
                    compact
                  />
                </div>
                <Letter
                  message={trimmed}
                  recipientName={recipientName.trim() || null}
                  senderName={senderName.trim() || null}
                  theme={themeId}
                  handwriting={handwritingId}
                />
              </div>

              <aside className="panel panel-ornate self-start p-5 sm:p-6">
                <CornerFlourish position="tl" className="panel-corner is-tl" />
                <CornerFlourish position="tr" className="panel-corner is-tr" />

                {!created ? (
                  <>
                    <div className="mb-3 flex items-center gap-3">
                      <WaxSeal seal={sealId} size="sm" />
                      <h2 className="section-title m-0">Ready to dispatch?</h2>
                    </div>
                    <p className="hint">
                      Dressed with <strong className="text-[color:var(--bg-ink)]">{selectedSeal.name}</strong> wax,{' '}
                      <strong className="text-[color:var(--bg-ink)]">{selectedHw.name}</strong> script, and{' '}
                      <strong className="text-[color:var(--bg-ink)]">{selectedMusic.name}</strong>.
                    </p>
                    <p className="hint mt-3 font-semibold text-[color:var(--bg-ink)]">
                      Once pressed, the wax cannot be undone or edited. The letter vanishes into starlight on{' '}
                      {expiryLabel}.
                    </p>
                    {error ? <p className="error">{error}</p> : null}
                    <button
                      type="button"
                      className="btn btn-primary mt-5 w-full"
                      disabled={status === 'sending'}
                      onClick={seal}
                    >
                      {status === 'sending' ? 'Pressing the wax seal…' : 'Press the wax seal'}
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
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h2 className="section-title m-0">Your owl is away</h2>
                      <OwlPostmark className="h-14 w-14 text-[color:var(--accent)]" label="DISPATCHED" />
                    </div>
                    <p className="hint text-[color:var(--bg-ink)]">{selectedOwl.dispatchedLine}</p>
                    <p className="hint mt-2">Send this enchanted link to the person it is for.</p>
                    {error ? (
                      <p className="error" role="alert">
                        {error}
                      </p>
                    ) : null}
                    <input
                      className="field mt-4"
                      readOnly
                      value={created.url}
                      onFocus={(event) => event.target.select()}
                      aria-label="Share link"
                    />
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <button type="button" className="btn btn-primary flex-1" onClick={copyLink}>
                        {copied ? '✦ Copied' : 'Copy link'}
                      </button>
                      <button type="button" className="btn btn-ghost flex-1" onClick={shareLink}>
                        Share
                      </button>
                    </div>
                    <p className="hint mt-4">
                      This letter flies away on{' '}
                      {new Date(created.expiresAt).toLocaleDateString(undefined, {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      .
                    </p>
                    <button type="button" className="btn btn-ghost mt-3 w-full" onClick={startOver}>
                      Write another letter
                    </button>
                  </>
                )}
              </aside>
            </div>
          </section>
        )}

        <footer className="site-footer">
          Private Owlery · Unlisted links · No account · Letters vanish after {LIMITS.ttlDays} days.
        </footer>
      </main>
    </div>
  )
}
