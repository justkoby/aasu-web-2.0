import type { ReactNode } from 'react'
import { Container } from '@/components/layout/Container'
import { InnerPageHero } from '@/components/layout/InnerPageHero'
import { AppLink } from '@/components/ui/AppLink'
import { usePageMeta } from '@/hooks'

// Shared layout for Privacy Policy, Terms of Use and Accessibility.
// Before launch: AASU must resolve every <ToConfirm>, approve the text, then
// remove `draftDate` from the page so the draft notice disappears.

export function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-200 px-1.5 py-0.5 font-semibold text-black">
      [AASU to confirm: {children}]
    </mark>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  )
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <AppLink href={href} className="font-semibold text-aasu-red underline">
      {children}
    </AppLink>
  )
}

export const LIST = 'list-disc space-y-2 pl-5'

interface LegalPageProps {
  title: string
  subtitle: string
  metaDescription: string
  draftDate?: string
  children: ReactNode
}

export function LegalPage({
  title,
  subtitle,
  metaDescription,
  draftDate,
  children,
}: LegalPageProps) {
  usePageMeta(title, metaDescription)

  return (
    <>
      <InnerPageHero
        title={title}
        subtitle={subtitle}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: title }]}
        images={[
          {
            src: '/images/web/hero-asw.webp',
            alt: 'All-Africa Students Union representatives at continental forum',
          },
        ]}
      />

      <div className="bg-surface py-14 lg:py-18">
        <Container>
          <div className="mx-auto max-w-3xl space-y-9 text-base leading-relaxed text-ink-secondary">
            {draftDate && (
              <p
                role="note"
                className="rounded-2xl border border-border-subtle bg-aasu-red/[0.06] p-4 text-sm text-ink"
              >
                <strong>Draft for review, {draftDate}.</strong> This page has
                not yet been approved by AASU and is not in effect.
              </p>
            )}
            {children}
          </div>
        </Container>
      </div>
    </>
  )
}
