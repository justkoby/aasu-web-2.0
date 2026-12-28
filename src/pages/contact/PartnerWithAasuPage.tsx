import { Container } from '@/components/layout/Container'
import { InnerPageHero } from '@/components/layout/InnerPageHero'
import { AppLink } from '@/components/ui/AppLink'
import { EmailFormFooter, Reveal, SectionHeading } from '@/components/ui'
import { PARTNERSHIP_TRACKS } from '@/data/contact'
import { useEmailForm, usePageMeta } from '@/hooks'

export function PartnerWithAasuPage() {
  usePageMeta(
    'Partner With AASU',
    'Explore institutional collaboration, programme co-design and strategic partnership opportunities with the All-Africa Students Union.',
  )

  const { status, mailtoHref, onSubmit } = useEmailForm(
    'Partnership proposal',
    'info@aasuonline.org',
  )

  return (
    <>
      <InnerPageHero
        title="Partner With AASU"
        subtitle="Collaborate with the continental representative organisation of African students to advance education, skills, climate action and youth leadership."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
          { label: 'Partner With AASU' },
        ]}
        images={[
          {
            src: '/images/web/nels-breakout.webp',
            alt: 'International and African institutional partners collaborating with AASU in Ghana',
          },
          {
            src: '/images/web/cfs-panel.webp',
            alt: 'AASU and partner speakers at the Climate Forward Summit',
          },
        ]}
      />

      {/* Partnership Opportunities */}
      <section className="border-b border-border-subtle bg-surface py-14 lg:py-18">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                title="Institutional Collaboration Across Africa"
                description="AASU partners with continental organisations, universities, governments, civil society and development agencies on measurable student-centred initiatives."
              />
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {PARTNERSHIP_TRACKS.map((track) => (
                  <article
                    key={track.title}
                    className="rounded-2xl border border-border-subtle bg-surface-card p-5"
                  >
                    <h3 className="font-display text-base font-bold text-ink">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {track.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-6">
              <figure className="relative overflow-hidden rounded-3xl border border-border-subtle bg-[#101114]">
                <img
                  src="/images/web/nels-consortium.webp"
                  alt="African and European consortium partners at the NELS Strategic Partners Meeting"
                  className="aspect-[4/3] w-full object-cover object-top"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#101114]/92 via-[#101114]/60 to-transparent px-5 pb-4 pt-16 text-xs text-neutral-200">
                  Consortium collaboration between AASU, African universities
                  and European partners.{' '}
                  <AppLink
                    href="/about/partners"
                    className="font-semibold text-aasu-white underline decoration-aasu-red underline-offset-2 transition-colors hover:text-aasu-red"
                  >
                    View current partners
                  </AppLink>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Partnership Enquiry & Proposal Submission */}
      <section className="bg-surface-alt py-14 lg:py-18">
        <Container>
          <div className="mx-auto max-w-3xl rounded-3xl border border-border-subtle bg-surface-card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-ink">
              Partnership Enquiry &amp; Proposal Submission
            </h2>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-org"
                    className="block font-display text-xs font-semibold text-ink-secondary"
                  >
                    Organisation Name *
                  </label>
                  <input
                    id="partner-org"
                    name="organisation"
                    type="text"
                    required
                    placeholder="Institution or organisation name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-contact"
                    className="block font-display text-xs font-semibold text-ink-secondary"
                  >
                    Contact Person *
                  </label>
                  <input
                    id="partner-contact"
                    name="name"
                    type="text"
                    required
                    placeholder="Primary representative"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-email"
                    className="block font-display text-xs font-semibold text-ink-secondary"
                  >
                    Contact Email *
                  </label>
                  <input
                    id="partner-email"
                    name="email"
                    type="email"
                    required
                    placeholder="representative@organisation.org"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-type"
                    className="block font-display text-xs font-semibold text-ink-secondary"
                  >
                    Partnership Type *
                  </label>
                  <select
                    id="partner-type"
                    name="partnership_type"
                    defaultValue=""
                    required
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="" disabled>
                      Select partnership category
                    </option>
                    <option value="institutional">
                      Institutional / Continental Cooperation
                    </option>
                    <option value="academic">
                      Academic / University Partnership
                    </option>
                    <option value="programme">
                      Joint Programme or Research
                    </option>
                    <option value="event">Summit / Event Collaboration</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="partner-summary"
                  className="block font-display text-xs font-semibold text-ink-secondary"
                >
                  Proposal Summary *
                </label>
                <textarea
                  id="partner-summary"
                  name="proposal_summary"
                  rows={4}
                  required
                  placeholder="Outline your proposed collaboration, objectives and timeline..."
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <p className="text-xs leading-relaxed text-ink-secondary">
                Have a concept note or supporting document? Email it to{' '}
                <a
                  href="mailto:info@aasuonline.org?subject=AASU%20Partnership%20Proposal"
                  className="font-semibold text-aasu-red underline"
                >
                  info@aasuonline.org
                </a>
                .
              </p>

              <EmailFormFooter
                status={status}
                mailtoHref={mailtoHref}
                submitLabel="Send Proposal"
              />
            </form>
          </div>
        </Container>
      </section>
    </>
  )
}
