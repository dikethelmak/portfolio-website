'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const words = ['Designer.', 'Product leader.', 'Builder.']

const TYPE_SPEED = 80
const ERASE_SPEED = 45
const PAUSE_AFTER_TYPE = 1400
const PAUSE_AFTER_ERASE = 320

function TypewriterHeading() {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'paused' | 'erasing' | 'between'>('typing')

  useEffect(() => {
    const word = words[wordIndex]

    if (phase === 'typing') {
      if (displayed.length < word.length) {
        const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), TYPE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('paused'), PAUSE_AFTER_TYPE)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'paused') {
      setPhase('erasing')
    }

    if (phase === 'erasing') {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(d => d.slice(0, -1)), ERASE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setWordIndex(i => (i + 1) % words.length)
          setPhase('typing')
        }, PAUSE_AFTER_ERASE)
        return () => clearTimeout(t)
      }
    }
  }, [displayed, phase, wordIndex])

  return (
    <h1 className="text-[24px] sm:text-[30px] font-[SailecBold] text-text leading-[1.25] mb-8">
      {displayed}
      <span className="inline-block w-[2px] h-[1.1em] bg-accent align-middle ml-0.5 animate-pulse" />
    </h1>
  )
}

const stats = [
  {
    value: '$9B+',
    label: 'GTV across 14 markets',
    tooltip: 'Gross transaction value processed across 14 African markets at Chipper Cash',
  },
  {
    value: '$800K+',
    label: 'Annual AI KYC savings',
    tooltip: 'Replaced a $800K/yr third-party KYC vendor with an in-house AI verification system',
  },
  {
    value: '5\u00d7',
    label: 'KYC conversion lift',
    tooltip: 'KYC completion rate improved from ~9% to ~45% after redesign',
  },
  {
    value: '50%',
    label: 'Faster R&D test setup',
    tooltip: 'Battery test creation time cut in half for 80+ Apple R&D engineers',
  },
]

function StatCard({ value, label, tooltip }: { value: string; label: string; tooltip: string }) {
  return (
    <div className="relative group flex flex-col gap-0.5">
      <span className="text-xl font-[SailecBold] text-bright leading-tight">{value}</span>
      <span className="text-[11px] uppercase tracking-[0.12em] text-muted">{label}</span>
      <span
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-56 rounded-xl px-3.5 py-2.5 text-[12px] leading-relaxed text-text/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl z-10 text-center"
        style={{ background: 'rgba(13,37,53,0.97)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        {tooltip}
      </span>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="pt-16 pb-16 md:pt-24 md:pb-20">

      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2.5 mb-6"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
        <span className="text-[11px] uppercase tracking-[0.14em] text-accent font-[SailecBold]">
          MBA Candidate (AMBS) · Manchester / London · Summer 2027
        </span>
      </motion.div>

      {/* Typewriter heading */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <TypewriterHeading />
      </motion.div>

      {/* Descriptor */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="flex flex-col gap-4 text-[15px] text-muted leading-[1.75] max-w-3xl mb-10"
      >
        <p>
          I&apos;m{' '}
          <span className="relative inline-block group/thelma">
            <span className="text-accent cursor-default transition-colors duration-200">
              Thelma Dike
            </span>
            <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-[100px] opacity-0 group-hover/thelma:opacity-100 transition-opacity duration-200 z-10">
              <img
                src="/assets/aboutme-main.png"
                alt="Thelma Dike"
                className="w-[100px] h-[100px] rounded-2xl object-cover object-top shadow-xl border border-white/10"
              />
            </span>
          </span>
          {' '}— an MBA Candidate at Alliance Manchester Business School (50% Bee Scholarship)
          with 8+ years scaling financial infrastructure ($9B+ GTV across 14 African markets)
          and enterprise AI systems for Apple and Verizon/NVIDIA.
        </p>
        <p>
          I operate at the intersection of{' '}
          <strong>product strategy, go-to-market commercialization, and technical due diligence</strong>
          —turning complex, regulated systems into high-converting products.
          Currently, my team won our school&apos;s venture capital competition (VCIC) and goes to the
          European finals in London in February 2027. I&apos;m also building{' '}
          <span className="relative inline-block group/tooltip">
            <a
              href="https://verifyskn.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-bright transition-colors underline underline-offset-2"
            >
              VerifySkn
            </a>
            <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-64 rounded-xl px-3.5 py-2.5 text-[12px] leading-relaxed text-text/90 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 shadow-xl z-10"
              style={{ background: 'rgba(13,37,53,0.97)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              An AI-powered skincare authentication app — designed and coded by me, using Claude Code and a Next.js/Supabase stack.
            </span>
          </span>
          , an AI app that helps people check whether skincare products are genuine, using Next.js,
          Supabase and Claude Code.
        </p>
        <p>
          I&apos;m the social enterprise partner at{' '}
          <a href="https://www.waverok.com/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-bright transition-colors underline underline-offset-2">Waverok</a>{' '}
          too, where I teach secondary school students in Nigeria how to use AI in practical ways.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.32 }}
        className="flex flex-wrap items-start gap-8 mb-10"
      >
        {stats.map((s) => (
          <StatCard key={s.label} value={s.value} label={s.label} tooltip={s.tooltip} />
        ))}
      </motion.div>

    </section>
  )
}
