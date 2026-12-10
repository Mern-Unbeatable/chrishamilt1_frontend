import { AUTH_CONFIG } from '@/auth/authConfig'
import { apiRequest } from '@/auth/apiClient'
import { getAccessToken } from '@/auth/authService'
import { DEMO_TRADESMAN_PORTFOLIO } from '@/data/demoData'

const MAX_PORTFOLIO_IMAGES = 12
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/avif',
])

function isPortfolioApiEnabled() {
  return Boolean(AUTH_CONFIG.apiBaseUrl) && !AUTH_CONFIG.useDemoAuth
}

function normalizePortfolioItem(item, index = 0) {
  if (!item) return null

  const id = String(item.id ?? item._id ?? `portfolio-${index}`)
  const url = item.url || item.imageUrl || item.src || item.path || ''
  if (!url) return null

  return {
    id,
    url,
    alt: item.alt || item.caption || item.title || 'Portfolio photo',
  }
}

function normalizePortfolioList(payload) {
  const raw =
    payload?.data?.items ||
    payload?.data?.photos ||
    payload?.data?.portfolio ||
    payload?.data ||
    payload?.items ||
    payload?.photos ||
    payload?.portfolio ||
    payload

  const list = Array.isArray(raw) ? raw : []
  return list.map(normalizePortfolioItem).filter(Boolean)
}

export function validatePortfolioFiles(files = [], currentCount = 0) {
  const incoming = Array.from(files || [])
  if (!incoming.length) {
    return { ok: false, message: 'Choose at least one image to upload.' }
  }

  if (currentCount + incoming.length > MAX_PORTFOLIO_IMAGES) {
    return {
      ok: false,
      message: `You can upload up to ${MAX_PORTFOLIO_IMAGES} portfolio photos.`,
    }
  }

  for (const file of incoming) {
    if (!ACCEPTED_TYPES.has(file.type)) {
      return {
        ok: false,
        message: 'Only PNG, JPG, WEBP or AVIF images are allowed.',
      }
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        ok: false,
        message: `"${file.name}" is larger than 5MB.`,
      }
    }
  }

  return { ok: true, files: incoming }
}

export async function fetchTradesmanPortfolio({ tradesmanId, forSelf = false } = {}) {
  if (!isPortfolioApiEnabled()) {
    return DEMO_TRADESMAN_PORTFOLIO.map((item) => ({ ...item }))
  }

  // Own profile uses the self endpoint. Public/admin views can pass tradesmanId.
  const path =
    !forSelf && tradesmanId
      ? `/api/tradesman/portfolio/${encodeURIComponent(tradesmanId)}`
      : '/api/tradesman/portfolio'

  try {
    const payload = await apiRequest(path, { token: getAccessToken() })
    return normalizePortfolioList(payload)
  } catch (error) {
    // Backend portfolio routes are not ready yet — treat as empty portfolio.
    if (error?.status === 404) return []
    throw error
  }
}

export async function uploadTradesmanPortfolioPhotos(files = []) {
  const incoming = Array.from(files || [])

  if (!isPortfolioApiEnabled()) {
    return incoming.map((file, index) => ({
      id: `local-${Date.now()}-${index}`,
      url: URL.createObjectURL(file),
      alt: file.name,
      local: true,
    }))
  }

  const localUploads = () =>
    incoming.map((file, index) => ({
      id: `local-${Date.now()}-${index}`,
      url: URL.createObjectURL(file),
      alt: file.name,
      local: true,
    }))

  try {
    const formData = new FormData()
    incoming.forEach((file) => {
      formData.append('images', file)
    })

    const payload = await apiRequest('/api/tradesman/portfolio', {
      method: 'POST',
      body: formData,
      token: getAccessToken(),
    })

    const uploaded = normalizePortfolioList(payload)
    if (uploaded.length) return uploaded
    return localUploads()
  } catch (error) {
    // Keep UI usable until backend portfolio upload is ready.
    if (error?.status === 404) return localUploads()
    throw error
  }
}

export async function deleteTradesmanPortfolioPhoto(photoId) {
  if (!photoId) return true

  if (!isPortfolioApiEnabled() || String(photoId).startsWith('local-')) {
    return true
  }

  try {
    await apiRequest(`/api/tradesman/portfolio/${encodeURIComponent(photoId)}`, {
      method: 'DELETE',
      token: getAccessToken(),
    })
  } catch (error) {
    if (error?.status !== 404) throw error
  }

  return true
}

export const PORTFOLIO_LIMITS = {
  maxImages: MAX_PORTFOLIO_IMAGES,
  maxFileSizeBytes: MAX_FILE_SIZE_BYTES,
}
