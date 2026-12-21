import { AUTH_CONFIG } from '@/auth/authConfig'
import { apiRequest, ApiError, getErrorMessage } from '@/auth/apiClient'
import {
  buildSession,
  clearStoredSession,
  getRememberMePreference,
  getStoredSession,
  persistSession,
  setRememberMePreference,
} from '@/auth/authStorage'
import { authenticateDemoUser, getDashboardHome } from '@/auth/demoAuth'
import { toApiRole } from '@/auth/postAuthRedirect'

const ROLE_LABELS = {
  user: 'Customer',
  tradesman: 'Tradesman',
  admin: 'Admin',
}

function normalizeRole(value = '') {
  const role = String(value).trim().toLowerCase()

  if (role === 'customer') return 'user'
  if (role === 'user' || role === 'tradesman' || role === 'admin') return role

  return null
}

function unwrapPayload(data) {
  if (!data || typeof data !== 'object') return data
  return data.data ?? data.result ?? data
}

export function mapApiResponseToSession(data, rememberMe) {
  const payload = unwrapPayload(data)
  const user = payload?.user ?? payload

  const role = normalizeRole(user?.role ?? user?.userType ?? user?.type)
  if (!role) {
    throw new ApiError('Login succeeded but the account role is missing or unsupported.')
  }

  const email = user?.email?.trim()
  if (!email) {
    throw new ApiError('Login succeeded but no email was returned for this account.')
  }

  const session = buildSession(
    {
      id: user?.id ?? user?._id ?? null,
      name: user?.name ?? user?.fullName ?? email.split('@')[0],
      role,
      roleLabel: user?.roleLabel ?? ROLE_LABELS[role] ?? role,
      email,
      avatarUrl: user?.profileImage ?? user?.avatarUrl ?? null,
      profileImage: user?.profileImage ?? null,
      kycStatus: user?.kycStatus ?? null,
      isVerified: Boolean(user?.isVerified),
    },
    rememberMe,
    {
      accessToken:
        payload?.accessToken ??
        payload?.token ??
        payload?.access_token ??
        data?.accessToken ??
        data?.token ??
        null,
      refreshToken: payload?.refreshToken ?? payload?.refresh_token ?? null,
      expiresAt: payload?.expiresAt ?? payload?.expires_at ?? null,
    },
  )

  return session
}

async function loginWithApi(email, password, rememberMe) {
  const data = await apiRequest(AUTH_CONFIG.endpoints.login, {
    method: 'POST',
    body: {
      email: email.trim(),
      password,
    },
  })

  const session = mapApiResponseToSession(data, rememberMe)

  persistSession(session, rememberMe)
  setRememberMePreference(rememberMe)

  return session
}

function loginWithDemo(email, password, rememberMe) {
  const user = authenticateDemoUser(email, password)
  if (!user) {
    throw new ApiError('Invalid email or password.')
  }

  const session = buildSession(user, rememberMe)
  persistSession(session, rememberMe)
  setRememberMePreference(rememberMe)

  return session
}

export async function login({ email, password, rememberMe = false }) {
  if (AUTH_CONFIG.useDemoAuth) {
    return loginWithDemo(email, password, rememberMe)
  }

  return loginWithApi(email, password, rememberMe)
}

async function registerWithApi({
  fullName,
  email,
  phoneNumber,
  houseNumber,
  streetName,
  city,
  county,
  postcode,
  address,
  password,
  role,
}) {
  const data = await apiRequest(AUTH_CONFIG.endpoints.register, {
    method: 'POST',
    body: {
      fullName: fullName.trim(),
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      houseNumber: houseNumber?.trim() || undefined,
      streetName: streetName?.trim() || undefined,
      city: city?.trim() || undefined,
      county: county?.trim() || undefined,
      postcode: postcode?.trim() || undefined,
      ...(address?.trim() ? { address: address.trim() } : {}),
      password,
      role: toApiRole(role),
    },
  })

  const payload = unwrapPayload(data)
  const hasAuth =
    payload?.accessToken ||
    payload?.token ||
    payload?.access_token ||
    payload?.user

  if (!hasAuth) {
    return { session: null, autoLogin: false }
  }

  const session = mapApiResponseToSession(data, true)
  persistSession(session, true)
  setRememberMePreference(true)

  return { session, autoLogin: true }
}

export async function register(payload) {
  if (AUTH_CONFIG.useDemoAuth) {
    throw new ApiError(
      'Registration is disabled in demo mode. Use an existing demo account to sign in.',
    )
  }

  return registerWithApi(payload)
}

export async function logout() {
  if (!AUTH_CONFIG.useDemoAuth) {
    try {
      await apiRequest(AUTH_CONFIG.endpoints.logout, {
        method: 'POST',
        token: getAccessToken(),
      })
    } catch {
      // Backend may not expose logout — always clear local session.
    }
  }

  clearStoredSession()

  try {
    const { clearAllTradesmanSubscriptions } = await import('@/auth/tradesmanSubscription')
    clearAllTradesmanSubscriptions()
  } catch {
    // Ignore storage cleanup failures.
  }
}

