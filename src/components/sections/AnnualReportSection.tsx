import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui'
import { REPORT_PATH, REPORT_PDF, reportImage } from '@/data/annualReport'
import { AASU_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const MASK = 'url(/images/brand/africa-map.svg) center / contain no-repeat'

/** The 2026 report's cover: the hero of the report page and a feature on the homepage. */
export function ReportCover({ as: Heading, id, className, children }: { as: 'h1' | 'h2'; id?: string; className?: string; children: ReactNode }) {
  const reduced = useReducedMotion()
  const isHero = Heading === 'h1'
  return (
    <section id={id} className={cn('overflow-hidden bg-[#f6dfdd] dark:bg-surface', className)}>
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: AASU_EASE }}
          className="order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none"
        >
          <img
            src={reportImage('cover-photo')}
            alt="Pupils and AASU team members holding donated books at the Tadzewu library, seen through the shape of Africa"
            className="mx-auto aspect-[958/1014] max-h-[74vh] object-cover object-[50%_72%]"
            style={{ mask: MASK, WebkitMask: MASK }}
            loading={isHero ? 'eager' : 'lazy'}
            fetchPriority={isHero ? 'high' : 'auto'}
          />
        </motion.div>
        <div className="order-1 lg:order-2">
          <p className="font-display text-[5.5rem] font-extrabold leading-[0.85] tracking-tight text-aasu-red sm:text-[8rem]">
            <span className="text-transparent [-webkit-text-stroke:2px_var(--color-aasu-red)]">20</span>26
          </p>
          <p className="mt-3 font-display text-2xl font-medium text-ink sm:text-3xl">
            Annual <strong className="font-bold">Report</strong>
          </p>
          <Heading className="mt-8 max-w-xl font-display text-3xl font-bold leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
            Students Leading CESA 2026–2035
          </Heading>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-secondary">
            Sustainable, resilient and innovative education for Africa’s future.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
      </Container>
    </section>
  )
}

export const REPORT_OUTLINE_BUTTON =
  'inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-display text-sm font-semibold text-ink hover:border-ink sm:text-base'

export function AnnualReportSection() {
  return (
    <ReportCover as="h2" id="annual-report" className="border-b border-border-subtle py-16 lg:py-22">
      <Button href={REPORT_PATH} size="lg">
        Explore the 2026 report <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
      <a href={REPORT_PDF} target="_blank" rel="noopener noreferrer" className={REPORT_OUTLINE_BUTTON}>
        <Download className="h-4 w-4" aria-hidden="true" /> Download (PDF, 8 MB)
      </a>
    </ReportCover>
  )
}
