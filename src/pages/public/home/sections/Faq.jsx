import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/helpers/cn'

const FAQ_ITEMS = [
  {
    id: '1',
    question: 'What is TIL Traders in Loop Ltd?',
    paragraphs: [
      'TIL Traders in Loop Ltd is an online platform designed to connect homeowners with skilled tradespeople. Our aim is to make it easier for customers to find professionals for their home improvement, repair and maintenance projects.',
    ],
  },
  {
    id: '2',
    question: 'Who can use the TIL Traders in Loop platform?',
    paragraphs: [
      'Our platform is designed for everyone involved in home improvement and property maintenance. Homeowners can use our platform to find suitable tradespeople, while professional tradespeople can register to showcase their services and connect with potential customers.',
    ],
  },
  {
    id: '3',
    question: 'How do homeowners find a tradesperson?',
    paragraphs: [
      'Homeowners can use our online platform to explore available services, browse tradespeople and connect with professionals who match their project requirements.',
    ],
  },
  {
    id: '4',
    question: 'How can tradespeople join TIL Traders in Loop?',
    paragraphs: [
      'Tradespeople can register for free on our platform, create their professional profile and provide information about their skills, experience, qualifications and services.',
      'Once registered, members can purchase token packages to access and buy available job leads.',
    ],
  },
  {
    id: '5',
    question: 'Is it free to register?',
    paragraphs: [
      'Absolutely! Registration is completely FREE for both homeowners and tradespeople.',
      'TIL Traders in Loop operates a token-based system for tradespeople. Registered tradespeople can purchase token packages, which they use to buy job leads and activate opportunities that match their skills and business requirements.',
      'Homeowners can register and post their job requirements without a registration fee. Please visit our registration page for further information about available token packages.',
    ],
  },
  {
    id: '6',
    question: 'What types of tradespeople can join?',
    paragraphs: [
      'We welcome professionals from a wide range of trades and property services, including:',
    ],
    list: [
      'Plumbers',
      'Painters and decorators',
      'Electricians',
      'Builders',
      'Carpenters',
      'Roofers',
      'Plasterers',
      'Gardeners',
      'Heating engineers',
      'General maintenance professionals',
      'Locksmiths',
      'Swimming pool specialists',
      'Loft conversion specialists',
      'Window fitters',
      'Security system installers',
      'Flooring specialists',
      'Tilers',
      'Cleaning professionals',
      'Handymen and DIY specialists',
    ],
    closingParagraphs: [
      'If your trade or service relates to property improvement, maintenance or repair, TIL Traders in Loop could be the right platform for you.',
    ],
  },
  {
    id: '7',
    question: 'Can homeowners request quotes?',
    paragraphs: [
      'Yes! Homeowners can post their job requirements and connect with suitable tradespeople. Interested professionals can purchase relevant job leads and contact homeowners to discuss the work and provide quotations.',
    ],
  },
  {
    id: '8',
    question: 'Are tradespeople vetted?',
    paragraphs: [
      'Yes. TIL Traders in Loop carries out identity verification checks on tradespeople registering on our platform. This includes facial verification and identity document checks.',
      'Although we take steps to verify the identity of our members, homeowners should always check relevant qualifications, insurance, experience and professional credentials before agreeing to any work.',
    ],
  },
  {
    id: '9',
    question: 'Does TIL Traders in Loop carry out the work?',
    paragraphs: [
      'No. TIL Traders in Loop Ltd operates as an online platform that connects homeowners with independent tradespeople.',
      'All work is carried out by the independent tradesperson appointed by the homeowner. Contracts, quotations, workmanship and arrangements for completing the work are between the homeowner and the tradesperson.',
    ],
  },
  {
    id: '10',
    question: 'How are payments handled?',
    paragraphs: [
      'Payment arrangements for the actual work should be agreed directly between the homeowner and the appointed tradesperson.',
      'Tradespeople purchase token packages through TIL Traders in Loop to access and buy job leads. These tokens are used for accessing business opportunities on the platform and are separate from payments for work carried out.',
    ],
  },
  {
    id: '11',
    question: 'Can I leave a review?',
    paragraphs: [
      'Where the review feature is available, homeowners can share feedback about their experience with tradespeople. Reviews help other customers make more informed decisions when choosing a professional.',
    ],
  },
  {
    id: '12',
    question: 'What if I have a problem with a tradesperson?',
    paragraphs: [
      'We encourage homeowners and tradespeople to communicate directly to resolve any issues relating to a job.',
      'For problems relating to your TIL Traders in Loop account, registration, tokens, job leads or use of the platform, you can contact our customer support team for assistance.',
    ],
  },
  {
    id: '13',
    question: 'Can tradespeople advertise their services?',
    paragraphs: [
      'Yes! TIL Traders in Loop gives tradespeople the opportunity to create a professional profile, showcase their skills and services, highlight their experience and connect with potential customers looking for their services.',
    ],
  },
  {
    id: '14',
    question: 'How do I contact TIL Traders in Loop?',
    paragraphs: [
      'You can contact our team through the Contact Us page on our website for general enquiries, technical support, registration assistance or questions about tokens and job leads.',
      'TIL Traders in Loop Ltd – Bringing Homeowners and Tradespeople Together.',
    ],
  },
  {
    id: '15',
    question: 'How do tokens work?',
    paragraphs: [
      'Our token-based system gives tradespeople complete flexibility when accessing job opportunities.',
      'Purchase tokens to unlock quality job leads across the UK and express your interest in jobs that match your trade and expertise.',
      'No monthly subscriptions, no hidden fees – simply pay for the opportunities you choose.',
    ],
  },
  {
    id: '16',
    question: 'Do purchased tokens expire?',
    paragraphs: [
      'No. Purchased tokens do not have an expiry date. You can use your available token balance whenever suitable job opportunities become available.',
    ],
  },
  {
    id: '17',
    question: 'Can I get a refund for unused tokens?',
    paragraphs: [
      'We believe in keeping things fair and transparent. We offer a 100% token refund for a purchased job lead if the homeowner confirms that they have not hired you for the job.',
      'Please contact our support team to request assistance with your refund.',
    ],
  },
  {
    id: '18',
    question: 'What happens if another tradesperson buys the same job lead?',
    paragraphs: [
      'We aim to make our platform fair for all tradespeople. If another tradesperson purchases the same job lead, we will refund 100% of the tokens you spent on that lead.',
    ],
  },
  {
    id: '19',
    question: 'What happens after I purchase a job lead?',
    paragraphs: [
      'Once you purchase a job lead, you can unlock the job details and access the available homeowner contact information, allowing you to express your interest and discuss the project directly with the homeowner.',
      'You can then arrange a quotation and discuss the job requirements with the customer.',
    ],
  },
  {
    id: '20',
    question: 'Are homeowners charged to post jobs?',
    paragraphs: [
      'Absolutely not! Posting a job on TIL Traders in Loop is 100% FREE for homeowners.',
      'Homeowners can register, submit their job requirements and connect with tradespeople without paying a job-posting fee.',
    ],
  },
  {
    id: '21',
    question: "Can I get my tokens back if a homeowner doesn't respond?",
    paragraphs: [
      'Yes. We understand that your time and money are valuable.',
      'If a homeowner does not respond after you purchase a job lead, our support team will make reasonable attempts to contact the homeowner on your behalf.',
      'We allow up to 3 days (72 hours) for the homeowner to respond. If there is no response within this period, we will refund 100% of the tokens spent on that job lead.',
    ],
  },
]

function FaqAnswer({ item }) {
  return (
    <div className="space-y-3 px-6 pb-5 text-sm leading-7 text-[#64748B]">
      {item.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {item.list ? (
        <ul className="space-y-2">
          {item.list.map((entry) => (
            <li key={entry} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-btn-primary" />
              <span>{entry}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {item.closingParagraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  )
}

export default function Faq() {
  const [openId, setOpenId] = useState(null)

  return (
    <section data-scroll-section className="bg-primary py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div data-scroll-header className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#111827] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-[#64748B] sm:text-lg">
            Welcome to TIL Traders in Loop Ltd, an online platform connecting homeowners with
            skilled, verified tradespeople. Whether you&apos;re looking for a professional to
            complete a home improvement project or you&apos;re a tradesperson looking for new
            business opportunities, we&apos;re here to make the process easier.
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-4xl flex-col gap-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id

            return (
              <div
                key={item.id}
                data-scroll-item
                className="overflow-hidden rounded-xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId((current) => (current === item.id ? null : item.id))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-medium text-[#111827] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'size-5 shrink-0 text-[#94A3B8] transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-200 ease-in-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <FaqAnswer item={item} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
