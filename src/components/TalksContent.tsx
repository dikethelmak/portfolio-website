'use client'

import { useState } from 'react'
import CopyButton from './CopyButton'

const signatureTalks = [
  {
    title: 'Beyond the AI Wrapper: Designing High-Trust AI Systems That Cut Real Operational Costs',
    abstract:
      'Most AI products are thin wrappers around foundation models — impressive demos that never survive contact with regulated environments. This talk draws on two proof points: saving $800K+/yr by replacing a third-party KYC vendor with an in-house AI verification system at Chipper Cash, and solo-building VerifySkn (Next.js, Supabase, Claude Code) end-to-end. I unpack the design decisions that make AI systems trustworthy enough for ops teams to actually adopt — and the cost structures that make them defensible.',
  },
  {
    title: 'Scaling Cross-Border Fintech & Modern Payment Rails: Lessons from $9B+ in Emerging-Market Volume',
    abstract:
      'Cross-border payments in Africa don\'t fail because of bad UX — they fail because product teams underestimate the regulatory, compliance, and commercial complexity across 14+ markets. This talk distils 4 years of building merchant tooling, KYC systems, and payment infrastructure at Chipper Cash and Flutterwave into a practical playbook: how to design payment products that convert in markets where trust is low, regulation is fragmented, and your biggest competitor is cash.',
  },
]

const talks = [
  {
    event: 'MumsWhoCode · IWD 2026',
    title: 'Generative Workflows in Product Design',
    year: 'Mar 2026',
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak',
  },
  {
    event: 'Speaker Deck',
    title: 'Responsible AI — Ethics, Bias and Fair Access',
    year: 'Jan 2026',
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak/responsible-ai-ethics-bias-and-fair-access',
  },
  {
    event: 'Speaker Deck',
    title: 'Building a Successful Career in Design',
    year: null,
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak',
  },
  {
    event: 'Speaker Deck',
    title: 'Introduction to UI/UX Using Figma',
    year: null,
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak',
  },
  {
    event: 'Speaker Deck',
    title: 'Carrying Out Usability Tests',
    year: null,
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak',
  },
  {
    event: 'Speaker Deck',
    title: 'Design Documentation',
    year: null,
    upcoming: false,
    href: 'https://speakerdeck.com/dikethelmak',
  },
]

const writings = [
  {
    title: "They Didn't Come to Count Bridges in London",
    subtitle: 'On sacrifice, distance, and the fear that the better life might not come.',
    date: 'Jul 22, 2026',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/they-didnt-come-to-count-bridges',
  },
  {
    title: 'What Does It Mean to Be Strategic?',
    subtitle: 'Being outcome-minded in the workplace.',
    date: 'Jun 1, 2026',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/what-does-it-mean-to-be-strategic',
  },
  {
    title: "One Man's Decision (Pt 2)",
    subtitle: 'Dedicated to my dad.',
    date: 'Apr 22, 2026',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/one-mans-decision-pt-2',
  },
  {
    title: "One Man's Decision (Pt 1)",
    subtitle: 'Dedicated to my dad.',
    date: 'Mar 4, 2026',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/one-mans-decision-pt-1',
  },
  {
    title: 'Not Every Opportunity is the Right One',
    subtitle: 'On stakeholder management and knowing when to walk away.',
    date: 'Jan 27, 2026',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/not-every-opportunity-is-the-right',
  },
  {
    title: 'Prediction: The Real Value of Industrial AI',
    subtitle: 'The future of manufacturing is collaborative, not automated.',
    date: 'Dec 16, 2025',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/prediction-the-real-value-of-industrial',
  },
  {
    title: 'Growing Influence: 4 Strategies for Stakeholder Buy-In',
    subtitle: 'The methods I use to gain alignment and move work forward.',
    date: 'Nov 28, 2025',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/growing-influence-4-strategies-for',
  },
  {
    title: 'In My Own Voice',
    subtitle: "What a trip to Doha taught me about belonging, identity, and the voice I've left behind.",
    date: 'Aug 11, 2025',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/in-my-own-voice',
  },
  {
    title: 'When Love Curdles',
    subtitle: 'A cafe reflection.',
    date: 'May 22, 2025',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/when-love-curdles',
  },
  {
    title: 'Saying No with Love',
    subtitle: 'How I set boundaries around Black Tax.',
    date: 'Mar 8, 2025',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/saying-no-with-love',
  },
  {
    title: 'The Ethical Responsibility of a Designer',
    subtitle: 'On the choices we make and the systems we build.',
    date: 'Nov 20, 2024',
    source: 'Substack',
    href: 'https://notesfromtee.substack.com/p/the-ethical-responsibility-of-a-designer',
  },
]

