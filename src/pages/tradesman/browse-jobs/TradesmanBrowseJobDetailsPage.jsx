import { useEffect, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import JobDetails from '@/components/data-display/JobDetails'
import SendQuoteModal from '@/components/data-display/SendQuoteModal'
import { getAccessToken } from '@/auth/authService'
import { DEMO_BROWSE_JOBS, DEMO_JOB_DETAILS } from '@/data/demoData'
import { submitQuoteCreate } from '@/helpers/submitQuoteCreate'
import useTradesmanTokenGate from '@/hooks/useTradesmanTokenGate'
import JobDetailsCustomer from '@/pages/public/jobs/sections/JobDetailsCustomer'
import JobDetailsSummary from '@/pages/public/jobs/sections/JobDetailsSummary'
import {
  fetchPublicJobDetails,
  isPublicJobsApiEnabled,
} from '@/services/publicJobsApi'
import {
  fetchTradesmanAvailableTokens,
  resolveQuoteTokenCost,
} from '@/services/tradesmanWalletApi'

function buildDemoJobDetails(browseJob) {
  return {
    ...DEMO_JOB_DETAILS,
    id: browseJob.id,
    title: browseJob.title,
    location: browseJob.location,
    price: browseJob.priceRange,
    category: browseJob.category,
    postedAt: browseJob.postedAt,
    leadPrice: browseJob.leadPrice ?? browseJob.tokenCost ?? 1,
  }
}

export default function TradesmanBrowseJobDetailsPage() {
  const navigate = useNavigate()
  const { jobId } = useParams()
  const useApi = isPublicJobsApiEnabled()
  const [quoteModalOpen, setQuoteModalOpen] = useState(false)
  const { checking, requireTokensForAction, promptBuyTokens } = useTradesmanTokenGate()

  const demoBrowseJob = DEMO_BROWSE_JOBS.find((item) => item.id === jobId)
  const [job, setJob] = useState(
    useApi ? null : demoBrowseJob ? buildDemoJobDetails(demoBrowseJob) : null,
  )
  const [loading, setLoading] = useState(useApi)
  const [error, setError] = useState('')
  const [tokensAvailable, setTokensAvailable] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function checkTokens() {
      try {
        const bal = await fetchTradesmanAvailableTokens()
        if (!cancelled) setTokensAvailable(bal)
      } catch {
        if (!cancelled) setTokensAvailable(0)
      }
    }

    checkTokens()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!useApi) {
      const demoJob = DEMO_BROWSE_JOBS.find((item) => item.id === jobId)
      setJob(demoJob ? buildDemoJobDetails(demoJob) : null)
      setLoading(false)
      setError('')
      return undefined
    }

    let cancelled = false

    async function loadJob() {
      setLoading(true)
      setError('')

      try {
        const data = await fetchPublicJobDetails(jobId, { token: getAccessToken() })
        if (!cancelled) setJob(data)
      } catch (err) {
        if (!cancelled) {
          setJob(null)
          setError(err?.message || 'Unable to load job details.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadJob()

    return () => {
      cancelled = true
    }
  }, [useApi, jobId])

  const requiredTokens = resolveQuoteTokenCost(job)
  const isLocked = tokensAvailable !== null && tokensAvailable < requiredTokens

  const handleUnlockClick = async () => {
    await promptBuyTokens(tokensAvailable ?? 0, requiredTokens)
  }

  const handleMessageClick = async () => {
    if (isLocked) {
      await handleUnlockClick()
      return
    }
    navigate('/tradesman/messages', {
      state: {
        customerId: job?.customer?.id ?? null,
        jobId: job?.id ?? null,
      },
    })
  }

  const handleSendQuoteClick = async () => {
    const allowed = await requireTokensForAction(job)
    if (allowed) {
      setQuoteModalOpen(true)
    }
  }

  const handleSubmitQuote = async (form) => {
    const allowed = await requireTokensForAction(job)
    if (!allowed) {
      setQuoteModalOpen(false)
      return null
    }

    const result = await submitQuoteCreate(jobId, form)

    if (result?.needsTokens) {
      setQuoteModalOpen(false)
      await promptBuyTokens(0, resolveQuoteTokenCost(job))
      return null
    }

    return result
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Link
          to="/tradesman/browse-jobs"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
        >
          <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
          Back
        </Link>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-16 text-center">
          <p className="text-sm text-[#64748B]">Loading job details…</p>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="space-y-6">
        <Link
          to="/tradesman/browse-jobs"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
        >
          <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
          Back
        </Link>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#111827]">
            {error || 'Job not found'}
          </p>
          <p className="mt-2 text-sm text-[#64748B]">
            This lead may have been removed or is no longer available.
          </p>
          <Link
            to="/tradesman/browse-jobs"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-btn-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0150CC]"
          >
            Back to browse jobs
          </Link>
        </div>
      </div>
    )
  }

  const isOpenJob =
    String(job.statusCode || job.status || '')
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, '_') === 'OPEN'

  if (!isOpenJob) {
    return (
      <div className="space-y-6">
        <Link
          to="/tradesman/browse-jobs"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
        >
          <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
          Back
        </Link>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#111827]">
            This job is no longer open
          </p>
          <p className="mt-2 text-sm text-[#64748B]">
            You can only submit quotes on open jobs. Check browse jobs for new leads.
          </p>
          <Link
            to="/tradesman/browse-jobs"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-btn-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0150CC]"
          >
            Back to browse jobs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-6">
        <Link
          to="/tradesman/browse-jobs"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
        >
          <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
          Back
        </Link>

        <JobDetailsSummary
          job={job}
          onMessage={handleMessageClick}
          messageLabel="Message"
          messageDisabled={checking}
          onSendQuote={isLocked ? handleUnlockClick : handleSendQuoteClick}
          sendQuoteLabel={
            checking
              ? 'Checking…'
              : isLocked
                ? `Buy Tokens to Unlock (${requiredTokens} Tokens)`
                : 'Quotation'
          }
          sendQuoteDisabled={checking}
        />
        <JobDetailsCustomer
          customer={job.customer}
          isLocked={isLocked}
          showLockedPrompt={true}
          tokenCost={requiredTokens}
          availableTokens={tokensAvailable}
          onUnlock={handleUnlockClick}
        />

        <JobDetails
          job={job}
          showSummary={false}
          showTradesman={false}
          isLocked={isLocked}
          showLockedPrompt={true}
          onUnlock={handleUnlockClick}
        />
      </div>

      <SendQuoteModal
        open={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        jobTitle={job.title}
        customerBudget={job.price}
        onSubmit={handleSubmitQuote}
        onViewQuotes={() => {
          setQuoteModalOpen(false)
          navigate('/tradesman/quotes')
        }}
      />
    </>
  )
}
