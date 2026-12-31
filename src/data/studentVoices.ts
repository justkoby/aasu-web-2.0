// Student Voices. Videos and facts come from AASU's earlier Student Voices page; headlines are the speakers' own words
// (see the captions in public/videos/voices). Positions are the ones in about.ts.
// The 2022 child labour testimonies are left out until consent for this use is confirmed.

export const VOICES_PATH = '/news/student-voices'
export const VOICES_SUMMARY = 'Students and young leaders across Africa, in their own words.'

export const VOICE_THEMES = [
  { slug: 'women', label: 'Women who lead' },
  { slug: 'education', label: 'Education' },
  { slug: 'refugees', label: 'Refugees' },
  { slug: 'climate', label: 'Climate' },
] as const

const WOMENS_DAY = '/annual-report/2026/gender-equity-social-inclusion#activity-2-1'

export const VOICES = [
  { slug: 'boago-dodo-chingapani', theme: 'women', name: 'Boago Dodo Chingapani', line: '“Never apologise for taking up the space”', role: 'AASU Secretary for Gender & Affirmative Action, Botswana. International Women’s Day 2026.', report: WOMENS_DAY, featured: true },
  { slug: 'andhira-kara', theme: 'refugees', name: 'Andhira Kara', line: '“Not just celebrating resilience”', role: 'Lead Country Researcher for Kenya, Local Engagement Refugee Research Network. World Refugee Day.', wide: true, featured: true },
  { slug: 'habiba-mohamed', theme: 'women', name: 'Habiba Mohamed Abdallah', line: '“My answer is so simple: why not?”', role: 'AASU Executive Committee Member for North Africa, Egypt. International Women’s Day 2026.', report: WOMENS_DAY, featured: true },
  { slug: 'lawrencia-awinsogya', theme: 'climate', name: 'Lawrencia Awinsogya', line: '“I would have made recycling my restraining order”', role: 'Poet. “The History of Pollution”, a poem shared ahead of the Guiding Green Growth Summit 2023.', featured: true },
  { slug: 'oumu-sall', theme: 'women', name: 'Oumu Sall', line: '“You should go for it”', role: 'AASU Executive Committee Member for West Africa, Liberia. International Women’s Day 2026.', report: WOMENS_DAY },
  { slug: 'day-of-the-african-child', theme: 'education', name: 'Day of the African Child', line: '“No child should be left out”', role: 'AASU and Child Rights International visit the Madina Cluster of Schools in Accra, June 2024.', report: '/annual-report/2024/gender-advocacy#activity-4-1', wide: true },
  { slug: 'rosalia-djedjo', theme: 'women', name: 'Rosália Djedjo', line: '“May we support each other”', role: 'AASU Vice President for West Africa, Guinea-Bissau. International Women’s Day 2026. In Portuguese, with English captions.', report: WOMENS_DAY, portuguese: true },
].map((v) => ({
  report: undefined,
  wide: false,
  featured: false,
  portuguese: false,
  ...v,
  src: `/videos/voices/${v.slug}.mp4`,
  loop: `/videos/voices/${v.slug}-loop.mp4`,
  poster: `/videos/voices/${v.slug}.webp`,
  captions: `/videos/voices/${v.slug}.vtt`,
}))

export type Voice = (typeof VOICES)[number]

export const SHARE_STORY_MAILTO = `mailto:info@aasuonline.org?subject=${encodeURIComponent('My story for Student Voices')}&body=${encodeURIComponent('Name:\nCountry:\nUniversity or student union:\n\nMy story:\n')}`
