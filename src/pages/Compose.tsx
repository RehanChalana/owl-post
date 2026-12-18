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
import PaperPreview from '../components/PaperPreview'
import StepDots from '../components/StepDots'
import type { WizardStep } from '../components/StepDots'
import WaxSeal from '../components/WaxSeal'
import { DEV_NOTES } from '../../shared/devNotes'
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
  envelopeById,
  handwritingById,
  musicById,
  owlById,
  sealById,
  themeById,
  themeStyle,
} from '../lib/themes'

type Step = 0 | WizardStep
type Status = 'idle' | 'sending' | 'sent'

const DRAFT_KEY = 'owl-post-draft-v2'

const STARTER_PROMPTS = [
  'I lit a candle by the window tonight and found myself thinking of you.\n\nTell me everything when next we meet by the fire.',
  'A small charm for your week ahead: may your tea stay warm, your pockets stay full of good surprises, and your evenings stay unhurried.',
  'Meet me at dusk where the lantern light meets the cobbles. I have a story that could not wait until morning.',
  'Thank you for being the sort of friend who makes even an ordinary Tuesday feel like a little bit of magic.',
]

const SAMPLE_LETTERS: {
  theme: ThemeId
  handwriting: HandwritingId
  owl: OwlId
  recipientName: string
  senderName: string
  message: string
}[] = [
  {
    theme: 'midnight',
    handwriting: 'quill',
    owl: 'perched',
    recipientName: 'Mira',
    senderName: 'Tobias',
    message: `The lamps along the Astronomy Tower are lit early tonight, and the sky has that deep indigo look that always makes me think of our late evenings on the stairs. I hope this finds you well, with a full teapot and a chair near the fire.

I found your old Charms notes tucked inside a book last week. I laughed at the doodle of the very cross cat in the margin, and then I missed you rather a lot. Come by when the term is done — I will save you the window seat and a slice of whatever has been baked that morning.

Until then, keep warm and write back when you can.

Yours, always,`,
  },
  {
    theme: 'parchment',
    handwriting: 'emerald',
    owl: 'sleepy',
    recipientName: 'Master Finch',
    senderName: 'Elias',
    message: `The library was quiet enough to hear the candles breathe this evening. I found the volume you mentioned — the one with the creaking spine and the map folded in the back — and left it on your desk beside the inkwell.

Do take your time with it. Some books prefer to be read slowly, and this one has waited a great while for a careful reader.

Yours in ink,`,
  },
  {
    theme: 'snowfall',
    handwriting: 'cursive',
    owl: 'flying',
    recipientName: 'Lena',
    senderName: 'Wren',
    message: `The first proper snow came down over Hogsmeade last night and turned every lantern into a little gold blur. I thought of your laugh before I thought of my own cold fingers.

I saved you the seat by the frosted window at the tea shop, and a slice of spice cake besides. Come by before the snow settles; the walk is worth it.

Keep warm,`,
  },
  {
    theme: 'hearth',
    handwriting: 'calligraphy',
    owl: 'happy',
    recipientName: 'Clara',
    senderName: 'Nora',
    message: `A proper thank you belongs on good paper, so here is mine at last. The evening you hosted was the warmest thing about an otherwise cold week — the fire, the soup, and your patience with my terrible card tricks.

I have sent a small jar of honey from the market by the orchard, and I promise it is better than my card tricks. I hope it finds a happy place beside your morning toast.

With much affection and a small bow,`,
  },
  {
    theme: 'archive',
    handwriting: 'abbey',
    owl: 'perched',
    recipientName: 'Keeper',
    senderName: 'Alastair',
    message: `The oldest shelf has been whispering again. I found a ledger bound in moss-green cloth, its pages warm as if someone had only just closed it.

The entry you wanted is there — the one about the owl who carried a letter a hundred years before we were born. I have marked the page with a bronze ribbon. Bring the key when you come.

In confidence,`,
  },
  {
    theme: 'dawn',
    handwriting: 'scholar',
    owl: 'flying',
    recipientName: 'Friend',
    senderName: 'Sera',
    message: `The sky over the Owlery turned pink before the first bell rang, and the whole courtyard smelled of rain and fresh bread. I thought of you at the window with your tea, and hoped today would be gentle.

There is a small parcel waiting at the gate for you — nothing grand, only something warm for the walk down the hill. Enjoy it while the light is still soft.

Yours,`,
  },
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
  const [step, setStep] = useState<Step>(0)
  const [furthestStep, setFurthestStep] = useState<Step>(0)
  const [sealChosen, setSealChosen] = useState(false)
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
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false)
  const [sampleCanPrev, setSampleCanPrev] = useState(false)
  const [sampleCanNext, setSampleCanNext] = useState(true)
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const sampleGridRef = useRef<HTMLDivElement | null>(null)
  const mountedRef = useRef(false)

  const theme = themeById(themeId)
  const selectedOwl = owlById(owlId)
  const selectedEnvelope = envelopeById(envelopeId)
  const selectedSeal = sealById(sealId)
  const selectedHw = handwritingById(handwritingId)
  const selectedMusic = musicById(musicId)
  const trimmed = message.trim()
  const canWhisperPrompt = !trimmed || STARTER_PROMPTS.includes(message)
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const showingDispatch = status === 'sending' && !reducedMotion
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

  function updateSampleArrows() {
    const grid = sampleGridRef.current
    if (!grid) return
    const max = grid.scrollWidth - grid.clientWidth
    setSampleCanPrev(grid.scrollLeft > 2)
    setSampleCanNext(grid.scrollLeft < max - 2)
  }

  useEffect(() => {
    const grid = sampleGridRef.current
    if (step !== 0 || !grid) return
    let alive = true
    updateSampleArrows()
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      const max = grid.scrollWidth - grid.clientWidth
      if (max <= 1) return
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1)
      const next = Math.max(0, Math.min(max, grid.scrollLeft + delta))
      if (next === grid.scrollLeft) return
      event.preventDefault()
      grid.scrollLeft = next
    }
    const onResize = () => updateSampleArrows()
    grid.addEventListener('wheel', onWheel, { passive: false })
    grid.addEventListener('scroll', onResize, { passive: true })
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(() => {
      if (alive) updateSampleArrows()
    })
    return () => {
      alive = false
      grid.removeEventListener('wheel', onWheel)
      grid.removeEventListener('scroll', onResize)
      window.removeEventListener('resize', onResize)
    }
  }, [step])

  function scrollSamples(direction: -1 | 1) {
    const grid = sampleGridRef.current
    if (!grid) return
    const card = grid.querySelector<HTMLElement>('.sample-showcase')
    const gap = Number.parseFloat(getComputedStyle(grid).columnGap || getComputedStyle(grid).gap) || 0
    const stepWidth = (card?.offsetWidth ?? grid.clientWidth * 0.85) + gap
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    grid.scrollBy({ left: stepWidth * direction, behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      return
    }
    setMobilePreviewOpen(false)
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

  function goTo(next: Step) {
    setStep(next)
    setFurthestStep((current) => (next > current ? next : current))
  }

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
    if (id === 'none' || (playingTrack && playingTrack !== id)) {
      stopMusic()
    }
  }

  async function seal() {
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const notePromise = createNote({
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
    const motionDone = new Promise<void>((resolve) => {
      if (reduced) resolve()
      else window.setTimeout(resolve, 1600)
    })
    try {
      const [note] = await Promise.all([notePromise, motionDone])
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
    const url = created.url
    let copiedOk = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        copiedOk = true
      }
    } catch {
      // Clipboard API unavailable or denied; fall back below.
    }
    if (!copiedOk) {
      try {
        const field = document.createElement('textarea')
        field.value = url
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.left = '-9999px'
        document.body.appendChild(field)
        field.select()
        copiedOk = document.execCommand('copy')
        field.remove()
      } catch {
        copiedOk = false
      }
    }
    if (copiedOk) {
      setError('')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } else {
      setError('Copy failed. Select the link and copy it manually.')
    }
  }

  async function shareLink() {
    if (!created) return
    const shareData = { title: 'An owl post for you', url: created.url }
    if (typeof navigator.share === 'function') {
      try {
        if (typeof navigator.canShare === 'function' && !navigator.canShare(shareData)) {
          throw new Error('Sharing is unavailable.')
        }
        await navigator.share(shareData)
        return
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        // Desktop browsers often expose share() but cannot open a share target; fall back to copying.
      }
    }
    await copyLink()
  }

  function startOver() {
    stopMusic()
    setStep(0)
    setFurthestStep(0)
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
    setSealChosen(false)
    try {
      window.localStorage.removeItem(DRAFT_KEY)
    } catch {
      // Storage unavailable; nothing else to clean up.
    }
  }

  const previewHasPaper = furthestStep >= 2
  const previewHasEnvelope = furthestStep >= 3
  const previewHasSeal = sealChosen
  const previewHasHandwriting = furthestStep >= 5

  const previewParts = [
    selectedOwl.name,
    ...(previewHasPaper ? [theme.name] : []),
    ...(previewHasEnvelope ? [selectedEnvelope.name] : []),
    ...(previewHasSeal ? [`${selectedSeal.name} seal`] : []),
    ...(previewHasHandwriting ? [selectedHw.name] : []),
  ]

  const renderPreviewDetails = () => (
    <>
      {previewHasEnvelope ? (
        <Envelope
          owl={owlId}
          seal={previewHasSeal ? sealId : null}
          envelope={envelopeId}
          phase="closed"
          recipientName={recipientName}
          className="envelope-sm mx-auto mt-5 sm:mt-6"
          compact
        />
      ) : (
        <Owl pose={owlId} className="preview-owl" />
      )}
      {previewHasPaper ? (
        <div className="mt-5 sm:mt-6">
          <Letter
            message={
              'Dear friend,\n\nMeet me by the clocktower when the moon rises. I saved you a treacle tart and a warm seat by the fire.'
            }
            senderName="R"
            theme={themeId}
            handwriting={previewHasHandwriting ? handwritingId : null}
            compact
          />
        </div>
      ) : null}
    </>
  )

  const renderPreviewCaption = () => (
    <p className="hint mt-4">
      <strong className="font-semibold text-[color:var(--bg-ink)]">{previewParts[0]}</strong>
      {previewParts.slice(1).map((part) => ` · ${part}`).join('')}
    </p>
  )

  const previewAside = (
    <aside className="panel panel-ornate hidden p-5 lg:sticky lg:top-6 lg:block">
      <CornerFlourish position="tl" className="panel-corner is-tl" />
      <CornerFlourish position="tr" className="panel-corner is-tr" />
      <h2 className="section-title mt-0">Your choices so far</h2>
      {renderPreviewDetails()}
      {renderPreviewCaption()}
    </aside>
  )

  const mobilePreview = (
    <div className={`mobile-preview ${mobilePreviewOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        className="mobile-preview-bar"
        aria-expanded={mobilePreviewOpen}
        aria-controls="mobile-preview-panel"
        onClick={() => setMobilePreviewOpen((open) => !open)}
      >
        <span
          className={`mobile-preview-thumb ${previewHasPaper ? '' : 'is-owl-only'}`}
          aria-hidden="true"
        >
          {previewHasPaper ? (
            <PaperPreview theme={theme} seal={previewHasSeal ? sealId : undefined} />
          ) : null}
          <Owl pose={owlId} className="mobile-preview-owl" />
        </span>
        <span className="mobile-preview-text">
          <span className="mobile-preview-label">Live preview</span>
          <span className="mobile-preview-summary">{previewParts.join(' · ')}</span>
        </span>
        <span className="mobile-preview-toggle" aria-hidden="true">
          {mobilePreviewOpen ? 'Hide' : 'View'}
        </span>
      </button>
      {mobilePreviewOpen ? (
        <div id="mobile-preview-panel" className="mobile-preview-panel panel panel-ornate p-4">
          <h2 className="section-title mt-0">Your stationery so far</h2>
          {renderPreviewDetails()}
          {renderPreviewCaption()}
        </div>
      ) : null}
    </div>
  )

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
          <Link to="/" className="brand" onClick={() => goTo(0)}>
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

        {step !== 0 && (
          <StepDots
            step={step}
            onJump={created ? undefined : (next) => goTo(next)}
          />
        )}

        {showRestored && step > 0 && step !== 8 && (
          <div className="panel mt-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3" role="status">
            <p className="hint">Your unfinished parchment was kept safe on this desk.</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowRestored(false)}>
              Dismiss
            </button>
          </div>
        )}

        {step >= 1 && step <= 5 ? mobilePreview : null}

        {step === 0 && (
          <section className="page-enter mt-8" aria-labelledby="home-title">
            <div className="home-hero">
              <div className="home-hero-copy">
                <p className="home-kicker">Private letters, delivered by owl</p>
                <h1 id="home-title" className="title" ref={headingRef} tabIndex={-1}>
                  Write a private letter, sealed in wax and carried by owl.
                </h1>
                <p className="subtitle">
                  Choose an owl courier, a paper, and a wax seal. Write a short letter, then share one
                  secret link — it vanishes after {LIMITS.ttlDays} days. No account, no feed.
                </p>
                <div className="home-actions mt-6 flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => goTo(1)}>
                    Send a letter by owl
                  </button>
                  <a className="btn btn-ghost" href="#examples">
                    Read example letters
                  </a>
                </div>
              </div>
              <div className="home-hero-art" aria-hidden="true">
                <Envelope
                  owl={owlId}
                  seal={sealId}
                  envelope={envelopeId}
                  phase="closed"
                  className="envelope-sm mx-auto"
                  compact
                />
              </div>
            </div>

            {import.meta.env.DEV ? (
              <section className="dev-notes panel panel-ornate mt-8 p-4" aria-labelledby="dev-notes-title">
                <h2 id="dev-notes-title" className="section-title mt-0">
                  Dev test letters
                </h2>
                <p className="hint">
                  Six local letters, one per atmosphere — fresh every time <code>npm run dev</code> starts.
                </p>
                <div className="dev-notes-grid mt-3">
                  {DEV_NOTES.map((note) => (
                    <Link key={note.id} to={`/m/${note.id}`} className="dev-note-link">
                      <strong>{themeById(note.theme).name}</strong>
                      <span>/{note.id}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            <ol className="home-steps mt-12">
              <li>
                <span className="home-step-number" aria-hidden="true">
                  1
                </span>
                <h2 className="section-title mt-0">Choose your courier</h2>
                <p className="hint">
                  Pick an owl, stationery, envelope, and wax seal. The preview updates as you choose.
                </p>
              </li>
              <li>
                <span className="home-step-number" aria-hidden="true">
                  2
                </span>
                <h2 className="section-title mt-0">Write your letter</h2>
                <p className="hint">
                  Up to 1,000 characters in a hand of your choosing, with an optional soundtrack for
                  when the seal breaks.
                </p>
              </li>
              <li>
                <span className="home-step-number" aria-hidden="true">
                  3
                </span>
                <h2 className="section-title mt-0">Seal &amp; share</h2>
                <p className="hint">
                  Press the wax seal to receive one unlisted link. Your recipient opens the envelope
                  to read it.
                </p>
              </li>
            </ol>

            <section id="examples" className="home-examples mt-12" aria-labelledby="examples-title">
              <h2 id="examples-title" className="section-title mt-0">
                Letters from the Owlery
              </h2>
              <p className="subtitle">
                Six finished letters, one in every atmosphere, shown with the paper, handwriting, and
                courier that carried them.
              </p>
              <div className="sample-carousel">
                <button
                  type="button"
                  className="sample-arrow sample-arrow-prev"
                  onClick={() => scrollSamples(-1)}
                  disabled={!sampleCanPrev}
                  aria-label="Previous example letter"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M14.5 5 L7.5 12 L14.5 19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div
                  ref={sampleGridRef}
                  className="sample-grid"
                  role="region"
                  aria-label="Example letters, scroll sideways to read more"
                  tabIndex={0}
                >
                  {SAMPLE_LETTERS.map((sample) => (
                    <figure className="sample-showcase" key={sample.senderName}>
                      <figcaption className="sample-caption">
                        {themeById(sample.theme).name} · {handwritingById(sample.handwriting).name} ·
                        carried by {owlById(sample.owl).name}
                      </figcaption>
                      <Letter
                        message={sample.message}
                        recipientName={sample.recipientName}
                        senderName={sample.senderName}
                        theme={sample.theme}
                        handwriting={sample.handwriting}
                      />
                    </figure>
                  ))}
                </div>
                <button
                  type="button"
                  className="sample-arrow sample-arrow-next"
                  onClick={() => scrollSamples(1)}
                  disabled={!sampleCanNext}
                  aria-label="Next example letter"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M9.5 5 L16.5 12 L9.5 19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <p className="sample-swipe-hint hint mt-3 text-center">
                Scroll sideways to read all six letters.
              </p>
              <div className="home-cta mt-10 text-center">
                <button type="button" className="btn btn-primary" onClick={() => goTo(1)}>
                  Send a letter by owl
                </button>
              </div>
            </section>
          </section>
        )}

        {step === 1 && (
          <section className="page-enter mt-8" aria-labelledby="step-1-title">
            <h1 id="step-1-title" className="title" ref={headingRef} tabIndex={-1}>
              Choose your owl courier
            </h1>
            <p className="subtitle">
              Every owl carries your letter in their own way. Pick the companion whose hoot and style
              you like — they ride along on the envelope and deliver the line when your letter is sent.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div>
                <p className="hint mb-3">Tap an owl to hear their hoot and pick your companion.</p>
                <div className="grid grid-cols-2 gap-4">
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
              </div>
              {previewAside}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to home"
                onClick={() => goTo(0)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to home</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Atmosphere and paper"
                onClick={() => goTo(2)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Atmosphere &amp; paper</span>
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="page-enter mt-8" aria-labelledby="step-2-title">
            <h1 id="step-2-title" className="title" ref={headingRef} tabIndex={-1}>
              Set the atmosphere &amp; paper
            </h1>
            <p className="subtitle">
              Each stationery set styles the room behind your letter and the paper itself — its colour,
              ink, edge, and page border. Your recipient sees it when the wax seal breaks.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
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
                        <PaperPreview theme={option} seal={sealId} />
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
              </div>
              {previewAside}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to owl"
                onClick={() => goTo(1)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to owl</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Envelope"
                onClick={() => goTo(3)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Envelope</span>
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="page-enter mt-8" aria-labelledby="step-3-title">
            <h1 id="step-3-title" className="title" ref={headingRef} tabIndex={-1}>
              Choose the envelope fold
            </h1>
            <p className="subtitle">
              The envelope is the first thing your recipient sees. Each fold brings its own paper, lining,
              and finishing touch — from Ministry cream to a scarlet Howler.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div className="grid grid-cols-2 gap-3">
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
              {previewAside}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to paper"
                onClick={() => goTo(2)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to paper</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Wax seal"
                onClick={() => goTo(4)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Wax seal</span>
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="page-enter mt-8" aria-labelledby="step-4-title">
            <h1 id="step-4-title" className="title" ref={headingRef} tabIndex={-1}>
              Choose the wax seal crest
            </h1>
            <p className="subtitle">
              A dab of coloured wax and a crest pressed into it. This is the mark your recipient breaks
              to open the letter — and the splash of colour on the flap.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {SEALS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={option.id === sealId}
                    onClick={() => {
                      setSealId(option.id)
                      setSealChosen(true)
                    }}
                    className="seal-choice"
                  >
                    <WaxSeal seal={option.id} size="md" />
                    <strong>{option.name}</strong>
                    <span>{option.description}</span>
                  </button>
                ))}
              </div>
              {previewAside}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to envelope"
                onClick={() => goTo(3)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to envelope</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Handwriting"
                onClick={() => {
                  setSealChosen(true)
                  goTo(5)
                }}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Handwriting</span>
              </button>
            </div>
          </section>
        )}

        {step === 5 && (
          <section className="page-enter mt-8" aria-labelledby="step-5-title">
            <h1 id="step-5-title" className="title" ref={headingRef} tabIndex={-1}>
              Choose your quill hand
            </h1>
            <p className="subtitle">
              This sets the lettering on the page itself — a bookish serif, a warm pen, a swirling script,
              or an illuminated hand. It applies to your whole letter and its signature.
            </p>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_345px]">
              <div className="grid grid-cols-2 gap-3">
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
                        fontStyle: option.fontStyle,
                        color: option.inkColor ? '#4dc48c' : undefined,
                      }}
                    >
                      {option.sample}
                    </span>
                    <strong>{option.name}</strong>
                    <span>{option.description}</span>
                  </button>
                ))}
              </div>
              {previewAside}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to wax seal"
                onClick={() => goTo(4)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to wax seal</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Write your letter"
                onClick={() => goTo(6)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Write your letter</span>
              </button>
            </div>
          </section>
        )}

        {step === 6 && (
          <section className="page-enter mt-8" aria-labelledby="step-6-title">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 id="step-6-title" className="title" ref={headingRef} tabIndex={-1}>
                  Write your letter
                </h1>
                <p className="subtitle">
                  Set your words in {selectedHw.name} on {theme.name} paper. Line breaks and spacing are
                  faithfully kept.
                </p>
              </div>
              <QuillInkwell className="hidden h-20 w-20 sm:block" />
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

            {!trimmed ? (
              <p className="hint mt-4 sm:hidden">Write a few words to seal your letter</p>
            ) : null}
            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to handwriting"
                onClick={() => goTo(5)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to handwriting</span>
              </button>
              {!trimmed ? (
                <span className="hint hidden sm:inline">Write a few words to seal your letter</span>
              ) : (
                <span className="hidden sm:block" />
              )}
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Soundtrack"
                disabled={!trimmed}
                onClick={() => goTo(7)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Soundtrack</span>
              </button>
            </div>
          </section>
        )}

        {step === 7 && (
          <section className="page-enter mt-8" aria-labelledby="step-7-title">
            <h1 id="step-7-title" className="title" ref={headingRef} tabIndex={-1}>
              Choose the soundtrack &amp; ambience
            </h1>
            <p className="subtitle">
              Music begins as your owl arrives and carries through the reveal. Tap Listen to preview —
              you can stop any preview from the header, and choose Silent Parchment for no sound.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
              {MUSICS.map((option) => {
                const isSelected = option.id === musicId
                const isPlaying = playingTrack === option.id
                return (
                  <div
                    key={option.id}
                    className={`music-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div className="music-card-top">
                      <span className="music-icon" aria-hidden="true">
                        {option.id === 'none' ? '◌' : '♫'}
                      </span>
                      {option.id !== 'none' ? (
                        <button
                          type="button"
                          className={`music-preview-btn ${isPlaying ? 'is-playing' : ''}`}
                          aria-label={
                            isPlaying ? `Stop ${option.name} preview` : `Listen to ${option.name}`
                          }
                          onClick={() => {
                            setMusicId(option.id)
                            toggleMusic(option.id)
                          }}
                        >
                          {isPlaying ? '■ Stop' : '▶ Listen'}
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectMusic(option.id)}
                      className="music-select-btn"
                    >
                      <strong>{option.name}</strong>
                      <span>{option.description}</span>
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="wizard-nav">
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Back to writing"
                onClick={() => goTo(6)}
              >
                <span className="sm:hidden">Back</span>
                <span className="hidden sm:inline">Back to writing</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Next: Inspect and seal"
                onClick={() => goTo(8)}
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next: Inspect &amp; seal</span>
              </button>
            </div>
          </section>
        )}

        {step === 8 && (
          <section className="page-enter mt-8" aria-labelledby="step-8-title">
            <h1 id="step-8-title" className="title" ref={headingRef} tabIndex={-1}>
              {created
                ? 'Wax sealed & dispatched'
                : showingDispatch
                  ? 'Sealing your letter…'
                  : 'One last look before sealing'}
            </h1>
            <p className="subtitle">
              {created
                ? recipientName.trim()
                  ? `Pass this secret link to ${recipientName.trim()} so ${selectedOwl.name} can deliver it.`
                  : `Pass this secret link along so ${selectedOwl.name} can deliver it.`
                : showingDispatch
                  ? `Folding your words into ${theme.name}, pressing your ${selectedSeal.name} seal, and calling ${selectedOwl.name}.`
                  : recipientName.trim()
                    ? `Addressed to ${recipientName.trim()}, carried by ${selectedOwl.name}.`
                    : `Carried by ${selectedOwl.name} in ${theme.name} stationery.`}
            </p>

            {showingDispatch ? (
              <div className="dispatch-stage" role="status" aria-live="polite">
                <div className="dispatch-scene" aria-hidden="true">
                  <div
                    className="letter dispatch-sheet"
                    data-paper={themeId}
                    style={themeStyle(theme, sealId)}
                  >
                    <p className="dispatch-sheet-text">
                      {trimmed.slice(0, 120)}
                      {trimmed.length > 120 ? '…' : ''}
                    </p>
                  </div>
                  <div className="dispatch-envelope-wrap">
                    <Envelope
                      owl={owlId}
                      seal={null}
                      envelope={envelopeId}
                      phase="closed"
                      recipientName={recipientName.trim() || null}
                      className="dispatch-envelope"
                      compact
                    />
                    <div className="dispatch-stamp">
                      <WaxSeal seal={sealId} size="md" />
                    </div>
                  </div>
                </div>
                <p className="dispatch-wait hint">Sealing your letter…</p>
              </div>
            ) : (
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
                      onClick={() => goTo(6)}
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
            )}
          </section>
        )}

        <footer className="site-footer">
          Private Owlery · Unlisted links · No account · Letters vanish after {LIMITS.ttlDays} days.
          {' '}·{' '}
          <a
            className="footer-credit"
            href="https://github.com/RehanChalana"
            target="_blank"
            rel="noreferrer"
          >
            Mischief, magic &amp; love by Rehan
          </a>
        </footer>
      </main>
    </div>
  )
}
