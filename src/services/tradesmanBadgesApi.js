import { AUTH_CONFIG } from '@/auth/authConfig'
import { apiRequest } from '@/auth/apiClient'
import { getAccessToken } from '@/auth/authService'
import { BADGE_OPTIONS } from '@/data/badgesData'

const STORAGE_KEY = 'tradetrust_tradesman_badges'

function isBadgesApiEnabled() {
  return Boolean(AUTH_CONFIG.apiBaseUrl) && !AUTH_CONFIG.useDemoAuth
}

function resolveImageUrl(image) {
  if (!image) return ''
  if (/^(https?:|blob:|data:)/i.test(image)) return image
  const base = AUTH_CONFIG.apiBaseUrl.replace(/\/$/, '')
  const path = image.startsWith('/') ? image : `/${image}`
  return `${base}${path}`
}

function readLocalBadges() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocalBadges(badges) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(badges))
  } catch {
    // Ignore storage errors
  }
}

function normalizeBadge(item) {
  if (!item) return null
  const id = String(item.id || item.badgeId || item.badge_id || '')
  const name = String(item.name || item.title || '').trim()
  const image = resolveImageUrl(item.image || item.imageUrl || item.url || item.src || '')
  if (!id || !name) return null

  return {
    id,
    badgeId: id,
    name,
    image,
    createdAt: item.createdAt || item.created_at || new Date().toISOString(),
  }
}

function extractList(payload) {
  const raw =
    payload?.data?.badges ||
    payload?.data?.items ||
    payload?.data ||
    payload?.badges ||
    payload?.items ||
    payload

  return Array.isArray(raw) ? raw.map(normalizeBadge).filter(Boolean) : []
}

/** Public catalog — GET /api/badges */
export async function fetchBadgeCatalog() {
  if (!isBadgesApiEnabled()) {
    return BADGE_OPTIONS.map((item) => ({
      id: item.id,
      badgeId: item.id,
      name: item.name,
      image: item.image,
    }))
  }

  const payload = await apiRequest('/api/badges', {
    token: getAccessToken() || undefined,
  })
  return extractList(payload)
}

/** Selected profile badges — GET /api/tradesman/badges */
export async function fetchTradesmanBadges() {
  if (!isBadgesApiEnabled()) {
    return readLocalBadges().map(normalizeBadge).filter(Boolean)
  }

  const payload = await apiRequest('/api/tradesman/badges', {
    token: getAccessToken(),
  })
  return extractList(payload)
}

async function addTradesmanBadges(badgeIds) {
  const payload = await apiRequest('/api/tradesman/badges', {
    method: 'POST',
    body: { badgeIds },
    token: getAccessToken(),
  })
  return extractList(payload)
}

async function removeTradesmanBadge(badgeId) {
  const payload = await apiRequest(`/api/tradesman/badges/${encodeURIComponent(badgeId)}`, {
    method: 'DELETE',
    token: getAccessToken(),
  })
  return extractList(payload)
}

/**
 * Sync profile to `nextIds`:
 * POST /api/tradesman/badges { badgeIds } for newly selected
 * DELETE /api/tradesman/badges/:id for removed
 */
export async function saveTradesmanBadges(badgeIds = []) {
  const nextIds = [...new Set(badgeIds.filter(Boolean).map(String))]

  if (!isBadgesApiEnabled()) {
    const nextBadges = nextIds
      .map((id) => {
        const option = BADGE_OPTIONS.find((item) => item.id === id)
        if (!option) return null
        return {
          id: option.id,
          badgeId: option.id,
          name: option.name,
          image: option.image,
          createdAt: new Date().toISOString(),
        }
      })
      .filter(Boolean)
    writeLocalBadges(nextBadges)
    return nextBadges
  }

  const current = await fetchTradesmanBadges()
  const currentIds = current.map((item) => item.badgeId)
  const toAdd = nextIds.filter((id) => !currentIds.includes(id))
  const toRemove = currentIds.filter((id) => !nextIds.includes(id))

  if (toAdd.length) {
    await addTradesmanBadges(toAdd)
  }

  await Promise.all(toRemove.map((id) => removeTradesmanBadge(id)))

  return fetchTradesmanBadges()
}

export function mapBadgesForDisplay(badges = []) {
  return badges.map((badge) => normalizeBadge(badge)).filter(Boolean)
}
