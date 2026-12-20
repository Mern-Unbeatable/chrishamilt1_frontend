import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { registerImage } from '@/assets/authImages'
import AuthHeroImage from '@/components/auth/AuthHeroImage'
import { useAuth } from '@/auth/AuthProvider'
import { resolvePostAuthPath } from '@/auth/postAuthRedirect'

const VALID_ROLES = new Set(['customer', 'tradesman'])

const INPUT_CLASS =
  'h-12 w-full rounded-lg border-0 bg-[#EBF2FF] px-4 text-sm text-[#111827] outline-none transition-colors placeholder:text-[#94A3B8] focus:ring-2 focus:ring-btn-primary/20'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  houseNumber: '',
  streetName: '',
  city: '',
  county: '',
  postcode: '',
  password: '',
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [searchParams] = useSearchParams()
  const role = searchParams.get('role')

  const [form, setForm] = useState(INITIAL_FORM)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!role || !VALID_ROLES.has(role)) {
    return <Navigate to="/auth/signup" replace />
  }

  const roleLabel = role === 'tradesman' ? 'Tradesman' : 'Customer'

  const setField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await register({
        fullName: form.fullName,
        email: form.email,
        phoneNumber: form.phone,
        houseNumber: form.houseNumber,
        streetName: form.streetName,
        city: form.city,
        county: form.county,
        postcode: form.postcode,
        password: form.password,
        role,
      })

      if (result.autoLogin && result.session) {
        navigate(resolvePostAuthPath(result.session), { replace: true })
        return
      }

      navigate('/auth/login', {
        replace: true,
        state: { registered: true, email: form.email.trim() },
      })
    } catch (err) {
      setError(err?.message || 'Unable to create your account. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <Link
        to="/auth/signup"
        className="fixed top-5 right-6 z-50 flex items-center gap-1.5 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
      >
        <ArrowLeft className="size-4" />
        Back
      </Link>
      <AuthHeroImage src={registerImage} />

      <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-100">
          <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-[#111827] sm:text-[2rem]">
            Create your Account
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">Signing up as {roleLabel}</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {error ? (
              <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
                {error}
              </p>
            ) : null}

            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-sm font-medium text-[#374151]">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={setField('fullName')}
                placeholder="Enter your full name"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-[#374151]">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={setField('email')}
                placeholder="Enter your email"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm font-medium text-[#374151]">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={setField('phone')}
                placeholder="Enter your phone number"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="houseNumber" className="block text-sm font-medium text-[#374151]">
                  Flat / House no
                </label>
                <input
                  id="houseNumber"
                  type="text"
                  autoComplete="address-line1"
                  value={form.houseNumber}
                  onChange={setField('houseNumber')}
                  placeholder="Enter your flat / house no"
                  required
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="postcode" className="block text-sm font-medium text-[#374151]">
                  Postcode
                </label>
                <input
                  id="postcode"
                  type="text"
                  autoComplete="postal-code"
                  value={form.postcode}
                  onChange={setField('postcode')}
                  placeholder="Enter your postcode"
                  required
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="streetName" className="block text-sm font-medium text-[#374151]">
                Street name
              </label>
              <input
                id="streetName"
                type="text"
                autoComplete="address-line2"
                value={form.streetName}
                onChange={setField('streetName')}
                placeholder="Enter your street name"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="city" className="block text-sm font-medium text-[#374151]">
                City
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                value={form.city}
                onChange={setField('city')}
                placeholder="Enter your city"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="county" className="block text-sm font-medium text-[#374151]">
                County
              </label>
              <input
                id="county"
                type="text"
                autoComplete="address-level1"
                value={form.county}
                onChange={setField('county')}
                placeholder="Enter your county"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-[#374151]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={setField('password')}
                  placeholder="Write a strong password"
                  required
                  minLength={8}
                  className={`${INPUT_CLASS} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-[#94A3B8] transition-colors hover:text-[#64748B]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="size-4.5" strokeWidth={1.75} />
                  ) : (
                    <Eye className="size-4.5" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6! inline-flex h-12 w-full items-center justify-center rounded-lg bg-btn-primary text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#0150CC] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[#64748B]">
            Already have an account?{' '}
            <Link to="/auth/login" className="font-semibold text-btn-primary hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
