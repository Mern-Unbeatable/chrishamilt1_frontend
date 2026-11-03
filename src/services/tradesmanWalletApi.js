import { apiRequest } from '@/auth/apiClient'
import { getAccessToken, fetchCurrentUser } from '@/auth/authService'
import { AUTH_CONFIG } from '@/auth/authConfig'
import { DEMO_TOKEN_PRICING, DEMO_WALLET_STATS } from '@/data/demoData'
import { keepSinglePopular, mapApiPackageToCard } from '@/services/adminPackagesApi'

export function isTradesmanWalletApiEnabled() {
  return Boolean(AUTH_CONFIG.apiBaseUrl)
}

export function mapApiWalletToStats(wallet = {}) {
  const quotesRemaining = wallet.quotesRemaining ?? null
  const quoteSubtext =
    quotesRemaining != null
      ? `≈ ${quotesRemaining} quote${quotesRemaining === 1 ? '' : 's'}`
      : ''

  return [
    {
      id: 'available',
      label: 'Available tokens',
      value: String(wallet.availableTokens ?? 0),
      subtext: quoteSubtext,
      icon: 'tokens',
      iconTone: 'teal',
    },
    {
      id: 'used',
      label: 'Tokens used',
      value: String(wallet.tokensUsed ?? 0),
      subtext: '',
      icon: 'used',
      iconTone: 'orange',
    },
    {
      id: 'purchased',
      label: 'Tokens purchased',
      value: String(wallet.tokensPurchased ?? 0),
      subtext: '',
      icon: 'purchased',
      iconTone: 'green',
    },
  ]
}

export const TOKEN_BALANCE_UPDATED_EVENT = 'tradetrust:token-balance-updated'

export function notifyTokenBalanceUpdated(balance) {
  if (typeof window !== 'undefined' && typeof balance === 'number' && !Number.isNaN(balance)) {
    window.dispatchEvent(
      new CustomEvent(TOKEN_BALANCE_UPDATED_EVENT, { detail: { balance } }),
    )
  }
}

export async function fetchTradesmanWallet() {
  const payload = await apiRequest('/api/tradesman/wallet', {
    token: getAccessToken(),
  })

  const wallet = payload?.data ?? payload
  if (!wallet || typeof wallet !== 'object') {
    throw new Error('Unable to load wallet.')
  }

  const available = Number(wallet.availableTokens ?? wallet.tokenBalance ?? 0)
  notifyTokenBalanceUpdated(available)

  return mapApiWalletToStats(wallet)
}

export function getDemoAvailableTokens() {
  const available = DEMO_WALLET_STATS.find((stat) => stat.id === 'available')
  return Number(available?.value ?? 0)
}

/** Raw wallet balance for action gates (quote / unlock lead). */
export async function fetchTradesmanAvailableTokens() {
  const token = getAccessToken()
  if (!token) return 0

  // 1. Fetch from /api/auth/me which returns the actual user tokenBalance
  try {
    const user = await fetchCurrentUser()
    if (user && typeof user === 'object' && user.tokenBalance !== undefined) {
      const balance = Number(user.tokenBalance ?? 0)
      notifyTokenBalanceUpdated(balance)
      return balance
    }
  } catch {
    // continue to wallet check
  }

  // 2. Fallback to /api/tradesman/wallet
  try {
    const payload = await apiRequest('/api/tradesman/wallet', { token })
    const wallet = payload?.data ?? payload
    if (wallet && typeof wallet === 'object') {
      const balance = wallet.availableTokens ?? wallet.tokenBalance
      if (balance !== undefined) {
        const num = Number(balance ?? 0)
        notifyTokenBalanceUpdated(num)
        return num
      }
    }
  } catch {
    // ignore
  }

  return 0
}

export function resolveQuoteTokenCost(jobOrCost = 1) {
  if (typeof jobOrCost === 'number') {
    return Number.isFinite(jobOrCost) && jobOrCost > 0 ? jobOrCost : 1
  }

  const raw =
    jobOrCost?.leadPrice ??
    jobOrCost?.tokenCost ??
    jobOrCost?.tokensRequired ??
    1
  const cost = Number(raw)
  return Number.isFinite(cost) && cost > 0 ? cost : 1
}

export function isInsufficientTokensError(err) {
  const status = err?.status ?? err?.statusCode ?? err?.response?.status
  const message = String(
    err?.message || err?.error || err?.payload?.message || err?.payload?.error || '',
  ).toLowerCase()

  if (
    message.includes('insufficient token') ||
    message.includes('not enough token') ||
    message.includes('buy token') ||
    message.includes('token balance') ||
    message.includes('no tokens') ||
    message.includes('tokens required')
  ) {
    return true
  }

  if (status === 402) return true

  if (status === 403) {
    return (
      message.includes('token') ||
      message.includes('balance') ||
      message.includes('wallet') ||
      message.includes('credit')
    )
  }

  return false
}

export async function fetchTokenPackages({ requireAuth = false } = {}) {
  const payload = await apiRequest('/api/packages', {
    token: requireAuth ? getAccessToken() : getAccessToken() || undefined,
  })

  const rows = (payload?.data ?? []).filter((pkg) => pkg.isActive !== false)

  return keepSinglePopular(rows.map(mapApiPackageToCard))
}

export function getDemoWalletStats() {
  return DEMO_WALLET_STATS
}

export function getDemoTokenPackages() {
  return DEMO_TOKEN_PRICING
}

function formatPurchaseDate(value) {
  if (!value) return '—'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatPurchaseAmount(value) {
  const amount = Number(value ?? 0)
  return `£${amount.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function mapApiPurchaseToRow(purchase = {}) {
  return {
    id: purchase.id,
    packageName: purchase.packageName ?? purchase.package?.name ?? 'Token package',
    tokens: purchase.tokens ?? 0,
    amount: formatPurchaseAmount(purchase.amount),
    status: purchase.statusLabel ?? purchase.status ?? 'Pending',
    date: formatPurchaseDate(purchase.createdAt ?? purchase.date),
  }
}

export async function startTokenPackageCheckout(packageId) {
  const payload = await apiRequest(`/api/packages/${encodeURIComponent(packageId)}/checkout`, {
    method: 'POST',
    token: getAccessToken(),
  })

  const checkout = payload?.data ?? payload
  if (!checkout?.checkoutUrl) {
    throw new Error('Unable to start checkout.')
  }

  return checkout
}

export async function confirmTokenPackageCheckout(sessionId) {
  if (!sessionId) return null

  const payload = await apiRequest('/api/packages/confirm', {
    method: 'POST',
    token: getAccessToken(),
    body: { sessionId },
  })

  return payload?.data ?? payload
}

export async function fetchTradesmanPurchases({ page = 1, limit = 5 } = {}) {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))

  const payload = await apiRequest(`/api/tradesman/purchases?${params.toString()}`, {
    token: getAccessToken(),
  })

  const rows = payload?.data ?? []
  return rows.map(mapApiPurchaseToRow)
}