export function getSession() {
  return getStoredSession()
}

export function getAccessToken() {
  return getStoredSession()?.accessToken ?? null
}

export async function fetchCurrentUser() {
  const data = await apiRequest(AUTH_CONFIG.endpoints.me, {
    token: getAccessToken(),
  })

  const user = unwrapPayload(data)
  if (!user) {
    throw new ApiError('Unable to load your profile right now.')
  }

  return user
}

export function validateProfileUpdatePayload(payload, role = 'admin') {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (role === 'user' || role === 'tradesman') {
    if (!payload.firstName?.trim() && !payload.lastName?.trim() && !payload.name?.trim()) {
      return 'First or last name is required.'
    }

    if (payload.email?.trim() && !emailPattern.test(payload.email.trim())) {
      return 'Enter a valid email address.'
    }

    return null
  }

  if (!payload.name?.trim() && !payload.firstName?.trim()) {
    return 'Name is required.'
  }

  return null
}

export function buildProfileUpdateBody(payload, role = 'admin') {
  let firstName = payload.firstName?.trim() ?? ''
  let lastName = payload.lastName?.trim() ?? ''

  // If separate first/last name were not provided, parse from fullName or name
  if (!firstName && !lastName && (payload.fullName || payload.name)) {
    const rawName = (payload.fullName || payload.name).trim().replace(/\s+/g, ' ')
    const lastSpaceIndex = rawName.lastIndexOf(' ')
    if (lastSpaceIndex !== -1) {
      firstName = rawName.slice(0, lastSpaceIndex).trim()
      lastName = rawName.slice(lastSpaceIndex + 1).trim()
    } else {
      firstName = rawName
      lastName = ''
    }
  }

  // For Admin role:
  // PUT /api/users/profile receives only: { "firstName": "...", "lastName": "..." }
  if (role === 'admin') {
    const rawName = (payload.name || payload.fullName || '').trim().replace(/\s+/g, ' ')
    if (rawName) {
      const lastSpaceIndex = rawName.lastIndexOf(' ')
      if (lastSpaceIndex !== -1) {
        firstName = rawName.slice(0, lastSpaceIndex).trim()
        lastName = rawName.slice(lastSpaceIndex + 1).trim()
      } else {
        firstName = rawName
        lastName = ''
      }
    }

    return {
      firstName,
      lastName,
    }
  }

  const fullName =
    payload.fullName?.trim() ||
    [firstName, lastName].filter(Boolean).join(' ').trim() ||
    payload.name?.trim() ||
    ''

  const body = {
    firstName,
    lastName,
    fullName,
    phoneNumber: (payload.phone ?? payload.phoneNumber ?? '').trim(),
    houseNumber: payload.houseNumber?.trim() || undefined,
    streetName: payload.streetName?.trim() || undefined,
    address: payload.address?.trim() ?? '',
    region: payload.county?.trim() || payload.region?.trim() || null,
    county: payload.county?.trim() || payload.region?.trim() || null,
    city: payload.city?.trim() || null,
    zipCode: payload.postcode?.trim() || payload.zipCode?.trim() || '',
    postcode: payload.postcode?.trim() || payload.zipCode?.trim() || '',
  }

  if (payload.email?.trim()) {
    body.email = payload.email.trim()
  }

  if (payload.profileImage !== undefined) {
    body.profileImage = payload.profileImage
  }

  return body
}

export async function updateUserProfile(body) {
  const data = await apiRequest(AUTH_CONFIG.endpoints.profile, {
    method: 'PUT',
    body,
    token: getAccessToken(),
  })

  const payload = unwrapPayload(data)
  const user = payload?.user ?? payload

  if (!user || typeof user !== 'object' || (!user.id && !user.email)) {
    try {
      return await fetchCurrentUser()
    } catch {
      return body
    }
  }

  return user
}

export async function uploadUserProfileImage(file) {
  if (!file) {
    throw new ApiError('Please select an image file to upload.')
  }

  const formData = new FormData()
  formData.append('profileImage', file)

  const data = await apiRequest(AUTH_CONFIG.endpoints.profile, {
    method: 'PUT',
    body: formData,
    token: getAccessToken(),
  })

  const payload = unwrapPayload(data)
  const user = payload?.user ?? payload

  if (!user || typeof user !== 'object' || (!user.id && !user.email)) {
    try {
      return await fetchCurrentUser()
    } catch {
      return user || payload
    }
  }

  return user
}

export function patchSessionUser(updates = {}) {
  const session = getSession()
  if (!session) return null

  const next = { ...session, ...updates }
  persistSession(next, getRememberMePreference())
  return next
}

