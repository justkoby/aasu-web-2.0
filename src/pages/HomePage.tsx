import {
  AnniversaryHero,
  AnnualReportSection,
  AtAGlanceSection,
  EndOfYearSection,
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
      <EndOfYearSection />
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
