import { Link } from 'react-router'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '@/auth/AuthProvider'
import { tradesmanNeedsKyc } from '@/auth/kyc'

export default function KycBanner() {
  const { session } = useAuth()

  if (!tradesmanNeedsKyc(session)) return null

  const rejected = String(session.kycStatus).toUpperCase() === 'REJECTED'

  return (
    <div
      className={`mb-4 rounded-xl border px-4 py-3 text-sm ${
        rejected
          ? 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
          : 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <ShieldAlert className="size-4 shrink-0" />
        <p className="flex-1">
          {rejected
            ? 'Identity verification was not approved. You cannot buy jobs or send quotes until you try again.'
            : 'Complete identity verification to buy jobs and send quotes.'}
        </p>
        <Link
          to="/auth/verify-identity"
          className="font-semibold underline decoration-current underline-offset-2"
        >
          Verify now
        </Link>
      </div>
    </div>
  )
}
