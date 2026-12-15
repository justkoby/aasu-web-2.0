import type { ReactNode } from 'react'
import { Container } from '@/components/layout/Container'
import { InnerPageHero } from '@/components/layout/InnerPageHero'
import { AppLink } from '@/components/ui/AppLink'
import { SECRETARIAT_CONTACT } from '@/data/contact'
import { usePageMeta } from '@/hooks'

// Before launch: AASU must resolve every <ToConfirm>, approve the text, then
// delete the draft notice and set the effective date below.

function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-200 px-1.5 py-0.5 font-semibold text-black">
      [AASU to confirm: {children}]
    </mark>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  )
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <AppLink href={href} className="font-semibold text-aasu-red underline">
      {children}
    </AppLink>
  )
}

const LIST = 'list-disc space-y-2 pl-5'

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy',
    'How the All-Africa Students Union (AASU) collects, uses and protects personal information on this website.',
  )

  return (
    <>
      <InnerPageHero
        title="Privacy Policy"
        subtitle="What personal information this website collects, why, who receives it and the choices you have."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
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
            <p
              role="note"
              className="rounded-2xl border border-border-subtle bg-aasu-red/[0.06] p-4 text-sm text-ink"
            >
              <strong>Draft for review, 14 December 2026.</strong> This policy
              has not yet been approved by AASU and is not in effect.
            </p>

            <Section title="Who we are">
              <p>
                This website is run by All Africa Students Union (AASU), a
                company limited by guarantee registered in Ghana (registration
                number CG076882017), of {SECRETARIAT_CONTACT.address}. AASU is
                responsible for the personal information you send us through
                it. For any privacy
                question, email{' '}
                <TextLink href="mailto:info@aasuonline.org">
                  info@aasuonline.org
                </TextLink>
                .
              </p>
              <p>
                <ToConfirm>
                  Data Protection Commission registration number, and the person
                  responsible for data protection
                </ToConfirm>
              </p>
            </Section>

            <Section title="What we collect and why">
              <ul className={LIST}>
                <li>
                  <strong className="text-ink">Contact form:</strong> your name,
                  email address, subject and message, so we can read and answer
                  your enquiry.
                </li>
                <li>
                  <strong className="text-ink">Partnership form:</strong> your
                  organisation, contact name, email address, partnership type
                  and proposal summary, so we can assess and respond to your
                  proposal.
                </li>
                <li>
                  <strong className="text-ink">Emails and calls:</strong>{' '}
                  whatever you choose to tell us when you contact us directly.
                </li>
              </ul>
              <p>
                Sending us this information is your choice, and we handle it on
                the basis of your consent. All fields on the two forms are
                required, because without them we cannot reply. You can use the
                rest of the website without giving us your details.
              </p>
              <p>
                <ToConfirm>
                  enquiries are used only to respond, and nobody is added to a
                  mailing list without agreeing first
                </ToConfirm>
              </p>
              <p>
                Please do not send passwords, medical details or evidence about
                a student complaint through these forms. See{' '}
                <TextLink href="/contact/student-support">
                  Student Rights &amp; Support
                </TextLink>{' '}
                instead.
              </p>
            </Section>

            <Section title="Information stored on your device">
              <p>
                This website does not set its own cookies and does not use
                analytics or advertising trackers. It saves two display
                settings in your browser: light or dark mode, and the font
                style. They stay on your device, are not sent to us, and can be
                removed by clearing your browser&rsquo;s site data.
              </p>
            </Section>

            <Section title="Other services involved">
              <ul className={LIST}>
                <li>
                  <strong className="text-ink">Web3Forms</strong> delivers form
                  messages to our inbox. Its servers are in the United States,
                  so your message leaves your country. Web3Forms says it does
                  not store form submissions, and that it deletes server logs,
                  which may contain personal information, about every two
                  months.
                </li>
                <li>
                  <strong className="text-ink">Google Fonts</strong> supplies
                  some of our lettering. Your browser connects to Google when a
                  page loads, which shares your IP address with Google.
                </li>
                <li>
                  <strong className="text-ink">YouTube</strong> videos load only
                  when you press play, using YouTube&rsquo;s privacy-enhanced
                  address. Google then receives information about your visit.
                </li>
                <li>
                  <strong className="text-ink">Our website host</strong> may
                  record technical details such as your IP address in its server
                  logs.{' '}
                  <ToConfirm>name of the hosting company and email provider</ToConfirm>
                </li>
              </ul>
              <p>
                Google explains how it uses information in the{' '}
                <TextLink href="https://policies.google.com/privacy">
                  Google Privacy Policy
                </TextLink>
                . We also link to other websites, including social media, which
                have their own policies.
              </p>
              <p>
                <ToConfirm>
                  personal information is never sold, and whether it is ever
                  shared with member unions or partners
                </ToConfirm>
              </p>
            </Section>

            <Section title="How long we keep it">
              <p>
                <ToConfirm>
                  how long enquiries and partnership proposals are kept, and who
                  in the Secretariat can read them
                </ToConfirm>
              </p>
            </Section>

            <Section title="Your rights">
              <p>
                Under Ghana&rsquo;s Data Protection Act, 2012 (Act 843), you
                have rights over your personal information. These include the
                right to:
              </p>
              <ul className={LIST}>
                <li>know what we hold about you, why, and who receives it;</li>
                <li>have information that is wrong corrected or erased;</li>
                <li>withdraw your consent at any time;</li>
                <li>
                  object to processing that causes you unwarranted damage or
                  distress;
                </li>
                <li>refuse direct marketing; and</li>
                <li>complain, and seek compensation for damage or distress.</li>
              </ul>
              <p>
                To use any of these rights, email{' '}
                <TextLink href="mailto:info@aasuonline.org?subject=Privacy%20request">
                  info@aasuonline.org
                </TextLink>
                . We may need to check your identity first.{' '}
                <ToConfirm>how quickly AASU will reply</ToConfirm>
              </p>
              <p>
                If you are not satisfied with our answer, you can complain free
                of charge to the{' '}
                <TextLink href="https://dpc.gov.gh/consumer-help/complaints/">
                  Data Protection Commission of Ghana
                </TextLink>
                . If you live elsewhere, you may also have rights under your own
                country&rsquo;s law.
              </p>
            </Section>

            <Section title="Children and young people">
              <p>
                Our forms are not intended for children. If you are under 18,
                please ask a parent, guardian or teacher to contact us for you.{' '}
                <ToConfirm>
                  age limit, and how consent is handled for photographs of
                  school pupils in news and gallery pages
                </ToConfirm>
              </p>
            </Section>

            <Section title="Changes to this policy">
              <p>
                If we change how we handle personal information, we will update
                this page and its date. <ToConfirm>effective date</ToConfirm>
              </p>
            </Section>
          </div>
        </Container>
      </div>
    </>
  )
}
