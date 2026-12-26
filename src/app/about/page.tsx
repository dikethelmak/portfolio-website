import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About | Thelma Dike',
  description:
    'Thelma Dike is an AI and fintech product leader in Manchester, with eight years of experience in product across payments, AI and enterprise software.',
  openGraph: {
    title: 'About | Thelma Dike',
    description:
      'Thelma Dike is an AI and fintech product leader in Manchester, with eight years of experience in product across payments, AI and enterprise software.',
  },
  twitter: {
    title: 'About | Thelma Dike',
    description:
      'Thelma Dike is an AI and fintech product leader in Manchester, with eight years of experience in product across payments, AI and enterprise software.',
  },
}

const experience = [
  {
    period: '2026\u2013Present',
    company: 'Waverok',
    role: 'Social Enterprise Partner, Volunteer',
    description: null,
    url: null,
  },
  {
    period: '2022\u20132026',
    company: 'Chipper Cash',
    role: 'Senior Product Manager and Designer',
    description:
      'Merchant payments, onboarding and identity checks across African markets, including the Zambia launch.',
    url: 'https://chippercash.com',
  },
  {
    period: '2022\u20132025',
    company: 'Monks',
    role: 'Senior Product Designer, Consultant',
    description: 'AI and enterprise platforms for Apple and Verizon.',
    url: 'https://monks.com',
  },
  {
    period: '2021\u20132022',
    company: 'Flutterwave',
    role: 'Product Designer',
    description:
      'Online shopfronts with $2.1M in transactions, and self-service support for 400K+ merchants.',
    url: 'https://flutterwave.com',
  },
  {
    period: '2020\u20132022',
    company: 'RXGO',
    role: 'Product Designer, Freelance',
    description: null,
    url: null,
  },
  {
    period: '2018\u20132021',
    company: 'Softcom',
    role: 'Lead Product Designer',
    description:
      'Data collection software that earned $1.8M, with clients including MTN Nigeria and the Central Bank of Nigeria.',
    url: null,
  },
]

const focus = [
  'AI Products',
  'Payments and Fintech',
  'Onboarding and Identity',
  'Trust in AI',
  'Enterprise Platforms',
  '0 to 1 Products',
  'Venture Capital',
  'AI Education',
]

