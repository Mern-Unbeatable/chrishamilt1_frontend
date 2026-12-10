import { useCallback, useEffect, useState } from 'react'
import { AUTH_CONFIG } from '@/auth/authConfig'
import {
  fetchCurrentUser,
  mapApiUserToProfile,
} from '@/auth/authService'
import { useAuth } from '@/auth/AuthProvider'
import BadgesSection from '@/components/forms/BadgesSection'
import PortfolioSection from '@/components/forms/PortfolioSection'
import ProfileSettings from '@/components/forms/ProfileSettings/ProfileSettings'
import { DEMO_TRADESMAN_PROFILE } from '@/data/demoData'
import { showApiErrorFromError } from '@/helpers/showAppAlert'
import { submitAvatarUpload } from '@/helpers/submitAvatarUpload'
import { submitPasswordChange } from '@/helpers/submitPasswordChange'
import { submitProfileUpdate } from '@/helpers/submitProfileUpdate'

export default function TradesmanProfilePage() {
  const useApi = !AUTH_CONFIG.useDemoAuth
  const { refreshSession } = useAuth()

  const [profile, setProfile] = useState(DEMO_TRADESMAN_PROFILE)
  const [loading, setLoading] = useState(useApi)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!useApi) return undefined

    let cancelled = false

    async function loadProfile() {
      setLoading(true)
      setLoadError('')

      try {
        const user = await fetchCurrentUser()
        if (!cancelled) {
          setProfile(mapApiUserToProfile(user, 'tradesman'))
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err?.message || 'Unable to load profile.')
          await showApiErrorFromError(err, 'Unable to load profile')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      cancelled = true
    }
  }, [useApi])

  const handleUpdateProfile = useCallback(
    async (payload) => {
      const updatedProfile = await submitProfileUpdate(payload, { role: 'tradesman' })

      if (updatedProfile) {
        setProfile(updatedProfile)
        refreshSession()
      }
    },
    [refreshSession],
  )

  const handleUploadAvatar = useCallback(
    async (file) => {
      const updatedProfile = await submitAvatarUpload(file, { role: 'tradesman' })

      if (updatedProfile) {
        setProfile(updatedProfile)
        refreshSession()
      }

      return updatedProfile
    },
    [refreshSession],
  )

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-16 text-center">
        <p className="text-sm text-[#64748B]">Loading profile…</p>
      </div>
    )
  }

  if (loadError && useApi) {
    return (
      <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-6 py-12 text-center">
        <p className="text-base font-semibold text-[#B91C1C]">{loadError}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ProfileSettings
        role="tradesman"
        value={profile}
        onChange={setProfile}
        passwordMode={useApi ? 'full' : undefined}
        onUpdateProfile={handleUpdateProfile}
        onUploadAvatar={handleUploadAvatar}
        onChangePassword={(passwords) =>
          submitPasswordChange(passwords, { requireCurrent: useApi })
        }
      />

      <BadgesSection
        editable
        description="Select your trade accreditations. Logos are added automatically — no image upload needed."
      />

      <PortfolioSection
        editable
        forSelf
        description="Upload photos of your completed jobs so customers can review your work before hiring."
      />
    </div>
  )
}
