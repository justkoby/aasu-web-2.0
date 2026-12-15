import {
  LegalPage,
  LIST,
  Section,
  TextLink,
  ToConfirm,
} from '@/components/layout/LegalPage'
import { SECRETARIAT_CONTACT } from '@/data/contact'

export function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      subtitle="The terms that apply when you visit and use the All-Africa Students Union website."
      metaDescription="Terms of use for the All-Africa Students Union (AASU) website: content, acceptable use, opportunities, external links and liability."
      draftDate="15 December 2026"
    >
      <Section title="About these terms">
        <p>
          This website is run by All Africa Students Union (AASU), a company
          limited by guarantee registered in Ghana (registration number
          CG076882017), of {SECRETARIAT_CONTACT.address}. By using the website
          you agree to these terms. If you do not agree, please do not use it.
        </p>
        <p>
          How we handle personal information is explained separately in our{' '}
          <TextLink href="/privacy">Privacy Policy</TextLink>.
        </p>
      </Section>

      <Section title="Our content">
        <p>
          Unless stated otherwise, the text, photographs, publications and
          design of this website belong to AASU. The AASU name and logo are
          AASU&rsquo;s identity and may not be used in a way that suggests
          AASU endorses you, your organisation or your activity.
        </p>
        <p>
          Partner names and logos belong to their owners and appear here only
          to show our working relationships. Some publications are produced
          with partners and carry their own terms, which are stated in the
          documents.
        </p>
        <p>
          <ToConfirm>
            whether the media, students and member unions may reuse news
            articles, photographs and publications, and the credit line they
            must use (for example &ldquo;Source: All-Africa Students Union
            (AASU)&rdquo;)
          </ToConfirm>
        </p>
      </Section>

      <Section title="Using the website">
        <p>You agree not to:</p>
        <ul className={LIST}>
          <li>
            use the website for anything unlawful, or to harass or deceive
            others;
          </li>
          <li>
            pretend to be AASU or an AASU official, or present a document as
            issued by AASU when it was not;
          </li>
          <li>
            send spam, harmful code or misleading information through our
            forms; or
          </li>
          <li>
            try to disrupt the website or gain access to parts of it that are
            not public.
          </li>
        </ul>
      </Section>

      <Section title="Accuracy of information">
        <p>
          We work to keep the website accurate and up to date, but the content
          is provided for general information. Dates, figures and details may
          change, and some pages note information still awaiting confirmation.
          Official AASU positions are those published as statements and press
          releases.
        </p>
      </Section>

      <Section title="Opportunities, events and external links">
        <p>
          Many scholarships, fellowships, conferences and other opportunities
          listed on this website are run by other organisations. They decide
          who is eligible and who is selected, and their own terms apply. We
          cannot guarantee that an opportunity is still open or that its
          details have not changed, so always check with the organiser before
          applying.
        </p>
        <p>
          We link to other websites, including partners and social media. We
          are not responsible for their content, availability or privacy
          practices.
        </p>
        <p>
          <ToConfirm>
            whether AASU ever charges fees for membership, events or
            opportunities, so the website can warn students about people
            requesting payment in AASU&rsquo;s name
          </ToConfirm>
        </p>
      </Section>

      <Section title="Liability">
        <p>
          To the extent the law allows, AASU is not liable for any loss arising
          from your use of this website, from relying on its content, or from
          the website being unavailable. Nothing in these terms limits
          liability that cannot be limited by law.
        </p>
        <p>
          <ToConfirm>
            AASU&rsquo;s lawyer has reviewed this section
          </ToConfirm>
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of the Republic of Ghana.{' '}
          <ToConfirm>
            that disputes go to the courts of Ghana
          </ToConfirm>
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          We may update these terms. The version on this page is the one that
          applies, with the date it took effect.{' '}
          <ToConfirm>effective date</ToConfirm>
        </p>
        <p>
          Questions about these terms can be sent to{' '}
          <TextLink href="mailto:info@aasuonline.org?subject=Terms%20of%20Use">
            info@aasuonline.org
          </TextLink>
          .
        </p>
      </Section>
    </LegalPage>
  )
}