export default function AboutPage() {
  return (
    <main id="main-content" className="px-6 md:px-12 max-w-3xl mx-auto pt-16 pb-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end gap-8 mb-20">
        <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden shrink-0">
          <Image
            src="/assets/aboutme-main.png"
            alt="Thelma Dike"
            width={144}
            height={144}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-accent font-[SailecBold] mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse inline-block" />
            Open to AI and fintech product roles · UK/Europe
          </p>
          <h1 className="text-[24px] sm:text-[30px] font-[SailecBold] text-text leading-tight mb-2">
            Thelma Dike
          </h1>
          <p className="text-base text-muted">
            AI and Fintech Product Leader, Manchester, UK
          </p>
        </div>
      </div>

      {/* Background */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Background
        </p>
        <div className="flex flex-col gap-5 text-[15px] text-muted leading-[1.8] max-w-2xl">
          <p>
            I studied computer science and went into product design after university. Eight years
            later, I still design, but I spend as much time on what we should build and whether it
            makes business sense. Most of my work has been in payments and AI, on things like helping
            someone open an account and make their first deposit, or helping an engineer decide
            whether to trust a forecast.
          </p>
          <p>
            At{' '}
            <a
              href="https://chippercash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-bright transition-colors"
            >
              Chipper Cash
            </a>
            , I led product strategy for a merchant payments platform supporting more than $9B in
            transactions. I also owned customer onboarding, where conversion rose from about 9% to
            45%. Through{' '}
            <a
              href="https://monks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-bright transition-colors"
            >
              Monks
            </a>
            , I worked on Apple&apos;s battery testing tool and Verizon&apos;s Private 5G AI
            platform.
          </p>
          <p>
            I care a lot about whether people trust a product enough to use it. Outside product work,
            I&apos;m the social enterprise partner at Waverok, where I teach secondary school
            students about AI. I&apos;m now doing an MBA at Alliance Manchester Business School
            because I want to get better at the business side: revenue, cost and risk.
          </p>
          <p>
            I also love Africa. I&apos;ve been to 11 African countries so far, and I&apos;ve
            travelled solo through Abidjan, Dakar and The Gambia.
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Status
        </p>
        <div className="flex flex-col gap-2">
          <p className="text-[15px] font-[SailecBold] text-text">Manchester, UK</p>
          <p className="text-[14px] text-muted leading-relaxed">
            Full-time MBA, Class of 2028. Open to part-time product work now and senior product
            roles after graduation.
          </p>
        </div>
      </div>

      {/* Experience */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Experience
        </p>
        <div className="flex flex-col divide-y divide-surface">
          {experience.map(({ period, company, role, description, url }) => (
            <div
              key={company}
              className="flex flex-col py-4 gap-1"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                  <span className="text-[12px] text-muted tabular-nums w-24 shrink-0">{period}</span>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-[SailecBold] text-text hover:text-bright transition-colors"
                    >
                      {company}
                    </a>
                  ) : (
                    <span className="text-[15px] font-[SailecBold] text-text">{company}</span>
                  )}
                </div>
                <span className="text-[13px] text-muted sm:text-right">{role}</span>
              </div>
              {description && (
                <p className="text-[13px] text-muted/70 leading-relaxed sm:pl-[7.5rem]">
                  {description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Venture Capital */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Venture Capital
        </p>
        <div className="flex flex-col gap-4 text-[15px] text-muted leading-[1.8] max-w-2xl">
          <p>
            <strong className="font-[SailecBold] text-text">Venture Capital Investment Competition (VCIC):</strong>{' '}
            My team won the Alliance Manchester Business School round and goes to the European finals
            in London in February 2027.
          </p>
          <p>
            I led the technology, product and AI review of each startup, which fed into our decision
            on whether to invest.
          </p>
        </div>
      </div>

      {/* Social Enterprise */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Social Enterprise
        </p>
        <div className="flex flex-col gap-4 text-[15px] text-muted leading-[1.8] max-w-2xl">
          <p>
            <strong className="font-[SailecBold] text-text">Waverok, Social Enterprise Partner:</strong>{' '}
            I deliver training for our AI mentorship programme in secondary schools.
          </p>
          <p>
            <strong className="font-[SailecBold] text-text">Valleys Kids, MBA consulting project:</strong>{' '}
            I worked in a student team advising a community charity in South Wales on how to bring in
            more stable income.
          </p>
          <p>
            <strong className="font-[SailecBold] text-text">Mentoring:</strong>{' '}
            I&apos;ve mentored women in tech through She Code Africa, Tech4Dev, Django Girls and
            Women Techmakers.
          </p>
        </div>
      </div>

      {/* Focus Areas */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Focus Areas
        </p>
        <div className="flex flex-wrap gap-2">
          {focus.map((f) => (
            <span
              key={f}
              className="text-[12px] text-muted border border-muted/30 rounded-full px-4 py-1.5"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Building */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Building
        </p>
        <div className="text-[15px] text-muted leading-[1.8] max-w-2xl">
          <p>
            <strong className="font-[SailecBold] text-text">VerifySkn:</strong>{' '}
            an AI app that helps people check whether skincare products are genuine. I designed and
            built it myself.
          </p>
        </div>
      </div>

      {/* Writing & Speaking */}
      <div className="mb-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-[SailecBold] mb-6">
          Writing &amp; Speaking
        </p>
        <div className="flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-t border-surface gap-1">
            <a
              href="https://notesfromtee.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-[SailecBold] text-text hover:text-bright transition-colors"
            >
              Substack
            </a>
            <span className="text-[13px] text-muted">Long-form writing on product and design</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-t border-surface gap-1">
            <a
              href="https://speakerdeck.com/dikethelmak"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-[SailecBold] text-text hover:text-bright transition-colors"
            >
              MumsWhoCode IWD 2026
            </a>
            <span className="text-[13px] text-muted">Generative workflows in product design</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-t border-surface gap-1">
            <span className="text-[15px] font-[SailecBold] text-text">
              AZIS Webinar, December 2026
            </span>
            <span className="text-[13px] text-muted">AI and the entry-career ladder, co-moderator</span>
          </div>
        </div>
      </div>

    </main>
  )
}
