import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import Logo from '@/components/Logo'
import { fetchContactSettings, DEFAULT_CONTACT_SETTINGS } from '@/services/adminSettingsApi'

const CUSTOMER_LINKS = [
  { label: 'Post a Job', to: '/auth/signup' },
  { label: 'Browse Jobs', to: '/jobs' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Safety & Trust', to: '/about' },
  { label: 'Customer Reviews', to: '/about' },
]

const TRADESMAN_LINKS = [
  { label: 'Join as a Tradesman', to: '/auth/signup' },
  { label: 'How Leads Work', to: '/how-it-works' },
  { label: 'Token Packages', to: '/pricing' },
  { label: 'Verification Process', to: '/about' },
  { label: 'Success Stories', to: '/about' },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-of-service' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
]

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    text: '2 enterprise house, barking, London IG11 0JZ, United Kingdom',
  },
  {
    icon: Phone,
    text: '07392225536',
    href: 'tel:07392225536',
  },
  {
    icon: Mail,
    text: 'admin@tradersinloop.co.uk',
    href: 'mailto:admin@tradersinloop.co.uk',
  },
]

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/people/Traders-in-loop-Ltd/61596088145284/',
    Icon: FaFacebookF,
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/tradersinloop?s=11',
    Icon: FaXTwitter,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/til.tradersinloop?vrfl=MW5zYndlZWRlZHEwYQ%3D%3D&utm_source=qr',
    Icon: FaInstagram,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chris-hamilton-a44880448?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    Icon: FaLinkedinIn,
  },
]

function FooterLinkColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-[#111827]">{title}</h3>
      <ul className="mt-5 space-y-3.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-sm text-[#374151] transition-colors hover:text-btn-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [contact, setContact] = useState(DEFAULT_CONTACT_SETTINGS)

  useEffect(() => {
    let cancelled = false
    fetchContactSettings()
      .then((data) => {
        if (!cancelled && data) {
          setContact(data)
        }
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  const contactItems = [
    {
      icon: MapPin,
      text: contact.address || DEFAULT_CONTACT_SETTINGS.address,
    },
    {
      icon: Phone,
      text: contact.phone || DEFAULT_CONTACT_SETTINGS.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s+/g, '')}` : undefined,
    },
    {
      icon: Mail,
      text: contact.email || DEFAULT_CONTACT_SETTINGS.email,
      href: contact.email ? `mailto:${contact.email}` : undefined,
    },
  ]

  return (
    <footer className="bg-[#EBF2FF]">
      <div className="container mx-auto px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="max-w-70">
            <Logo />
            <p className="mt-5 text-sm leading-6 text-[#4B5563]">
              The UK&apos;s trusted marketplace connecting customers with verified
              tradesmen. Free to post, quality guaranteed.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full bg-btn-primary text-sm text-white transition-colors hover:bg-[#0150CC]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <FooterLinkColumn title="For Customers" links={CUSTOMER_LINKS} />
          <FooterLinkColumn title="For Tradesmen" links={TRADESMAN_LINKS} />

          <div>
            <h3 className="text-base font-semibold text-[#111827]">Contact Us</h3>
            <ul className="mt-5 space-y-4">
              {contactItems.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-btn-primary">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm leading-6 text-[#374151] transition-colors hover:text-btn-primary"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm leading-6 text-[#374151]">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#D1D5DB]/70">
          <div className="flex flex-col items-start justify-between gap-4 pt-8 md:flex-row md:items-center">
            <p className="text-sm text-[#4B5563]">
              © {currentYear} TradersIn loop. All rights reserved. Registered in
              England &amp; Wales.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#374151] transition-colors hover:text-btn-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
