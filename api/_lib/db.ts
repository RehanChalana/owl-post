import { neon } from '@neondatabase/serverless'

let client: ReturnType<typeof neon> | null = null
let schemaReady: Promise<void> | null = null

export function db() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not configured')
  if (!client) client = neon(url)
  return client
}

export async function ensureNotesColumns(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = db()
      await sql`
        ALTER TABLE notes
        ADD COLUMN IF NOT EXISTS seal text NOT NULL DEFAULT 'crest',
        ADD COLUMN IF NOT EXISTS handwriting text NOT NULL DEFAULT 'quill',
        ADD COLUMN IF NOT EXISTS envelope text NOT NULL DEFAULT 'parchment',
        ADD COLUMN IF NOT EXISTS music text NOT NULL DEFAULT 'celesta',
        ADD COLUMN IF NOT EXISTS ornament text NOT NULL DEFAULT 'winged'
      `
    })().catch((err) => {
      schemaReady = null
      throw err
    })
  }
  return schemaReady
}
