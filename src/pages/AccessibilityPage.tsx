import {
  LegalPage,
  LIST,
  Section,
  TextLink,
  ToConfirm,
} from '@/components/layout/LegalPage'

export function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      subtitle="How we make this website usable for as many people as possible, where it still falls short, and how to tell us about a problem."
      metaDescription="Accessibility statement for the All-Africa Students Union (AASU) website: features, known limitations and how to report a problem."
      draftDate="15 December 2026"
    >
      <Section title="Our commitment">
        <p>
          AASU represents students of every background and ability, and we want
          everyone to be able to use this website. We aim to meet the Web
          Content Accessibility Guidelines (WCAG) 2.2 at level AA.
        </p>
        <p>
          The website has not yet been independently audited against these
          guidelines, so we do not claim full conformance.{' '}
          <ToConfirm>whether AASU will commission an accessibility audit, and when</ToConfirm>
        </p>
      </Section>

      <Section title="What we have done">
        <ul className={LIST}>
          <li>
            A &ldquo;skip to main content&rdquo; link lets keyboard and screen
            reader users jump past the menu.
          </li>
          <li>
            The website can be used with a keyboard, and the item in focus is
            clearly outlined.
          </li>
          <li>
            Images have text descriptions, and form fields and icon buttons are
            labelled for screen readers.
          </li>
          <li>
            Animations are reduced or switched off when your device is set to
            reduce motion.
          </li>
          <li>
            You can switch between light and dark mode with the button at the
            top of every page.
          </li>
        </ul>
      </Section>

      <Section title="Known limitations">
        <ul className={LIST}>
          <li>
            The homepage slideshow moves to the next slide every seven seconds.
            It pauses while you point at it or move into it with the keyboard,
            and stays still if your device is set to reduce motion, but it does
            not yet have its own pause button.
          </li>
          <li>
            Some publications are PDF documents that may not work well with
            screen readers. If you need one in another format, please ask us.
          </li>
          <li>
            Videos are hosted on YouTube, and not all of them have captions.
          </li>
          <li>
            The website is currently in English only.{' '}
            <ToConfirm>plans for French, Portuguese or Arabic versions</ToConfirm>
          </li>
        </ul>
      </Section>

      <Section title="Tell us about a problem">
        <p>
          If something on this website is hard to use, or you need information
          in a different format, email{' '}
          <TextLink href="mailto:info@aasuonline.org?subject=Accessibility%20problem">
            info@aasuonline.org
          </TextLink>{' '}
          and tell us the page address and what went wrong. We will do our best
          to help and to fix the problem.{' '}
          <ToConfirm>how quickly AASU will reply</ToConfirm>
        </p>
      </Section>

      <Section title="About this statement">
        <p>
          This statement was prepared in December 2026 from our own review of
          the website. We will update it as we make improvements.{' '}
          <ToConfirm>effective date</ToConfirm>
        </p>
      </Section>
    </LegalPage>
  )
}
