import type { Metadata } from 'next'
import { ProjectImage } from '@/components/ProjectBlock'
import AudienceToggle from '@/components/AudienceToggle'
import ReadingProgress from '@/components/ReadingProgress'

export const metadata: Metadata = {
  title: 'Enterprise Product Overhaul & ML Adoption — Apple Battery R&D — Thelma Dike',
  description:
    'Apple Battery R&D case study — Thelma Dike led the enterprise product overhaul of BDMS battery intelligence tools for Apple engineers, cutting test setup time by 50% and achieving ~100% adoption across 80+ R&D engineers.',
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] uppercase tracking-[0.14em] text-muted/60 font-[SailecBold]">
      {children}
    </span>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 pt-10">
      <h2 className="text-[13px] uppercase tracking-[0.16em] text-muted font-[SailecBold]">
        {children}
      </h2>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-2 py-8">
      <span className="text-[40px] font-[SailecBold] text-bright leading-none">{value}</span>
      <span className="text-[13px] text-muted leading-relaxed">{label}</span>
    </div>
  )
}

export default function AppleBatteryPage() {
  return (
    <div className="work-section">

      <ReadingProgress />

      {/* Hero */}
      <div className="mb-16">
        <p className="text-[11px] uppercase tracking-[0.16em] text-muted/60 font-[SailecBold] mb-6">
          Apple · Battery R&amp;D · 2022 – 2025
        </p>
        <h1 className="text-[24px] sm:text-[30px] font-[SailecBold] text-text leading-[1.25] mb-8 max-w-3xl">
          Enterprise Product Overhaul &amp; ML Adoption — Apple Battery R&amp;D
        </h1>
        <p className="text-[16px] text-muted leading-[1.8] max-w-2xl mb-12">
          BDMS is Apple&apos;s internal tool for requesting, monitoring, and analyzing battery
          performance tests. As the sole designer on a 3-year engagement via Monks, I led the
          full UX redesign — uncovering deep user needs through discovery and shipping a system
          that saved hundreds of engineering hours annually.
        </p>

        {/* Meta grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <Label>My Role</Label>
            <p className="text-[13px] text-text mt-2">Lead Product &amp; UX Consultant (via Monks)</p>
          </div>
          <div>
            <Label>Deliverables</Label>
            <p className="text-[13px] text-text mt-2">BDMS UX Redesign · Discovery · Research</p>
          </div>
          <div>
            <Label>Outcome</Label>
            <p className="text-[13px] text-text mt-2">50% reduction in test setup time</p>
          </div>
          <div>
            <Label>Team</Label>
            <p className="text-[13px] text-text mt-2 leading-relaxed">
              PM · Engineers · QA (via Monks)
            </p>
          </div>
        </div>
      </div>

      <SectionTitle>Commercial &amp; Strategic Impact</SectionTitle>
      <div className="border-l-2 border-accent/40 pl-5 py-4 my-10 bg-surface/20 rounded-r-lg pr-5 max-w-2xl">
        <p className="text-[15px] text-muted leading-[1.85] mb-5">
          Apple&apos;s battery engineers use this tool to run and analyse tests. I led design for
          the new version, used by 80+ engineers.
        </p>
        <div className="flex flex-col gap-3 text-[15px] text-muted leading-[1.85]">
          <p>
            <strong>More testing, same equipment:</strong> halved test creation time, so
            Battery engs could create tests faster and on time for lab execution.
          </p>
          <p>
            <strong>One tool, not two:</strong> moved test comparison out of Tableau, with nearly
            all of the engineers using it within 90 days.
          </p>
          <p>
            <strong>More value from existing AI:</strong> fixed why engineers ignored its
            forecasts, so they could explore other battery options days earlier.
          </p>
          <p>
            <strong>Bigger engagement:</strong> made the case for user-led product decisions,
            which led to two more hires.
          </p>
        </div>
      </div>

      <ProjectImage src="/assets/BDMS Cover.png" alt="Battery Intelligence Dashboard" />

      {/* Audience Toggle */}
      <AudienceToggle
        executive={
          <>
            <SectionTitle>The Challenge</SectionTitle>
            <div className="flex flex-col gap-5 text-[15px] text-muted leading-[1.85] max-w-2xl">
              <p>
                Early designs were based on assumptions — we couldn&apos;t speak to users initially,
                so the platform was built around what the team believed engineers needed. This led to
                workflows that were technically functional but cumbersome in practice.
              </p>
            </div>

            <SectionTitle>The Result</SectionTitle>
            <div className="flex flex-col gap-5 text-[15px] text-muted leading-[1.85] max-w-2xl">
              <p>
                The redesigned platform boosted confidence and productivity across the engineering
                team. The discovery process we established became a template for future design
                initiatives within the org.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 mt-10 mb-10">
              <Stat value="50%" label="Reduction in battery test setup time after cloning interface redesign" />
              <Stat value="80+" label="R&D engineers at ~100% adoption within 90 days" />
              <Stat value="100s" label="Engineering hours saved annually across the BDMS platform" />
            </div>
          </>
        }
        technical={
          <div className="flex flex-col items-center justify-center text-center py-20 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-full bg-surface/60 border border-white/[0.06] flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" className="text-muted" />
                <path d="M8 11V7a4 4 0 118 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-muted" />
              </svg>
            </div>
            <h3 className="text-[17px] font-[SailecBold] text-text mb-3">
              This section is under NDA
            </h3>
            <p className="text-[14px] text-muted leading-[1.75] mb-6">
              The full technical deep-dive and details from this 3-year engagement are available on
              request. I&apos;d love to walk you through the process, architecture decisions, and
              outcomes in a conversation.
            </p>
            <a
              href="mailto:dikethelma55@gmail.com?subject=Apple%20Battery%20R%26D%20%E2%80%94%20Case%20Study%20Request"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-bg text-[12px] uppercase tracking-[0.12em] font-[SailecBold] hover:bg-bright transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 7l10 7 10-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Request Access
            </a>
          </div>
        }
      />

    </div>
  )
}