const bios = {
  oneLine:
    'MBA Candidate (AMBS) & Fintech/AI Operator | Scaled $9B+ Payment Rails (Chipper Cash) & Enterprise AI Systems (Apple, Verizon/NVIDIA) | VCIC European Finalist.',
  short:
    'Thelma Dike is an MBA Candidate at Alliance Manchester Business School (50% Bee Scholarship, VCIC European Finalist) with 8+ years scaling financial infrastructure and enterprise AI systems. Previously at Chipper Cash ($9B+ GTV across 14 markets; $800K+ in AI verification savings) and Flutterwave, she has also built enterprise R&D and Private 5G AI tooling for Apple and Verizon/NVIDIA. She is an angel investor and active mentor with She Code Africa, Tech4Dev, and Waverok.',
  full:
    'Thelma Dike is an MBA Candidate at Alliance Manchester Business School (50% Bee Scholarship, VCIC European Finalist) with 8+ years scaling financial infrastructure and enterprise AI systems. Previously at Chipper Cash ($9B+ GTV across 14 markets; $800K+ in AI verification savings) and Flutterwave, she built enterprise R&D and Private 5G AI tooling for Apple and Verizon/NVIDIA. Thelma holds a First-Class BSc in Computer Science and led Softcom\'s $1.8M enterprise SaaS transition (MTN Nigeria, Central Bank of Nigeria). She is currently solo-building VerifySkn, an AI-powered skincare authentication platform, end-to-end with Next.js, Supabase, and Claude Code. Across the ecosystem, she is an angel investor and active mentor with She Code Africa, Tech4Dev, Treford (3,000+ learners), and Waverok.',
}

