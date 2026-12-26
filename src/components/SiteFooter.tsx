'use client'

import { useState, useCallback } from 'react'

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('dikethelma55@gmail.com')
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = 'dikethelma55@gmail.com'
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  return (
    <button
      onClick={handleCopy}
      className={`text-[11px] uppercase tracking-[0.1em] font-[SailecBold] transition-colors duration-150 ${
        copied ? 'text-accent' : 'text-muted/40 hover:text-text'
      }`}
    >
      {copied ? 'Copied \u2713' : 'Copy'}
    </button>
  )
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] mt-16">
      <div className="px-6 md:px-12 max-w-4xl mx-auto py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span className="text-[12px] text-muted/60">
          Built with Next.js &amp; Claude Code · &copy; {new Date().getFullYear()} Thelma Dike
        </span>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2">
            <a
              href="mailto:dikethelma55@gmail.com"
              className="text-[12px] text-muted/60 hover:text-text transition-colors"
            >
              dikethelma55@gmail.com
            </a>
            <CopyEmailButton />
          </span>
          <a
            href="https://www.linkedin.com/in/dikethelmak/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-muted/60 hover:text-text transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://docs.google.com/document/d/1TGyf8GdJl9mxwbZwgdkmXhUxz5rMeiR00SjjlziIapI/edit?tab=t.0"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-muted/60 hover:text-text transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
