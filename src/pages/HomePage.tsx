import {
  AnniversaryHero,
  AnnualReportSection,
  AtAGlanceSection,
  KnowledgeHubSection,
  LatestFromAasuSection,
  MembershipSection,
  OpportunitiesSection,
  PartnershipsCtaSection,
  ProgrammesSection,
  StrategicPrioritiesSection,
  VideosSection,
} from '@/components/sections'

export function HomePage() {
  return (
    <>
      <AnniversaryHero />
      <AtAGlanceSection />
      <AnnualReportSection />
      <StrategicPrioritiesSection />
      <MembershipSection />
      <ProgrammesSection />
      <LatestFromAasuSection />
      <VideosSection />
      <KnowledgeHubSection />
      <OpportunitiesSection />
      <PartnershipsCtaSection />
    </>
  )
}
