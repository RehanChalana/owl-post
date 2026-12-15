import { LIMITS } from './constants.js'

const DAY_MS = 24 * 60 * 60 * 1000

export function expiryFrom(now = new Date()) {
  return new Date(now.getTime() + LIMITS.ttlDays * DAY_MS)
}

export function isExpired(expiresAt: string | Date, now = new Date()) {
  const value = expiresAt instanceof Date ? expiresAt : new Date(expiresAt)
  return Number.isNaN(value.getTime()) || value.getTime() <= now.getTime()
}
