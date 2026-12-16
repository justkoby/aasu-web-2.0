import {
  AnniversaryHero,
  AtAGlanceSection,
  KnowledgeHubSection,
  LatestFromAasuSection,
  MembershipSection,
  OpportunitiesSection,
  PartnershipsCtaSection,
  ProgrammesSection,
  StrategicPrioritiesSection,
} from '@/components/sections'

export function HomePage() {
  return (
    <>
      <AnniversaryHero />
      <AtAGlanceSection />
      <StrategicPrioritiesSection />
      <MembershipSection />
      <ProgrammesSection />
      <LatestFromAasuSection />
      <KnowledgeHubSection />
      <OpportunitiesSection />
      <PartnershipsCtaSection />
    </>
  )
}
