import { apiRequest } from '@/auth/apiClient'
import { getAccessToken } from '@/auth/authService'

const SUMSUB_SDK_SRC = 'https://static.sumsub.com/idensic/static/sns-websdk-builder.js'

function unwrap(payload) {
  return payload?.data ?? payload ?? null
}

export async function fetchSumsubAccessToken() {
  const payload = await apiRequest('/api/sumsub/access-token', {
    method: 'POST',
    token: getAccessToken(),
  })
  return unwrap(payload)
}

export async function fetchSumsubStatus() {
  const payload = await apiRequest('/api/sumsub/status', {
    token: getAccessToken(),
  })
  return unwrap(payload)
}

export function loadSumsubSdk() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Sumsub SDK is only available in the browser.'))
  }

  if (window.snsWebSdk) {
    return Promise.resolve(window.snsWebSdk)
  }

  const existing = document.querySelector(`script[src="${SUMSUB_SDK_SRC}"]`)
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(window.snsWebSdk), { once: true })
      existing.addEventListener('error', () => reject(new Error('Unable to load verification.')), {
        once: true,
      })
    })
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SUMSUB_SDK_SRC
    script.async = true
    script.onload = () => resolve(window.snsWebSdk)
    script.onerror = () => reject(new Error('Unable to load verification.'))
    document.body.appendChild(script)
  })
}
