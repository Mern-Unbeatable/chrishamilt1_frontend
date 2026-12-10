export const LEGAL_COMPANY = {
  brand: 'Traders in Loop',
  legalName: 'TIL Traders in Loop Ltd',
  email: 'admin@tradersinloop.co.uk',
  privacyEmail: 'admin@tradersinloop.co.uk',
  address: '124 City Road, London, EC1V 2NX, United Kingdom',
  phone: '07392225536',
  website: 'https://www.tradersinloop.co.uk',
  companyNumber: '16792142',
  jurisdiction: 'England and Wales',
}

export const LEGAL_RELATED_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-of-service' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
]

export const LEGAL_DOCUMENTS = {
  privacy: {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    heroHighlight: 'Privacy',
    badge: 'Your data, explained clearly',
    summary:
      'How TIL Traders in Loop Ltd collects, uses, stores, protects and shares personal information when you visit our website, register an account or use our online platform.',
    lastUpdated: '24 November 2026',
    readMinutes: 16,
    sections: [
      {
        id: 'introduction',
        title: '1. Introduction',
        paragraphs: [
          `Welcome to ${LEGAL_COMPANY.legalName}.`,
          `At ${LEGAL_COMPANY.legalName} ("TIL Traders", "we", "us" or "our"), we respect your privacy and are committed to protecting your personal information.`,
          'This Privacy Policy explains how we collect, use, store, protect and share your personal information when you visit our website, register an account, use our online platform or communicate with us.',
          'TIL Traders operates an online platform connecting homeowners with independent tradespeople across the United Kingdom.',
          'We understand the importance of protecting personal information, particularly identity documents, facial verification information, contact details and payment information.',
          'Where we require consent for specific activities, we will request it separately.',
        ],
      },
      {
        id: 'who-we-are',
        title: '2. Who We Are',
        paragraphs: [
          'The organisation responsible for your personal information is:',
          `Company name: ${LEGAL_COMPANY.legalName}`,
          `Registered office: ${LEGAL_COMPANY.address}`,
          `Company registration number: ${LEGAL_COMPANY.companyNumber}`,
        ],
        links: [
          {
            label: 'Website',
            href: LEGAL_COMPANY.website,
            text: LEGAL_COMPANY.website,
          },
          {
            label: 'Privacy enquiries',
            href: `mailto:${LEGAL_COMPANY.privacyEmail}`,
            text: LEGAL_COMPANY.privacyEmail,
          },
        ],
        closingParagraphs: [
          `For data protection purposes, ${LEGAL_COMPANY.legalName} generally acts as the data controller for personal information collected and processed through our platform.`,
        ],
      },
      {
        id: 'personal-information-we-collect',
        title: '3. What Personal Information Do We Collect?',
        paragraphs: [
          'Depending on how you use our platform, we may collect the following information.',
        ],
        subsections: [
          {
            title: 'A. Homeowners',
            list: [
              'Full name.',
              'Email address.',
              'Telephone number.',
              'Property or job location.',
              'Job descriptions and project requirements.',
              'Photographs or supporting documents submitted with job requests.',
              'Account login information.',
              'Communications with tradespeople.',
              'Reviews, ratings and feedback.',
            ],
          },
          {
            title: 'B. Tradespeople',
            list: [
              'Full name.',
              'Business or trading name.',
              'Email address.',
              'Telephone number.',
              'Business address.',
              'Trade or professional category.',
              'Skills, experience and service descriptions.',
              'Qualifications and professional credentials.',
              'Insurance information, where provided or required.',
              'Profile photographs.',
              'Identity verification documents.',
              'Facial verification and biometric information.',
              'Account activity and job lead history.',
              'Token purchase and transaction records.',
            ],
          },
          {
            title: 'C. Payment and Token Information',
            paragraphs: [
              'Our platform operates a token-based system for tradespeople who wish to purchase and unlock job leads.',
              'When you purchase tokens, we may collect:',
            ],
            list: [
              'Token package selected.',
              'Number of tokens purchased.',
              'Transaction reference.',
              'Purchase date and time.',
              'Payment status.',
              'Billing information.',
              'Refund and transaction history.',
            ],
            closingParagraphs: [
              'We use Stripe as our payment processing provider. Payment card details are generally collected and processed through Stripe rather than stored directly by TIL Traders.',
            ],
          },
          {
            title: 'D. Technical Information',
            paragraphs: ['When you visit our website, we may automatically collect:'],
            list: [
              'IP address.',
              'Browser type and version.',
              'Device information.',
              'Operating system.',
              'Website usage information.',
              'Pages visited.',
              'Login activity.',
              'Cookies and similar tracking information.',
            ],
          },
        ],
      },
      {
        id: 'why-we-collect',
        title: '4. Why Do We Collect Your Information?',
        paragraphs: ['We collect and use personal information for the following purposes:'],
        list: [
          'Creating and managing homeowner and tradesperson accounts.',
          'Connecting homeowners with suitable tradespeople.',
          'Allowing homeowners to post jobs free of charge.',
          'Allowing tradespeople to purchase and unlock job leads.',
          'Processing token purchases and refunds.',
          'Carrying out identity and facial verification checks.',
          'Helping prevent fraudulent accounts and misleading activity.',
          'Providing customer support.',
          'Managing reviews, ratings and complaints.',
          'Maintaining platform security.',
          'Improving our website and services.',
          'Meeting our legal and regulatory obligations.',
          'Communicating important account and service updates.',
        ],
        closingParagraphs: [
          'We will only process personal information where we have an appropriate lawful basis under applicable data protection law.',
        ],
      },
      {
        id: 'identity-verification-facial-recognition',
        title: '5. Identity Verification and Automated Facial Recognition',
        paragraphs: [
          `At ${LEGAL_COMPANY.legalName}, we take identity verification seriously.`,
          'To help protect homeowners and tradespeople, we use an automated facial recognition service as part of our tradesperson identity verification process.',
          'This process may involve:',
        ],
        list: [
          'Collecting government-issued identity documents.',
          'Capturing a photograph or selfie of the tradesperson.',
          'Using automated facial recognition technology to compare facial information against the submitted identity document.',
          'Generating biometric information or facial templates for identity matching.',
          'Receiving automated verification results.',
          'Reviewing verification outcomes to help identify suspicious or fraudulent registrations.',
        ],
        subsections: [
          {
            title: 'How we use facial recognition information',
            paragraphs: [
              'The purpose of facial verification is to help establish that the person registering on our platform is the individual represented by the identity documents supplied.',
              'Facial recognition information may constitute special category biometric personal data under UK GDPR because it is processed to uniquely identify an individual.',
              'We will only process this information where we have established:',
            ],
            list: [
              'An appropriate lawful basis under Article 6 of UK GDPR.',
              'A separate applicable condition under Article 9 of UK GDPR.',
              'Any additional safeguards and documentation required by the Data Protection Act 2018.',
            ],
            closingParagraphs: [
              'Where we rely on explicit consent, we will obtain that consent separately and explain how it can be withdrawn.',
              'We will also assess the necessity and proportionality of using facial recognition technology and consider less intrusive alternatives.',
            ],
          },
          {
            title: 'Third-party verification providers',
            paragraphs: [
              'We may use specialist third-party identity verification providers to deliver automated facial recognition services on our behalf.',
              'These providers may process identity documents, facial images and biometric verification information according to their contractual arrangements and applicable data protection requirements.',
            ],
          },
          {
            title: 'Important information',
            paragraphs: [
              "Identity verification does not automatically confirm a tradesperson's qualifications, insurance, professional competence or standard of workmanship.",
              'We will take appropriate measures to protect identity documents, facial images and biometric information against unauthorised access, disclosure or misuse.',
            ],
          },
        ],
      },
      {
        id: 'how-we-share',
        title: '6. How Do We Share Your Information?',
        paragraphs: [
          'We may share personal information where necessary to operate our platform and provide our services.',
        ],
        subsections: [
          {
            title: 'A. Between Homeowners and Tradespeople',
            paragraphs: [
              'When a homeowner posts a job, relevant job information may be made available to suitable tradespeople through our platform.',
              'When a tradesperson purchases and unlocks a job lead, relevant homeowner contact and project information may be shared to allow the tradesperson to express interest and discuss the work.',
              'Likewise, relevant tradesperson profile information may be visible to homeowners.',
            ],
          },
          {
            title: 'B. Payment Processing – Stripe',
            paragraphs: [
              'We use Stripe to process payments for token packages purchased through our platform.',
              'When you make a payment, relevant information may be shared with Stripe, including:',
            ],
            list: [
              'Name and contact information.',
              'Payment amount.',
              'Transaction reference.',
              'Billing information.',
              'Payment method details.',
              'Transaction and refund status.',
            ],
            closingParagraphs: [
              'Stripe processes personal information in accordance with its own privacy policy and its applicable role as a data controller or data processor.',
              "You can read more about Stripe's privacy practices here:",
            ],
            links: [
              {
                href: 'https://stripe.com/gb/privacy',
                text: 'https://stripe.com/gb/privacy',
              },
            ],
          },
          {
            title: 'C. Other Service Providers',
            paragraphs: [
              'We may share information with trusted third-party service providers who help us operate our business, including:',
            ],
            list: [
              'Website hosting providers.',
              'Cloud storage providers.',
              'Identity verification providers.',
              'Payment processing providers.',
              'IT and technical support providers.',
              'Email and communication providers.',
              'Website analytics and security providers.',
            ],
            closingParagraphs: [
              'Where these organisations act as our data processors, we will put appropriate contractual data protection arrangements in place.',
            ],
          },
          {
            title: 'D. Legal Requirements',
            paragraphs: [
              'We may disclose personal information where required by law, court order, regulatory authorities or where necessary to protect our legal rights, users or the security of our platform.',
              'We do not sell your personal information to third parties.',
            ],
          },
        ],
      },
      {
        id: 'how-we-protect',
        title: '7. How Do We Protect Your Information?',
        paragraphs: [
          'We take appropriate technical and organisational measures to protect personal information against:',
        ],
        list: [
          'Unauthorised access.',
          'Accidental loss.',
          'Theft.',
          'Misuse.',
          'Unauthorised disclosure.',
          'Alteration or destruction.',
        ],
        closingParagraphs: [
          'Security measures may include access controls, password protection, encryption where appropriate, secure storage systems and restricted access to sensitive information.',
          'We also take particular care when handling identity documents and biometric information.',
          'However, no online platform or electronic storage system can be guaranteed to be completely secure.',
          'We encourage all users to keep their login details confidential and notify us if they suspect unauthorised access to their accounts.',
        ],
      },
      {
        id: 'how-long-we-keep',
        title: '8. How Long Do We Keep Your Information?',
        paragraphs: [
          'We only retain personal information for as long as reasonably necessary for the purposes for which it was collected, including legal, accounting, security and regulatory requirements.',
          'Different categories of information may have different retention periods. These may include:',
        ],
        list: [
          'Account information: for the duration of your account and a reasonable period afterwards where necessary.',
          'Identity verification documents: for the period necessary to complete verification and meet applicable legal or security requirements.',
          'Facial verification data: for the minimum period necessary for the disclosed verification purpose.',
          'Biometric templates: only for as long as necessary for the specified verification purpose and subject to applicable legal requirements.',
          'Payment and transaction records: for the period required by applicable financial, tax and accounting laws.',
          'Customer support communications: for as long as necessary to manage enquiries and resolve disputes.',
          'Technical and security records: for a period appropriate to security, troubleshooting and fraud prevention purposes.',
        ],
        closingParagraphs: [
          'When information is no longer required, we will securely delete it or anonymise it where appropriate.',
        ],
      },
      {
        id: 'cookies-website-tracking',
        title: '9. Cookies and Website Tracking',
        paragraphs: [
          'Our website may use cookies and similar technologies to improve your browsing experience.',
          'Cookies may help us:',
        ],
        list: [
          'Remember your preferences.',
          'Maintain account sessions.',
          'Improve website functionality.',
          'Understand how visitors use our website.',
          'Monitor website performance.',
          'Support website security.',
        ],
        closingParagraphs: [
          'Where required by law, we will ask for your consent before placing non-essential cookies or using similar tracking technologies.',
          "You can manage your cookie preferences through our website's cookie settings and your browser settings.",
        ],
      },
      {
        id: 'marketing-communications',
        title: '10. Marketing Communications',
        paragraphs: [
          'We may occasionally send you information about our platform, services, updates and relevant opportunities.',
          'Where required, we will obtain your consent before sending direct electronic marketing communications.',
        ],
        links: [
          {
            prefix:
              'You can unsubscribe from marketing emails at any time by using the unsubscribe link or contacting us at',
            href: `mailto:${LEGAL_COMPANY.privacyEmail}`,
            text: LEGAL_COMPANY.privacyEmail,
          },
        ],
        closingParagraphs: [
          'Please note that even if you unsubscribe from marketing communications, we may still send essential service messages relating to your account, transactions, security or important changes to our services.',
        ],
      },
      {
        id: 'your-data-protection-rights',
        title: '11. Your Data Protection Rights',
        paragraphs: ['Under applicable UK data protection law, you may have the following rights:'],
        list: [
          {
            label: 'Right of access:',
            text: 'You can request a copy of the personal information we hold about you.',
          },
          {
            label: 'Right to rectification:',
            text: 'You can ask us to correct inaccurate or incomplete information.',
          },
          {
            label: 'Right to erasure:',
            text: 'You can request that we delete your personal information where the law allows.',
          },
          {
            label: 'Right to restrict processing:',
            text: 'You can ask us to restrict how we use your personal information in certain circumstances.',
          },
          {
            label: 'Right to data portability:',
            text: 'You may request certain personal information in a commonly used electronic format.',
          },
          {
            label: 'Right to object:',
            text: 'You can object to certain types of processing, including processing based on legitimate interests and direct marketing.',
          },
        ],
        subsections: [
          {
            title: 'Right to withdraw consent:',
            paragraphs: [
              'Where we rely on your consent, you can withdraw it at any time. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.',
            ],
          },
          {
            title: 'Rights relating to automated decisions:',
            paragraphs: [
              'You may have rights where decisions are made solely through automated processing and have legal or similarly significant effects on you.',
            ],
          },
        ],
        links: [
          {
            prefix: 'To exercise your rights, contact us at',
            href: `mailto:${LEGAL_COMPANY.privacyEmail}`,
            text: LEGAL_COMPANY.privacyEmail,
          },
        ],
        closingParagraphs: [
          'We may need to verify your identity before responding to certain requests.',
          'We aim to respond within the applicable legal time limits.',
        ],
      },
      {
        id: 'third-party-websites-services',
        title: '12. Third-Party Websites and Services',
        paragraphs: [
          'Our platform may contain links to external websites, payment services or third-party providers.',
          'These websites and services operate under their own privacy policies and terms.',
          `${LEGAL_COMPANY.legalName} is not responsible for the privacy practices of external websites that we do not control.`,
          'We encourage users to review the relevant privacy policies before providing personal information to third parties.',
        ],
      },
      {
        id: 'childrens-privacy',
        title: "13. Children's Privacy",
        paragraphs: [
          'Our platform is intended for adults who are homeowners, property representatives or professional tradespeople.',
          'We do not knowingly collect personal information from children under the age of 18 for independent account registration.',
          'If we become aware that a child has provided personal information without appropriate authorisation, we will take reasonable steps to address the situation.',
        ],
      },
      {
        id: 'international-data-transfers',
        title: '14. International Data Transfers',
        paragraphs: [
          'Some of our third-party service providers, including payment and identity verification providers, may store or process personal information outside the United Kingdom.',
          'Where personal information is transferred internationally, we will ensure that appropriate legal safeguards are in place as required by UK data protection law.',
          'These safeguards may include UK adequacy regulations or approved contractual safeguards, where applicable.',
          'You can contact us if you would like further information about relevant international data transfers.',
        ],
      },
      {
        id: 'changes-to-privacy-policy',
        title: '15. Changes to This Privacy Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time to reflect changes to our business, website, technology, services or legal obligations.',
          'Any updated version will be published on our website with a revised last-updated date.',
          "Where changes are significant, we will take appropriate steps to bring them to users' attention.",
          'We encourage you to review this page periodically.',
        ],
      },
      {
        id: 'contact-us-privacy',
        title: '16. Contact Us',
        paragraphs: [
          'If you have any questions about this Privacy Policy, how we handle your personal information or wish to exercise your data protection rights, please contact us.',
          LEGAL_COMPANY.legalName,
          `Registered office: ${LEGAL_COMPANY.address}`,
          `Company registration number: ${LEGAL_COMPANY.companyNumber}`,
        ],
        links: [
          {
            label: 'Website',
            href: LEGAL_COMPANY.website,
            text: LEGAL_COMPANY.website,
          },
          {
            label: 'Email',
            href: `mailto:${LEGAL_COMPANY.email}`,
            text: LEGAL_COMPANY.email,
          },
        ],
      },
      {
        id: 'right-to-complain',
        title: '17. Right to Complain',
        paragraphs: [
          'If you are unhappy with how we have handled your personal information, we encourage you to contact us first so that we can investigate your concerns.',
          "You also have the right to complain to the UK's Information Commissioner's Office (ICO).",
        ],
        subsections: [
          {
            title: "Information Commissioner's Office (ICO)",
            links: [
              {
                label: 'Website',
                href: 'https://ico.org.uk/',
                text: 'https://ico.org.uk/',
              },
            ],
            closingParagraphs: [
              'Telephone: 0303 123 1113',
            ],
          },
        ],
        closingParagraphs: [
          'You can contact the ICO if you believe your personal information has been handled in a way that does not comply with applicable data protection law.',
        ],
        note: `${LEGAL_COMPANY.legalName} — Your privacy matters. We are committed to protecting your personal information and creating a safer, more trusted platform for homeowners and tradespeople across the UK.`,
      },
    ],
  },
  terms: {
    slug: 'terms-of-service',
    title: 'Terms & Conditions',
    heroHighlight: 'Terms',
    badge: 'Platform rules & responsibilities',
    summary:
      'The rules that apply when you access Traders in Loop, create an account, post a job, purchase tokens, or use any of our services.',
    lastUpdated: '1 December 2026',
    readMinutes: 14,
    sections: [
      {
        id: 'introduction',
        title: '1. Introduction',
        paragraphs: [
          `Welcome to ${LEGAL_COMPANY.brand}, operated by ${LEGAL_COMPANY.legalName} ("TIL", "we", "us" or "our").`,
          'Our platform is an online service designed to connect homeowners and customers with independent tradespeople across the United Kingdom.',
          'These Terms & Conditions explain the rules that apply when you access or use our website, create an account, post a job, purchase tokens or use any of our services.',
          'By accessing or using the platform, you agree to these Terms. If you do not agree, you must not use the platform.',
        ],
      },
      {
        id: 'who-can-use',
        title: '2. Who can use the platform?',
        list: [
          'The platform is intended for use within the United Kingdom.',
          'You must be at least 18 years old to register or use the platform.',
          'You must use the platform lawfully and in accordance with these Terms.',
          'You must provide accurate, complete and up-to-date information when creating an account.',
          'You must not create an account using false information or impersonate another person or business.',
        ],
        closingParagraphs: [
          'We may restrict or suspend access if we reasonably believe that these requirements have not been met.',
        ],
      },
      {
        id: 'accounts-security',
        title: '3. Accounts and security',
        paragraphs: [
          'Some platform features require you to create an account.',
          'You are responsible for:',
        ],
        list: [
          'Keeping your login details confidential.',
          'Maintaining the security of your account.',
          'Ensuring the information on your profile is accurate.',
          'Not allowing another person to misuse your account.',
        ],
        closingParagraphs: [
          'You must contact us promptly if you believe your account has been accessed without permission or someone is impersonating you or your business.',
          'We may request information or evidence to verify your identity, age or other relevant details where reasonably necessary to prevent fraud, protect users or meet legal obligations.',
          'Personal information is handled in accordance with our Privacy Policy.',
        ],
      },
      {
        id: 'our-service',
        title: '4. Our service',
        paragraphs: [
          'Traders in Loop provides an online platform through which:',
        ],
        list: [
          'Homeowners can register and post jobs.',
          'Tradespeople can register and create business profiles.',
          'Tradespeople can browse available job opportunities.',
          'Tradespeople can use purchased tokens to unlock job leads.',
          'Homeowners and tradespeople can communicate about potential work.',
        ],
        closingParagraphs: [
          'We provide the platform to help users connect. We do not carry out building, repair, maintenance or other trade work ourselves.',
        ],
      },
      {
        id: 'homeowners-customers',
        title: '5. Homeowners and customers',
        paragraphs: [
          'Homeowners can register and post jobs on the platform free of charge.',
          'When posting a job, you agree to:',
        ],
        list: [
          'Provide accurate information about the work required.',
          'Include relevant details to help tradespeople understand the project.',
          'Provide genuine contact details.',
          'Respond reasonably to communications from interested tradespeople.',
          'Not post misleading, fraudulent, unlawful or inappropriate content.',
        ],
        closingParagraphs: [
          'Posting a job does not guarantee that a tradesperson will respond or provide a quote.',
          'You are responsible for deciding whether a tradesperson is suitable for your project.',
        ],
      },
      {
        id: 'tradespeople-profiles',
        title: '6. Tradespeople and business profiles',
        paragraphs: [
          'Tradespeople may register and create profiles describing their skills, experience, services and business.',
          'By using the platform as a tradesperson, you agree to:',
        ],
        list: [
          'Provide accurate business and contact information.',
          'Describe your skills, qualifications and experience honestly.',
          'Hold any licences, registrations or insurance required for the work you undertake.',
          'Comply with applicable laws, regulations and industry standards.',
          'Treat customers professionally and respectfully.',
          'Honour any agreements you make directly with customers.',
        ],
        closingParagraphs: [
          'You must not make misleading claims about your qualifications, insurance, experience or ability to carry out work.',
        ],
      },
      {
        id: 'identity-verification',
        title: '7. Identity verification',
        paragraphs: [
          'We may use third-party identity verification services, including Sumsub, to help verify the identity of tradespeople.',
          'Verification may involve identity documents, photographs, facial comparison, biometric checks and other security measures, as described in our Privacy Policy.',
          'Verification is intended to help protect the platform and its users. It does not guarantee that a tradesperson is qualified, insured, competent or suitable for a particular project.',
          'Customers should carry out their own checks before appointing a tradesperson.',
        ],
      },
      {
        id: 'job-leads-tokens',
        title: '8. Job leads and tokens',
        paragraphs: [
          'Registration on Traders in Loop is free for homeowners and tradespeople.',
          'Tradespeople must purchase tokens to unlock job leads where tokens are required.',
          'Our token system operates as follows:',
        ],
        list: [
          'Tokens are purchased in packages made available on the platform.',
          'The number of tokens required to unlock a lead will be displayed before purchase.',
          'Tokens are used to access job lead information and relevant customer contact details.',
          'Once a lead is successfully unlocked, the tradesperson may contact the customer to discuss the project and provide a quote.',
          'Purchased tokens do not expire, subject to any applicable legal requirements and these Terms.',
        ],
        closingParagraphs: [
          'We do not guarantee that purchasing a lead will result in a successful quotation, appointment or completed job.',
        ],
      },
      {
        id: 'token-refunds',
        title: '9. Token refunds',
        paragraphs: [
          'We aim to provide fair treatment where a purchased lead cannot be used as intended.',
          'A 100% token refund may be provided in the following circumstances:',
        ],
        subsections: [
          {
            title: 'A. Customer confirms they have not hired you',
            paragraphs: [
              'If the homeowner confirms that they have not hired you for the job, you may qualify for a full refund of the tokens used to unlock that lead.',
            ],
          },
          {
            title: 'B. Duplicate lead purchase',
            paragraphs: [
              'If another tradesperson purchases the same job lead, you may qualify for a 100% refund of the tokens used to unlock that lead.',
            ],
          },
          {
            title: 'C. Customer does not respond',
            paragraphs: [
              'If the homeowner does not respond after a lead has been purchased, we will make reasonable attempts to contact the homeowner on your behalf.',
              'If the homeowner does not respond within 72 hours, you may qualify for a 100% token refund, subject to our verification of the circumstances.',
            ],
          },
        ],
        closingParagraphs: [
          'We may request relevant information before processing a refund.',
          'Refunds under this section relate to tokens used to unlock the relevant lead. They do not automatically entitle you to a cash refund.',
          "Refund method: [Confirm whether approved refunds are returned to the tradesperson's TIL token balance or refunded to the original payment method.]",
        ],
      },
      {
        id: 'quotes-work-agreements',
        title: '10. Quotes, work and agreements',
        paragraphs: [
          'Tradespeople decide whether to respond to a job and may provide a quote through the platform.',
          'The quote and price are provided by the tradesperson, not TIL. Unless we expressly state otherwise, we do not set, approve, guarantee or underwrite the price.',
          'Customers are responsible for deciding whether a tradesperson is suitable and whether to accept a quote.',
          'We recommend that customers and tradespeople agree important details in writing, including:',
        ],
        list: [
          'The work to be completed.',
          'The total price and payment arrangements.',
          'Start and completion dates.',
          'Materials and additional costs.',
          'Any warranties or guarantees.',
        ],
        closingParagraphs: [
          'If a customer hires a tradesperson, the contract for the work is between the customer and that independent tradesperson. TIL is not a party to that contract.',
        ],
      },
      {
        id: 'problems-complaints-disputes',
        title: '11. Problems, complaints and disputes',
        paragraphs: [
          'If a dispute arises between a customer and a tradesperson about the work or their agreement, both parties are responsible for resolving it between themselves.',
          "TIL is not responsible for the tradesperson's workmanship, delays, conduct, pricing or failure to complete work, subject to any responsibilities that cannot legally be excluded.",
          'However, this does not prevent us from investigating complaints or taking action where information suggests that a user has breached these Terms, our policies or applicable law.',
          'You can contact us through the contact details provided on our website if you wish to raise a platform-related complaint.',
        ],
      },
      {
        id: 'user-content-uploads',
        title: '12. User content and uploads',
        paragraphs: [
          'You may be able to upload or share text, photographs, images, videos, reviews, business information and other materials through the platform.',
          'You remain responsible for the content you submit.',
          'You must ensure that:',
        ],
        list: [
          'You own the content or have permission to use it.',
          "It does not infringe another person's rights.",
          'It is not false, misleading, abusive, discriminatory, threatening or unlawful.',
          'It does not contain viruses or malicious software.',
          "It does not disclose another person's personal information without permission.",
        ],
        closingParagraphs: [
          'By submitting content, you give TIL permission to use, display, store and reproduce it as reasonably necessary to operate, promote and improve the platform.',
          'You must not upload content that breaches these Terms. We may remove content or restrict accounts where reasonably necessary.',
        ],
      },
      {
        id: 'prohibited-activities',
        title: '13. Prohibited activities',
        paragraphs: ['You must not:'],
        list: [
          'Use the platform for fraudulent or unlawful purposes.',
          'Submit fake jobs, reviews or business information.',
          'Harass, threaten or abuse other users.',
          "Attempt to access another user's account.",
          'Interfere with the operation or security of the platform.',
          'Copy, scrape or misuse platform information without permission.',
          'Use the platform to distribute spam or malicious content.',
          'Circumvent the token system or attempt to obtain leads without paying the required tokens.',
        ],
        closingParagraphs: [
          'We may investigate suspected misuse and take appropriate action.',
        ],
      },
      {
        id: 'payments',
        title: '14. Payments',
        paragraphs: [
          'Payments for token packages are processed through our payment provider, Stripe.',
          'Tradespeople are responsible for checking the token package and price before completing a purchase.',
          'Payments for work carried out by tradespeople are arranged directly between the customer and the tradesperson. TIL does not collect or manage payment for the actual work unless expressly stated otherwise.',
        ],
      },
      {
        id: 'platform-availability-changes',
        title: '15. Platform availability and changes',
        paragraphs: [
          'We aim to keep the platform available and operating reliably. However, we cannot guarantee uninterrupted access.',
          'We may update, suspend, restrict or discontinue parts of the platform where reasonably necessary for maintenance, security, legal compliance or business reasons.',
          'We may also update these Terms from time to time. The latest version will be published on our website with its updated date.',
          'Where changes materially affect users, we will take reasonable steps to notify them.',
        ],
      },
      {
        id: 'suspension-termination',
        title: '16. Suspension and termination',
        paragraphs: ['We may suspend, restrict or terminate an account if:'],
        list: [
          'You breach these Terms.',
          'You provide false or misleading information.',
          'We reasonably suspect fraud or unlawful activity.',
          'Your conduct puts other users or the platform at risk.',
          'We are required to do so by law or a regulatory authority.',
        ],
        closingParagraphs: [
          'Where appropriate, we may give you an opportunity to resolve the issue before taking action.',
          'Any outstanding token balance will be dealt with in accordance with these Terms and applicable law.',
        ],
      },
      {
        id: 'our-responsibility',
        title: '17. Our responsibility',
        paragraphs: [
          'We provide an online platform to help homeowners and tradespeople connect. We do not employ, supervise or control independent tradespeople and cannot guarantee the quality, safety, legality or outcome of work arranged through the platform.',
          'Nothing in these Terms excludes or limits liability where it would be unlawful to do so, including liability for fraud, fraudulent misrepresentation, or death or personal injury caused by negligence.',
          'Subject to those legal limits, we are not responsible for losses arising from agreements or work carried out independently between customers and tradespeople.',
        ],
      },
      {
        id: 'privacy-personal-information',
        title: '18. Privacy and personal information',
        paragraphs: [
          'We collect and use personal information in accordance with our Privacy Policy.',
          'Our Privacy Policy explains how we handle personal information, including information used for account management, identity verification through Sumsub and payment processing through Stripe.',
          'You should read our Privacy Policy alongside these Terms.',
        ],
      },
      {
        id: 'intellectual-property',
        title: '19. Intellectual property',
        paragraphs: [
          'The platform, including its branding, design, text, graphics, logos and software, belongs to TIL or its licensors unless otherwise stated.',
          'You must not copy, reproduce, distribute or commercially exploit our intellectual property without our prior written permission.',
        ],
      },
      {
        id: 'governing-law',
        title: '20. Governing law',
        paragraphs: [
          `These Terms are governed by the laws of ${LEGAL_COMPANY.jurisdiction}.`,
          'Any disputes relating to these Terms will be dealt with by the courts of England and Wales, subject to any mandatory legal rights that apply to users in other parts of the United Kingdom.',
        ],
      },
      {
        id: 'contact-us',
        title: '21. Contact us',
        paragraphs: [
          'If you have questions about these Terms or need assistance, please contact:',
          LEGAL_COMPANY.legalName,
          '124 City Road',
          'London',
          'EC1V 2NX',
          'United Kingdom',
        ],
        links: [
          {
            label: 'Email',
            href: `mailto:${LEGAL_COMPANY.email}`,
            text: LEGAL_COMPANY.email,
          },
          {
            label: 'Website',
            href: LEGAL_COMPANY.website,
            text: LEGAL_COMPANY.website,
          },
        ],
        closingParagraphs: [
          'By registering for or using Traders in Loop, you confirm that you have read and agree to these Terms & Conditions.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    heroHighlight: 'Cookie',
    badge: 'Transparency about site cookies',
    summary:
      'What cookies and similar technologies Traders In Loop uses, why we use them, and how you can manage your preferences.',
    lastUpdated: '26 August 2025',
    readMinutes: 5,
    sections: [
      {
        id: 'what-are-cookies',
        title: '1. What are cookies?',
        paragraphs: [
          'Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, keep you signed in, and understand how pages are used.',
          'We also use similar technologies such as local storage (for example, to remember dashboard preferences or demo category settings) and session identifiers required for security.',
        ],
      },
      {
        id: 'how-we-use-cookies',
        title: '2. How we use cookies',
        paragraphs: ['We group cookies into the following categories:'],
        subsections: [
          {
            title: 'Strictly necessary',
            list: [
              'Authentication — keeps you logged in securely across customer, tradesman, and admin areas',
              'Security — helps prevent cross-site request forgery and protects account sessions',
              'Load balancing — ensures reliable delivery of pages during high traffic',
            ],
          },
          {
            title: 'Functional',
            list: [
              'Preferences — remembers choices such as "Remember me" on login',
              'Local storage — saves admin-managed trade categories and onboarding state during demo use',
              'Interface state — preserves filters or tab selections where helpful to your workflow',
            ],
          },
          {
            title: 'Analytics (optional)',
            list: [
              'Usage measurement — aggregated statistics on page views, funnels, and feature adoption',
              'Performance monitoring — error rates and load times to improve reliability',
            ],
          },
          {
            title: 'Marketing (optional)',
            list: [
              'Campaign attribution — understanding which channels bring users to the Platform',
              'We do not use invasive third-party ad trackers on core marketplace pages',
            ],
          },
        ],
      },
      {
        id: 'cookie-table',
        title: '3. Cookies we may set',
        paragraphs: ['Examples of cookies and storage keys used on the Platform include:'],
        table: {
          headers: ['Name / key', 'Purpose', 'Duration', 'Type'],
          rows: [
            ['session / auth token', 'Maintains your signed-in session', 'Session or up to 30 days', 'Strictly necessary'],
            ['tradetrust.tradeCategories', 'Stores trade category configuration locally', 'Persistent', 'Functional'],
            ['tradetrust.tradesmanSubscriptions', 'Remembers tradesman onboarding completion in demo mode', 'Persistent', 'Functional'],
            ['remember_me', 'Stores login preference selection', 'Persistent', 'Functional'],
            ['_analytics_*', 'Anonymous usage analytics if enabled', 'Up to 13 months', 'Analytics'],
          ],
        },
      },
      {
        id: 'third-parties',
        title: '4. Third-party cookies',
        paragraphs: [
          'Some cookies may be set by trusted partners that provide services on our behalf, such as payment processors, embedded maps, or support chat widgets.',
          'These partners are permitted to use data only as needed to deliver their service and in accordance with their own privacy policies.',
        ],
      },
      {
        id: 'managing-cookies',
        title: '5. Managing your preferences',
        paragraphs: [
          'When you first visit the Platform, you may be presented with a cookie banner allowing you to accept all cookies or manage non-essential preferences.',
          'You can also control cookies through your browser settings. Blocking strictly necessary cookies may prevent login and core marketplace features from working correctly.',
          'To clear locally stored demo data, remove site data for this domain in your browser\'s application/storage settings.',
        ],
        list: [
          'Chrome — Settings → Privacy and security → Cookies and site data',
          'Safari — Settings → Privacy → Manage Website Data',
          'Firefox — Settings → Privacy & Security → Cookies and Site Data',
          'Edge — Settings → Cookies and site permissions',
        ],
      },
      {
        id: 'updates-cookies',
        title: '6. Updates to this policy',
        paragraphs: [
          'We may update this Cookie Policy when we add features, change providers, or update legal requirements. The "Last updated" date at the top reflects the latest revision.',
        ],
      },
      {
        id: 'contact-cookies',
        title: '7. Contact',
        paragraphs: [
          'Questions about cookies or privacy?',
          `Email: ${LEGAL_COMPANY.privacyEmail}`,
          `Address: ${LEGAL_COMPANY.address}`,
        ],
      },
    ],
  },
}

export function getLegalDocument(key) {
  return LEGAL_DOCUMENTS[key] ?? null
}