const ecosystem = [
  { name: 'She Code Africa', role: 'Mentor' },
  { name: 'Tech4Dev', role: 'Mentor' },
  { name: 'Waverok', role: 'Mentor' },
  { name: 'Treford', role: 'Mentor · 3,000+ learners' },
]

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform duration-150 shrink-0">
    <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function TalksContent() {
  const [tab, setTab] = useState<'speaking' | 'writing' | 'speaker-kit'>('speaking')

  return (
    <>
      {/* Hero */}
      <div className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.16em] text-muted/60 font-[SailecBold] mb-6">
          Talks, Speaker Kit &amp; Writing
        </p>
        <h1 className="text-[24px] sm:text-[30px] font-[SailecBold] text-text leading-[1.25] mb-6 max-w-2xl">
          Speaking on Fintech, AI Systems, and Product Strategy
        </h1>
        <p className="text-[15px] text-muted leading-[1.8] max-w-xl">
          Signature talks, copy-ready bios, and long-form writing. Spanning fintech infrastructure,
          AI systems, product strategy, and the occasional personal reflection.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-10 border-b border-surface">
        {(['speaking', 'speaker-kit', 'writing'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-1 pb-3 mr-5 text-[13px] font-[SailecBold] capitalize transition-colors duration-150 border-b-2 -mb-px ${
              tab === t
                ? 'text-text border-accent'
                : 'text-muted hover:text-text border-transparent'
            }`}
          >
            {t === 'speaking' ? 'Speaking' : t === 'speaker-kit' ? 'Speaker Kit' : 'Writing'}
          </button>
        ))}
      </div>

      {/* Speaking */}
      {tab === 'speaking' && (
        <div>
          {/* Signature Talks */}
          <div className="mb-12">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted/60 font-[SailecBold] mb-6">
              Signature Talk Topics
            </p>
            <div className="flex flex-col gap-8">
              {signatureTalks.map((talk) => (
                <div key={talk.title} className="rounded-2xl border border-white/[0.06] bg-surface/30 p-6">
                  <h3 className="text-[15px] font-[SailecBold] text-text mb-3 leading-snug">
                    {talk.title}
                  </h3>
                  <p className="text-[13px] text-muted leading-[1.75]">
                    {talk.abstract}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* All talks */}
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted/60 font-[SailecBold] mb-4">
            Past &amp; Upcoming
          </p>
          <div className="flex flex-col divide-y divide-surface">
            {talks.map((talk) => (
              <div key={talk.title} className="py-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="flex flex-col gap-1 max-w-lg">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] text-muted tracking-wide">{talk.event}</span>
                    {talk.upcoming && (
                      <span className="text-[10px] uppercase tracking-[0.1em] font-[SailecBold] text-accent border border-accent/30 rounded-full px-2 py-0.5">
                        Upcoming
                      </span>
                    )}
                  </div>
                  {talk.href ? (
                    <a
                      href={talk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-[SailecBold] text-text hover:text-bright transition-colors duration-150"
                    >
                      {talk.title}
                    </a>
                  ) : (
                    <p className="text-[15px] font-[SailecBold] text-text/70">{talk.title}</p>
                  )}
                </div>
                {talk.year && (
                  <span className="text-[12px] text-muted tabular-nums shrink-0 sm:mt-1">{talk.year}</span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6">
            <a
              href="https://speakerdeck.com/dikethelmak"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-muted hover:text-text transition-colors duration-150 flex items-center gap-1.5 group"
            >
              All decks on Speaker Deck
              <ExternalIcon />
            </a>
          </div>
        </div>
      )}

      {/* Speaker Kit */}
      {tab === 'speaker-kit' && (
        <div>
          {/* Bios */}
          <div className="mb-14">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted/60 font-[SailecBold] mb-6">
              Copy-Ready Bios
            </p>

            <div className="flex flex-col gap-6">
              {/* 1-Line */}
              <div className="rounded-2xl border border-white/[0.06] bg-surface/30 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-muted/60 font-[SailecBold]">
                    1-Line Bio
                  </span>
                  <CopyButton text={bios.oneLine} label="Copy Bio" />
                </div>
                <p className="text-[14px] text-text leading-[1.7]">{bios.oneLine}</p>
              </div>

              {/* Short */}
              <div className="rounded-2xl border border-white/[0.06] bg-surface/30 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-muted/60 font-[SailecBold]">
                    Short Bio (~65 words)
                  </span>
                  <CopyButton text={bios.short} label="Copy Bio" />
                </div>
                <p className="text-[14px] text-text leading-[1.7]">{bios.short}</p>
              </div>

              {/* Full */}
              <div className="rounded-2xl border border-white/[0.06] bg-surface/30 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-muted/60 font-[SailecBold]">
                    Full Bio (~110 words)
                  </span>
                  <CopyButton text={bios.full} label="Copy Bio" />
                </div>
                <p className="text-[14px] text-text leading-[1.7]">{bios.full}</p>
              </div>
            </div>
          </div>

          {/* Ecosystem & Mentorship */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted/60 font-[SailecBold] mb-6">
              Ecosystem &amp; Mentorship
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ecosystem.map((org) => (
                <div
                  key={org.name}
                  className="rounded-2xl border border-white/[0.06] bg-surface/30 p-4 flex flex-col gap-1.5 transition-all duration-300 hover:border-accent/30 hover:bg-surface/60"
                >
                  <p className="text-[13px] font-[SailecBold] text-text">{org.name}</p>
                  <p className="text-[11px] text-muted">{org.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Writing */}
      {tab === 'writing' && (
        <div>
          <div className="flex flex-col divide-y divide-surface">
            {writings.map((piece) => (
              <div key={piece.title} className="py-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="flex flex-col gap-1 max-w-lg">
                  <a
                    href={piece.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-[SailecBold] text-text hover:text-bright transition-colors duration-150"
                  >
                    {piece.title}
                  </a>
                  <p className="text-[13px] text-muted leading-relaxed">{piece.subtitle}</p>
                  <span className="text-[11px] text-muted/60 uppercase tracking-[0.1em] font-[SailecBold] mt-0.5">
                    {piece.source}
                  </span>
                </div>
                <span className="text-[12px] text-muted tabular-nums shrink-0 sm:mt-1">{piece.date}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-6">
            <a
              href="https://notesfromtee.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-muted hover:text-text transition-colors duration-150 flex items-center gap-1.5 group"
            >
              All posts on Substack
              <ExternalIcon />
            </a>
            <a
              href="https://dikethelmak.medium.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-muted hover:text-text transition-colors duration-150 flex items-center gap-1.5 group"
            >
              Medium
              <ExternalIcon />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
