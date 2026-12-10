import { AUTH_CONFIG } from '@/auth/authConfig'
import { apiRequest } from '@/auth/apiClient'
import { getAccessToken } from '@/auth/authService'
import { getBadgeOption, resolveBadgeDisplay } from '@/data/badgesData'

const STORAGE_KEY = 'tradetrust_tradesman_badges'

function isBadgesApiEnabled() {
  return Boolean(AUTH_CONFIG.apiBaseUrl) && !AUTH_CONFIG.useDemoAuth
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
  const badgeId = item.badgeId || item.badge_id || item.id
  if (!getBadgeOption(badgeId)) return null

  return {
    id: String(item.id || `${badgeId}-${item.createdAt || Date.now()}`),
    badgeId,
    registrationNumber: item.registrationNumber || item.registration_number || '',
    createdAt: item.createdAt || item.created_at || new Date().toISOString(),
  }
}

function normalizeBadgeList(payload) {
  const raw =
    payload?.data?.badges ||
    payload?.data?.items ||
    payload?.data ||
    payload?.badges ||
    payload?.items ||
    payload

  const list = Array.isArray(raw) ? raw : []
  return list.map(normalizeBadge).filter(Boolean)
}

export async function fetchTradesmanBadges({ forSelf = true } = {}) {
  if (!isBadgesApiEnabled()) {
    return readLocalBadges().map(normalizeBadge).filter(Boolean)
  }

  try {
    const path = forSelf ? '/api/tradesman/badges' : '/api/tradesman/badges'
    const payload = await apiRequest(path, { token: getAccessToken() })
    return normalizeBadgeList(payload)
  } catch (error) {
    if (error?.status === 404) {
      return readLocalBadges().map(normalizeBadge).filter(Boolean)
    }
    throw error
  }
}

export async function saveTradesmanBadges(badgeIds = [], registrationById = {}) {
  const uniqueIds = [...new Set(badgeIds.filter(Boolean))]
  const nextBadges = uniqueIds
    .map((badgeId) => {
      if (!getBadgeOption(badgeId)) return null
      return {
        id: badgeId,
        badgeId,
        registrationNumber: registrationById[badgeId]?.trim?.() || '',
        createdAt: new Date().toISOString(),
      }
    })
    .filter(Boolean)

  if (!isBadgesApiEnabled()) {
    writeLocalBadges(nextBadges)
    return nextBadges
  }

  try {
    const payload = await apiRequest('/api/tradesman/badges', {
      method: 'PUT',
      body: {
        badges: nextBadges.map((item) => ({
          badgeId: item.badgeId,
          registrationNumber: item.registrationNumber || undefined,
        })),
      },
      token: getAccessToken(),
    })
    const saved = normalizeBadgeList(payload)
    if (saved.length) return saved
    writeLocalBadges(nextBadges)
    return nextBadges
  } catch (error) {
    if (error?.status === 404) {
      writeLocalBadges(nextBadges)
      return nextBadges
    }
    throw error
  }
}

export function mapBadgesForDisplay(badges = []) {
  return badges.map(resolveBadgeDisplay).filter(Boolean)
}
