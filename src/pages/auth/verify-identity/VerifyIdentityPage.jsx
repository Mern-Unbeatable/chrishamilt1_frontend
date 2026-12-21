import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { registerImage } from '@/assets/authImages'
import AuthHeroImage from '@/components/auth/AuthHeroImage'
import { useAuth } from '@/auth/AuthProvider'
import { tradesmanNeedsKyc } from '@/auth/kyc'
import { getTradesmanHomePath } from '@/auth/tradesmanSubscription'
import {
  fetchSumsubAccessToken,
  fetchSumsubStatus,
  loadSumsubSdk,
} from '@/services/sumsubApi'

export default function VerifyIdentityPage() {
  const navigate = useNavigate()
  const { session, updateSession } = useAuth()
  const containerRef = useRef(null)
  const sdkRef = useRef(null)
  const [error, setError] = useState('')
  const [status, setStatus] = useState(session?.kycStatus || 'PENDING')
  const [loading, setLoading] = useState(true)

  const applyStatus = useCallback(
    (nextStatus) => {
      if (!nextStatus) return
      setStatus(nextStatus)
      updateSession?.({ kycStatus: nextStatus, isVerified: nextStatus === 'APPROVED' })
      if (nextStatus === 'APPROVED') {
        navigate(getTradesmanHomePath(), { replace: true })
      }
    },
    [navigate, updateSession],
  )

  const refreshStatus = useCallback(async () => {
    try {
      const result = await fetchSumsubStatus()
      applyStatus(result?.kycStatus)
      return result?.kycStatus
    } catch {
      return null
    }
  }, [applyStatus])

  const sessionId = session?.id
  const sessionRole = session?.role
  const sessionEmail = session?.email
  const alreadyApproved = session?.kycStatus === 'APPROVED'

  useEffect(() => {
    if (!sessionId || sessionRole !== 'tradesman' || alreadyApproved) return undefined

    let cancelled = false
    let widget = null

    async function launch() {
      setError('')
      setLoading(true)

      try {
        const [snsWebSdk, tokenPayload] = await Promise.all([
          loadSumsubSdk(),
          fetchSumsubAccessToken(),
        ])

        if (cancelled) return

        if (tokenPayload?.kycStatus === 'APPROVED') {
          applyStatus('APPROVED')
          return
        }

        if (!snsWebSdk || !containerRef.current) {
          throw new Error('Unable to start identity verification.')
        }

        widget = snsWebSdk
          .init(tokenPayload.token, async () => {
            const refreshed = await fetchSumsubAccessToken()
            return refreshed?.token
          })
          .withConf({
            lang: 'en',
            email: sessionEmail,
          })
          .withOptions({ addViewportTag: false, adaptIframeHeight: true })
          .on('idCheck.onApplicantSubmitted', () => {
            applyStatus('PENDING')
          })
          .on('idCheck.onApplicantStatusChanged', (payload) => {
            const answer = String(payload?.reviewResult?.reviewAnswer || '').toUpperCase()
            if (answer === 'GREEN') applyStatus('APPROVED')
            if (answer === 'RED') applyStatus('REJECTED')
          })
          .build()

        sdkRef.current = widget
        widget.launch(containerRef.current)
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Unable to start identity verification. Please try again.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    launch()

    const poll = window.setInterval(() => {
      refreshStatus()
    }, 8000)

    return () => {
      cancelled = true
      window.clearInterval(poll)
      try {
        widget?.destroy?.()
      } catch {
        // SDK destroy is optional depending on version.
      }
    }
  }, [alreadyApproved, applyStatus, refreshStatus, sessionEmail, sessionId, sessionRole])

  if (!session) {
    return <Navigate to="/auth/login" replace />
  }

  if (session.role !== 'tradesman') {
    return <Navigate to="/" replace />
  }

  if (status === 'APPROVED' && !tradesmanNeedsKyc({ ...session, kycStatus: status })) {
    return <Navigate to={getTradesmanHomePath()} replace />
  }

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <Link
        to={getTradesmanHomePath()}
        className="fixed top-5 right-6 z-50 flex items-center gap-1.5 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
      >
        <ArrowLeft className="size-4" />
        Dashboard
      </Link>
      <AuthHeroImage src={registerImage} />

      <div className="flex justify-center bg-white px-6 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-[40rem]">
          <div className="mb-6 flex items-start gap-3">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2FF] text-btn-primary">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-[#111827]">
                Verify your identity
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Tradesmen must complete ID and liveness verification before buying jobs or sending
                quotes. This usually takes a couple of minutes.
              </p>
            </div>
          </div>

          {status === 'REJECTED' ? (
            <p className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
              Verification was not approved. Please try again with a clear photo of your ID and a
              live selfie.
            </p>
          ) : null}

          {status === 'PENDING' && !loading && !error ? (
            <p className="mb-4 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm text-[#1D4ED8]">
              After you submit, we review your documents automatically. You can use the dashboard
              while you wait, but quoting stays locked until you are approved.
            </p>
          ) : null}

          {error ? (
            <p className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
              {error}
            </p>
          ) : null}

          {loading ? (
            <p className="mb-4 text-sm text-[#64748B]">Preparing secure verification…</p>
          ) : null}

          <div ref={containerRef} className="min-h-[640px] w-full" />

          <p className="mt-6 text-center text-sm text-[#64748B]">
            You can continue to your{' '}
            <Link to={getTradesmanHomePath()} className="font-semibold text-btn-primary hover:underline">
              dashboard
            </Link>{' '}
            and come back to this page anytime.
          </p>
        </div>
      </div>
    </div>
  )
}
