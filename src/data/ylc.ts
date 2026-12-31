import { MEDIA_ALBUMS } from './newsMedia'

// Youth Leadership Cohort (YLC). Results come from the Annual Report 2026 (activity 4.3, page 45); weeks and tracks
// from ylc.aasuonline.org; 2027 dates from the Annual Programme 2027 (activity 21).

export const YLC_PATH = '/what-we-do/programmes/ylc'
export const YLC_SITE = 'https://ylc.aasuonline.org/'
export const YLC_INSTAGRAM = 'https://www.instagram.com/theyouthleadershipcohort/'
export const YLC_SUMMARY =
  'Seven weeks of diplomacy, policy and leadership training for young Africans, ending in a Model United Nations General Assembly.'

export const YLC_PHOTOS = MEDIA_ALBUMS.find((a) => a.slug === 'youth-leadership-cohort')?.assets ?? []

/** The 2026 cohort, from application to graduation. */
export const YLC_FUNNEL = [
  { value: 2800, suffix: '+', label: 'applied' },
  { value: 450, label: 'admitted' },
  { value: 300, prefix: '~', label: 'graduated' },
]

export const YLC_TRACKS = [
  {
    slug: 'diplomacy',
    title: 'Diplomacy & International Affairs',
    short: 'Negotiate',
    explore: ['International law and treaties', 'Conflict resolution strategies', 'UN committee mechanics', 'Bilateral negotiations'],
    careers: ['Foreign service officer', 'International rights lawyer', 'UN agency representative'],
    photo: 2,
  },
  {
    slug: 'governance',
    title: 'Governance & Public Policy',
    short: 'Govern',
    explore: ['Policy analysis', 'Legislative drafting', 'Public administration', 'Leadership dynamics'],
    careers: ['Policy analyst', 'Government affairs officer', 'NGO programme director'],
    photo: 7,
  },
  {
    slug: 'innovation',
    title: 'Youth Innovation & Social Impact',
    short: 'Build',
    explore: ['Working with the SDGs', 'African youth agenda policy', 'Social enterprise models', 'Impact measurement'],
    careers: ['Social entrepreneur', 'CSR operations manager', 'Innovation hub lead'],
    photo: 8,
  },
]

export const YLC_WEEKS = [
  { title: 'Orientation', text: 'Meet your cohort, the UN system and leadership basics.' },
  { title: 'Diplomacy', text: 'Geopolitics, negotiation and how committees work.' },
  { title: 'Policy', text: 'Write resolutions, analyse policy, speak in public.' },
  { title: 'Governance', text: 'Mentorship, guest speakers and governance deep dives.' },
  { title: 'Innovation', text: 'The SDGs, Africa’s youth agenda and enterprise.' },
  { title: 'Simulation', text: 'A full committee run-through before the Assembly.' },
  { title: 'Assembly', text: 'Model UN, awards and graduation.' },
]

export const YLC_NEXT = [
  { when: 'May 2027', what: 'Applications' },
  { when: 'June 2027', what: 'Selection' },
  { when: 'July to September 2027', what: 'Seven Saturday sessions' },
  { when: 'October 2027', what: 'Graduation' },
]

export const YLC_PARTNERS = [
  'Youth Diplomacy Institute (YDI)', 'Ministry of Foreign Affairs and Regional Integration', 'Foreign Service Institute',
  'Embassy of the Kingdom of Morocco in Ghana', 'University of Ghana', 'Model African Union Conference (MAUCON)',
]
