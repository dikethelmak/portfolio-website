'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface AudienceToggleProps {
  executive: React.ReactNode
  technical: React.ReactNode
}

export default function AudienceToggle({ executive, technical }: AudienceToggleProps) {
  const [view, setView] = useState<'executive' | 'technical'>('executive')

  return (
    <div className="pt-16">
      {/* Segmented pill */}
      <div className="flex items-center gap-0 mb-10 p-1 rounded-full bg-surface/60 border border-white/[0.06] w-fit">
        {(['executive', 'technical'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`relative px-4 py-1.5 text-[11px] uppercase tracking-[0.12em] font-[SailecBold] rounded-full transition-colors duration-200 ${
              view === v ? 'text-bg' : 'text-muted hover:text-text'
            }`}
          >
            {view === v && (
              <motion.span
                layoutId="audience-pill"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">
              {v === 'executive' ? 'Executive Summary' : 'Technical & UX Deep-Dive'}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {view === 'executive' ? executive : technical}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
