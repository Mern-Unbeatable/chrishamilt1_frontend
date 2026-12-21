const BLOCKING = new Set(['PENDING', 'REJECTED'])

export function normalizeKycStatus(value) {
  return String(value || '').trim().toUpperCase()
}

export function tradesmanNeedsKyc(session) {
  if (!session || session.role !== 'tradesman') return false
  return BLOCKING.has(normalizeKycStatus(session.kycStatus))
}

export function isKycApproved(session) {
  if (!session || session.role !== 'tradesman') return true
  const status = normalizeKycStatus(session.kycStatus)
  return !status || status === 'APPROVED' || status === 'NOT_REQUIRED'
}
