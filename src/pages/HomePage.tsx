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
  VoicesSection,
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
      <VoicesSection />
      <LatestFromAasuSection />
      <VideosSection />
      <KnowledgeHubSection />
      <OpportunitiesSection />
      <PartnershipsCtaSection />
    </>
  )
}