export function mapApiUserToAdminProfile(user) {
  const fullName =
    user.fullName?.trim() ||
    [user.firstName, user.lastName].filter(Boolean).join(' ').trim()

  let firstName = user.firstName ?? ''
  let lastName = user.lastName ?? ''
  if (!firstName && !lastName && fullName) {
    const parts = fullName.split(' ')
    firstName = parts[0] || ''
    lastName = parts.slice(1).join(' ') || ''
  }

  return {
    id: user.id ?? user._id ?? null,
    displayName: fullName || user.email || '',
    displayEmail: user.email ?? '',
    name: fullName,
    firstName,
    lastName,
    email: user.email ?? '',
    phone: user.phoneNumber ?? '',
    houseNumber: user.houseNumber ?? '',
    streetName: user.streetName ?? '',
    region: user.county || user.region || '',
    county: user.county || user.region || '',
    city: user.city ?? '',
    zipCode: user.postcode || user.zipCode || '',
    postcode: user.postcode || user.zipCode || '',
    address: user.address ?? '',
    avatarUrl: user.profileImage ?? null,
    warehouses: user.warehouses ?? [],
    tokenBalance: user.tokenBalance ?? 0,
    tradesmanProfile: user.tradesmanProfile ?? null,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }
}

export function mapApiUserToUserProfile(user) {
  const fullName =
    user.fullName?.trim() ||
    [user.firstName, user.lastName].filter(Boolean).join(' ').trim()

  let firstName = user.firstName ?? ''
  let lastName = user.lastName ?? ''
  if (!firstName && !lastName && fullName) {
    const parts = fullName.split(' ')
    firstName = parts[0] || ''
    lastName = parts.slice(1).join(' ') || ''
  }

  return {
    id: user.id ?? user._id ?? null,
    displayName: fullName || user.email || '',
    displayEmail: user.email ?? '',
    name: fullName,
    firstName,
    lastName,
    email: user.email ?? '',
    phone: user.phoneNumber ?? '',
    houseNumber: user.houseNumber ?? '',
    streetName: user.streetName ?? '',
    region: user.county || user.region || '',
    county: user.county || user.region || '',
    city: user.city ?? '',
    zipCode: user.postcode || user.zipCode || '',
    postcode: user.postcode || user.zipCode || '',
    address: user.address ?? '',
    avatarUrl: user.profileImage ?? null,
    tokenBalance: user.tokenBalance ?? 0,
    tradesmanProfile: user.tradesmanProfile ?? null,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }
}

export function mapApiUserToTradesmanProfile(user) {
  const fullName =
    user.fullName?.trim() ||
    [user.firstName, user.lastName].filter(Boolean).join(' ').trim()

  let firstName = user.firstName ?? ''
  let lastName = user.lastName ?? ''
  if (!firstName && !lastName && fullName) {
    const parts = fullName.split(' ')
    firstName = parts[0] || ''
    lastName = parts.slice(1).join(' ') || ''
  }

  return {
    id: user.id ?? user._id ?? null,
    displayName: fullName || user.tradesmanProfile?.businessName || user.email || '',
    displayEmail: user.email ?? '',
    name: fullName,
    firstName,
    lastName,
    email: user.email ?? '',
    phone: user.phoneNumber ?? '',
    houseNumber: user.houseNumber ?? '',
    streetName: user.streetName ?? '',
    region: user.county || user.region || '',
    county: user.county || user.region || '',
    city: user.city ?? '',
    zipCode: user.postcode || user.zipCode || '',
    postcode: user.postcode || user.zipCode || '',
    address: user.address ?? '',
    avatarUrl: user.profileImage ?? null,
    tokenBalance: user.tokenBalance ?? 0,
    tradesmanProfile: user.tradesmanProfile ?? null,
    warehouses: user.warehouses ?? [],
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }
}

const PROFILE_MAPPERS = {
  admin: mapApiUserToAdminProfile,
  user: mapApiUserToUserProfile,
  tradesman: mapApiUserToTradesmanProfile,
}

export function mapApiUserToProfile(user, role = 'admin') {
  const mapper = PROFILE_MAPPERS[role] ?? mapApiUserToAdminProfile
  return mapper(user)
}

function getSessionNameFromProfile(profile) {
  const fromParts = [profile.firstName, profile.lastName].filter(Boolean).join(' ').trim()
  if (fromParts) return fromParts

  return profile.name ?? profile.displayName ?? profile.email ?? ''
}

export { getSessionNameFromProfile }

export function validatePasswordChange({
  currentPassword,
  newPassword,
  confirmPassword,
  requireCurrent = true,
}) {
  if (requireCurrent && !currentPassword?.trim()) {
    return 'Current password is required.'
  }

  if (!newPassword?.trim()) {
    return 'New password is required.'
  }

  if (!confirmPassword?.trim()) {
    return 'Please confirm your new password.'
  }

  if (newPassword.length < 8) {
    return 'New password must be at least 8 characters.'
  }

  if (newPassword !== confirmPassword) {
    return 'New password and confirmation do not match.'
  }

  if (requireCurrent && newPassword === currentPassword) {
    return 'New password must be different from your current password.'
  }

  return null
}

export async function changeUserPassword({
  currentPassword,
  newPassword,
  confirmPassword,
}) {
  return apiRequest(AUTH_CONFIG.endpoints.changePassword, {
    method: 'PUT',
    body: {
      currentPassword,
      newPassword,
      confirmPassword,
    },
    token: getAccessToken(),
  })
}

export { ApiError, getDashboardHome, getErrorMessage }
