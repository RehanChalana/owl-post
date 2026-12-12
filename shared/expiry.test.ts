import { describe, expect, it } from 'vitest'
import { expiryFrom, isExpired } from './expiry'

describe('expiry', () => {
  const now = new Date('2026-01-01T00:00:00.000Z')

  it('expires 30 days after creation', () => {
    expect(expiryFrom(now).toISOString()).toBe('2026-01-31T00:00:00.000Z')
  })

  it('treats the expiry instant as expired', () => {
    const expiresAt = expiryFrom(now)
    expect(isExpired(expiresAt, now)).toBe(false)
    expect(isExpired(expiresAt, new Date(expiresAt.getTime() + 1))).toBe(true)
  })

  it('treats an invalid date as expired', () => {
    expect(isExpired('not-a-date', now)).toBe(true)
  })
})
