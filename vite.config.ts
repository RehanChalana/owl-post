import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { DEV_NOTES } from './shared/devNotes.ts'

type MockNote = Record<string, unknown> & { id: string; expiresAt: string }

const ID_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

function mockId() {
  return Array.from({ length: 8 }, () => ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)]).join('')
}

function devNotes(): Plugin {
  const expiry = () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
  const notes = new Map<string, MockNote>()
  const createdAt = new Date().toISOString()
  for (const note of DEV_NOTES) {
    notes.set(note.id, { ...note, createdAt, expiresAt: expiry() })
  }

  return {
    name: 'owl-post-dev-notes',
    configureServer(server) {
      server.httpServer?.once('listening', () => {
        const address = server.httpServer?.address()
        const port = typeof address === 'object' && address ? address.port : 5173
        const lines = DEV_NOTES.map((note) => `  /m/${note.id}  (${note.theme})`).join('\n')
        server.config.logger.info(
          `\n  Owl Post dev letters — one per theme:\n${lines}\n  http://localhost:${port}/m/${DEV_NOTES[0].id}\n`,
        )
      })

      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/api/notes')) return next()
        const send = (status: number, body: unknown) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        }

        if (req.method === 'POST' && req.url === '/api/notes') {
          let raw = ''
          req.on('data', (chunk) => (raw += chunk))
          req.on('end', () => {
            let body: Record<string, unknown>
            try {
              body = JSON.parse(raw)
            } catch {
              return send(400, { error: 'Invalid request.' })
            }
            if (typeof body?.message !== 'string' || !body.message.trim()) {
              return send(400, { error: 'Write a few words first.' })
            }
            const id = mockId()
            const createdAt = new Date().toISOString()
            const expiresAt = expiry()
            notes.set(id, {
              ...body,
              id,
              senderName: body.senderName ?? null,
              recipientName: body.recipientName ?? null,
              seal: body.seal ?? 'crest',
              handwriting: body.handwriting ?? 'quill',
              envelope: body.envelope ?? 'parchment',
              music: body.music ?? 'celesta',
              createdAt,
              expiresAt,
            })
            send(201, { id, url: `http://${req.headers.host}/m/${id}`, expiresAt })
          })
          return
        }

        const match = req.method === 'GET' && req.url?.match(/^\/api\/notes\/([0-9A-Za-z]{8})$/)
        if (match) {
          const note = notes.get(match[1])
          return note ? send(200, note) : send(404, { error: 'This letter has flown away.' })
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), devNotes()],
  test: {
    environment: 'node',
    include: ['shared/**/*.test.ts', 'src/lib/**/*.test.ts'],
  },
})
