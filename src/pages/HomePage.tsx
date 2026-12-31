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
  YlcSection,
} from '@/components/sections'

export function HomePage() {
  return (
    <>
      <AnniversaryHero />
      <AtAGlanceSection />
      <YlcSection />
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
