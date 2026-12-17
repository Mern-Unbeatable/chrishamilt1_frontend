import { AUTH_CONFIG } from '@/auth/authConfig'
import { apiRequest } from '@/auth/apiClient'
import { getAccessToken } from '@/auth/authService'
import { BADGE_OPTIONS } from '@/data/badgesData'

const STORAGE_KEY = 'tradetrust_admin_badge_catalog'
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/avif',
])

function isApiEnabled() {
  return Boolean(AUTH_CONFIG.apiBaseUrl) && !AUTH_CONFIG.useDemoAuth
}

function readLocalCatalog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocalCatalog(badges) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(badges))
  } catch {
    // Ignore storage errors
  }
}

function normalizeBadge(item, index = 0) {
  if (!item) return null
  const id = String(item.id ?? item._id ?? `badge-${index}`)
  const name = String(item.name ?? item.title ?? '').trim()
  const image = item.image || item.imageUrl || item.url || item.src || ''
  if (!name || !image) return null

  return {
    id,
    name,
    image,
    createdAt: item.createdAt || item.created_at || new Date().toISOString(),
  }
}

function normalizeList(payload) {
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

export function validateAdminBadgeUpload({ name, file, requireFile = true }) {
  if (!name?.trim()) {
    return { ok: false, message: 'Badge name is required.' }
  }
  if (!file) {
    if (requireFile) {
      return { ok: false, message: 'Please upload a badge image.' }
    }
    return { ok: true }
  }
  if (!ACCEPTED_TYPES.has(file.type)) {
    return { ok: false, message: 'Only PNG, JPG, WEBP or AVIF images are allowed.' }
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { ok: false, message: 'Image must be 5MB or smaller.' }
  }
  return { ok: true }
}

/** Badge options for tradesman select UI */
export async function fetchBadgeCatalog() {
  const uploaded = await fetchAdminBadges()
  if (uploaded.length) return uploaded

  // Fallback starter options until admin uploads real badges
  return BADGE_OPTIONS.map((item) => ({
    id: item.id,
    name: item.name,
    image: item.image,
  }))
}

export async function fetchAdminBadges() {
  if (!isApiEnabled()) {
    return readLocalCatalog().map(normalizeBadge).filter(Boolean)
  }

  try {
    const payload = await apiRequest('/api/admin/badges', {
      token: getAccessToken(),
    })
    return normalizeList(payload)
  } catch (error) {
    if (error?.status === 404) {
      return readLocalCatalog().map(normalizeBadge).filter(Boolean)
    }
    throw error
  }
}

export async function createAdminBadge({ name, file }) {
  const validation = validateAdminBadgeUpload({ name, file })
  if (!validation.ok) {
    const error = new Error(validation.message)
    error.status = 400
    throw error
  }

  const localBadge = {
    id: `badge-${Date.now()}`,
    name: name.trim(),
    image: URL.createObjectURL(file),
    createdAt: new Date().toISOString(),
    local: true,
  }

  if (!isApiEnabled()) {
    const next = [localBadge, ...readLocalCatalog()]
    writeLocalCatalog(next)
    return localBadge
  }

  try {
    const formData = new FormData()
    formData.append('name', name.trim())
    formData.append('image', file)

    const payload = await apiRequest('/api/admin/badges', {
      method: 'POST',
      body: formData,
      token: getAccessToken(),
    })

    const created =
      normalizeBadge(payload?.data?.badge || payload?.data || payload?.badge || payload) ||
      normalizeList(payload)[0]

    if (created) return created

    const next = [localBadge, ...readLocalCatalog()]
    writeLocalCatalog(next)
    return localBadge
  } catch (error) {
    if (error?.status === 404) {
      const next = [localBadge, ...readLocalCatalog()]
      writeLocalCatalog(next)
      return localBadge
    }
    throw error
  }
}

export async function updateAdminBadge(badgeId, { name, file }) {
  if (!badgeId) {
    const error = new Error('Badge id is required.')
    error.status = 400
    throw error
  }

  const validation = validateAdminBadgeUpload({ name, file, requireFile: false })
  if (!validation.ok) {
    const error = new Error(validation.message)
    error.status = 400
    throw error
  }

  const current = readLocalCatalog()
  const existing = current.find((item) => item.id === badgeId)
  const nextImage = file ? URL.createObjectURL(file) : existing?.image || ''

  if (!nextImage) {
    const error = new Error('Please upload a badge image.')
    error.status = 400
    throw error
  }

  const localBadge = {
    id: badgeId,
    name: name.trim(),
    image: nextImage,
    createdAt: existing?.createdAt || new Date().toISOString(),
    local: existing?.local || Boolean(file) || String(badgeId).startsWith('badge-'),
  }

  if (!isApiEnabled() || String(badgeId).startsWith('badge-')) {
    if (file && existing?.local && existing.image?.startsWith('blob:')) {
      URL.revokeObjectURL(existing.image)
    }
    writeLocalCatalog(
      current.map((item) => (item.id === badgeId ? { ...item, ...localBadge } : item)),
    )
    return localBadge
  }

  try {
    const formData = new FormData()
    formData.append('name', name.trim())
    if (file) formData.append('image', file)

    const payload = await apiRequest(`/api/admin/badges/${encodeURIComponent(badgeId)}`, {
      method: 'PUT',
      body: formData,
      token: getAccessToken(),
    })

    const updated =
      normalizeBadge(payload?.data?.badge || payload?.data || payload?.badge || payload) ||
      localBadge

    return updated
  } catch (error) {
    if (error?.status === 404) {
      if (file && existing?.local && existing.image?.startsWith('blob:')) {
        URL.revokeObjectURL(existing.image)
      }
      const next = existing
        ? current.map((item) => (item.id === badgeId ? { ...item, ...localBadge } : item))
        : [localBadge, ...current]
      writeLocalCatalog(next)
      return localBadge
    }
    throw error
  }
}

export async function deleteAdminBadge(badgeId) {
  if (!badgeId) return true

  if (!isApiEnabled() || String(badgeId).startsWith('badge-')) {
    const current = readLocalCatalog()
    const target = current.find((item) => item.id === badgeId)
    if (target?.local && target.image?.startsWith('blob:')) {
      URL.revokeObjectURL(target.image)
    }
    writeLocalCatalog(current.filter((item) => item.id !== badgeId))
    return true
  }

  try {
    await apiRequest(`/api/admin/badges/${encodeURIComponent(badgeId)}`, {
      method: 'DELETE',
      token: getAccessToken(),
    })
  } catch (error) {
    if (error?.status === 404) {
      writeLocalCatalog(readLocalCatalog().filter((item) => item.id !== badgeId))
      return true
    }
    throw error
  }

  return true
}
