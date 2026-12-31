import report from './annualReport2026.json'

// annualReport2026.json holds the report text from the Word version (30 December 2026), with photos
// and page numbers from the PDF. The PDF repeats a neighbouring activity's paragraph by mistake in
// 1.4, 3.3, 4.5 and 6.3, so its text differs there.

/** [file name, width, height] */
export type ReportImage = [string, number, number]

export interface ReportEngagement {
  num: string
  title: string
  page: number
  summary: string[]
  reachLabel: string
  reach?: string | string[]
  outcomes?: string | string[]
  lessons?: string[]
  nextSteps?: string[]
  evidence?: string
  partners?: string
  partnersImage?: ReportImage
  people?: { label: string; text: string | string[] }
  images: ReportImage[]
}

export interface ReportStat {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

export interface ReportUnit {
  number: number
  slug: string
  title: string
  color: string
  image: string
  headline: string
  intro: string
  stats: ReportStat[]
}

/** What the shared unit page needs to know about one year's report. */
export interface AnnualReport {
  year: number
  path: string
  pdf: string
  unitNoun: string
  units: ReportUnit[]
  engagements: ReportEngagement[]
  image: (name: string) => string
}

export const REPORT_PATH = '/annual-report/2026'
export const REPORT_PDF = '/documents/aasu-annual-report-2026.pdf'
export const REPORT_COVER = '/images/publications/cover-annual-report-2026.webp'
export const reportImage = (name: string) => `/images/annual-report-2026/${name}.webp`

export const { foreword: FOREWORD, executiveSummary: EXECUTIVE_SUMMARY, conclusion: CONCLUSION } = report

const ENGAGEMENTS = report.engagements as unknown as ReportEngagement[]
export const ENGAGEMENT_COUNT = ENGAGEMENTS.length
export const engagementsFor = (unit: ReportUnit) =>
  ENGAGEMENTS.filter((e) => e.num.startsWith(`${unit.number}.`))

export const REPORT_UNITS: ReportUnit[] = [
  {
    number: 1,
    slug: 'education-students-rights',
    title: 'Education & Students’ Rights',
    color: '#6b0c13',
    image: 'unit-education',
    headline: 'Students as partners in education reform',
    intro:
      'The Unit advanced equitable, relevant and high-quality education through advocacy on digital transformation, skills development, inclusion, institutional governance and student participation. Its engagements supported the CESA commitment to recognise students as partners in education reform while also extending practical support to school learners.',
    stats: [
      { value: 1500, suffix: '+', label: 'Pupils reached by the AASU Inspire Tour' },
      { value: 49, label: 'African countries at the Africa Youth Summit, Harare' },
      { value: 35, label: 'Countries in the HAQAA3 mapping study' },
    ],
  },
  {
    number: 2,
    slug: 'gender-equity-social-inclusion',
    title: 'Gender Equity & Social Inclusion',
    color: '#a8441f',
    image: 'unit-gender',
    headline: 'Safer schools and stronger pathways for women and girls',
    intro:
      'The Unit promoted gender equality, learner wellbeing and meaningful participation in leadership through advocacy, outreach, stakeholder coordination and cross-sector partnerships. Its portfolio linked the CESA equity agenda to practical barriers experienced by girls, young women, adolescents and marginalised groups.',
    stats: [
      { value: 700, suffix: '+', label: 'Women and girls at the Obaasima Summit' },
      { value: 100, prefix: 'Over ', label: 'Female students screened for breast cancer' },
      { value: 120, label: 'Learners reached by Adolescence 360 in Winneba' },
    ],
  },
  {
    number: 3,
    slug: 'climate-action-sustainability',
    title: 'Climate Action & Environmental Sustainability',
    color: '#0f6135',
    image: 'unit-climate',
    headline: 'From green skills policy to hands in the soil',
    intro:
      'The Unit positioned students as partners in climate-resilient education and environmental governance. Its work connected policy dialogue on greening skills and qualifications with global sustainability networks, youth climate advocacy, technical training and community action.',
    stats: [
      { value: 500, suffix: '+', label: 'Volunteers at the World Clean-up Day exercise' },
      { value: 200, suffix: '+', label: 'Participants at RCOY Africa ahead of COP31' },
      { value: 24, label: 'Seedlings donated and planted in Tadzewu' },
    ],
  },
  {
    number: 4,
    slug: 'capacity-building-employability',
    title: 'Capacity Building, Skills Development & Employability',
    color: '#2a2563',
    image: 'unit-capacity',
    headline: 'Preparing student leaders for the world of work',
    intro:
      'The Unit strengthened student leadership, professional competence and pathways to employability through applied training, international cooperation, school outreach and institutional development. Its portfolio contributed to CESA’s emphasis on relevant learning, responsible innovation and student-led transformation.',
    stats: [
      { value: 350, suffix: '+', label: 'Reported participants in two NELS cycles' },
      { value: 300, prefix: '~', label: 'Youth Leadership Cohort graduates' },
      { value: 150, suffix: '+', label: 'Student leaders trained over three editions' },
    ],
  },
  {
    number: 5,
    slug: 'migration-mobility-exchanges',
    title: 'Migration, Mobility & Exchanges',
    color: '#43225f',
    image: 'unit-mobility',
    headline: 'Fair recognition and safe, inclusive mobility',
    intro:
      'The Unit worked to advance equitable mobility, recognition of qualifications and cross-border learning while strengthening partnerships that connect young people to education, health, employment and development opportunities.',
    stats: [
      { value: 6, label: 'Engagements on mobility, mentoring, health and youth partnership' },
      { value: 50, prefix: 'Over ', label: 'Participants in the AASU Youth Mobility Talk' },
      { value: 2, label: 'GDN sessions on fair recognition and credit transfer' },
    ],
  },
  {
    number: 6,
    slug: 'democracy-peace-security',
    title: 'Democracy, Good Governance, Peace & Security',
    color: '#7d5a1f',
    image: 'unit-democracy',
    headline: 'Young people as agents of accountability and peace',
    intro:
      'The Unit advanced the Union’s commitment to democratic accountability, peace and security, responsible leadership and civic participation. Its 2026 work linked student agency to wider conditions necessary for resilient education systems and sustainable societies.',
    stats: [
      { value: 4, label: 'Engagements on justice, democracy, security and integrity' },
      { value: 50, suffix: '+', label: 'Online participants in the Mandela Day webinar' },
      { value: 50, prefix: 'Over ', label: 'Participants in the Anti-Corruption Day webinar' },
    ],
  },
  {
    number: 7,
    slug: 'pan-africanism-african-culture',
    title: 'Pan-Africanism & African Culture',
    color: '#3b3534',
    image: 'unit-culture',
    headline: 'Youth diplomacy rooted in African culture',
    intro:
      'The Unit continued to promote Pan-African solidarity, intercultural learning, youth diplomacy and cooperation between African students on the continent and in the diaspora. The year’s documented engagement examined how people-centred modernisation can draw on technology, vocational education and cultural heritage.',
    stats: [
      { value: 5, label: 'Delegates at the Sixth China-Africa Future Leaders’ Dialogue' },
    ],
  },
]

export const REPORT_2026: AnnualReport = {
  year: 2026,
  path: REPORT_PATH,
  pdf: REPORT_PDF,
  unitNoun: 'unit',
  units: REPORT_UNITS,
  engagements: ENGAGEMENTS,
  image: reportImage,
}

export const REPORT_HIGHLIGHTS: { label: string; note?: string; stats: ReportStat[] }[] = [
  {
    label: 'Learning & leadership',
    stats: [
      { value: 1500, suffix: '+', label: 'Pupils reached across three editions of the AASU Inspire Tour' },
      { value: 350, suffix: '+', label: 'Reported participants in two NELS training cycles' },
      { value: 300, prefix: '~', label: 'Youth Leadership Cohort graduates, from 450 admitted' },
      { value: 150, suffix: '+', label: 'Student leaders trained over three editions' },
      { value: 60, label: 'Staff, interns, volunteers and service personnel trained' },
    ],
  },
  {
    label: 'Climate & wellbeing',
    stats: [
      { value: 500, suffix: '+', label: 'Volunteers mobilised for the World Clean-up Day beach exercise' },
      { value: 200, suffix: '+', label: 'Online participants in the Eco Ambassadors workshop, plus 95+ in person' },
      { value: 200, suffix: '+', label: 'Participants at the Regional Conference of Youth (RCOY) Africa' },
      { value: 120, label: 'Learners reached by the Adolescence 360 Health Outreach' },
      { value: 100, prefix: 'Over ', label: 'Female students screened for breast cancer' },
    ],
  },
  {
    label: 'Continental voice',
    note: 'Summit and congress attendance is event-level reach, not beneficiaries directly served by AASU.',
    stats: [
      { value: 49, label: 'African countries represented at the Africa Youth Summit in Harare' },
      { value: 35, label: 'Countries covered by the HAQAA3 mapping study' },
      { value: 500, prefix: '~', label: 'Participants at the Africa Youth Summit' },
      { value: 5000, suffix: '+', label: 'Attendees at the Global Sustainable Development Congress, Jakarta' },
      { value: 400, label: 'Participants at the Africa Youth Gender & Climate Action Conference' },
    ],
  },
]

export const AT_A_GLANCE: ReportStat[] = [
  { value: 170, suffix: 'M+', label: 'Students represented across Africa and the diaspora' },
  { value: 85, prefix: 'Over ', label: 'Member Unions in the network' },
  { value: REPORT_UNITS.length, label: 'Programme working units' },
  { value: ENGAGEMENT_COUNT, label: 'Programme activities documented in this report' },
]

export const REPORT_OBJECTIVES = [
  { title: 'Advocate', text: 'Strengthen student leaders’ and unions’ capacity for evidence-based advocacy, policy engagement and social accountability in support of CESA 2026–2035.' },
  { title: 'Consult', text: 'Organise national-level student consultations to assess progress, identify barriers and formulate actionable recommendations.' },
  { title: 'Convene', text: 'Convene forums, workshops and roundtables to integrate student perspectives into CESA implementation and monitoring.' },
  { title: 'Equip', text: 'Support skills and innovation programmes that equip learners with digital literacy, responsible AI awareness, green skills, technical and entrepreneurial competencies.' },
  { title: 'Collaborate', text: 'Collaborate with governments, institutions, development partners and civil society to implement student-driven initiatives with measurable outputs and shared accountability.' },
]

export const EXECUTIVE_ENGAGEMENTS: { date: string; title: string; place: string; text: string; image?: string }[] = [
  { date: 'March', title: 'African Youth Leadership Diplomatic Conference', place: 'Addis Ababa, Ethiopia', image: 'exec-64-1', text: 'Ambassador Oumu Sall, Executive Committee Member for West Africa, contributed to discussions on regional economic integration, trade governance and inclusive growth.' },
  { date: '27 March', title: 'Teacher education and student union collaboration', place: 'Somanya, Ghana', image: 'exec-64-4', text: 'Secretary-General Divine Kwadzodeh delivered the keynote address at the 14th Unicom Quiz and Debate Competition, organised by TTAG–EGA for nine colleges of education.' },
  { date: '13 May', title: 'Model Africa Union Conference (MAUCON)', place: 'Accra, Ghana', image: 'exec-65-2', text: 'The Secretary-General addressed the opening of MAUCON 2026, highlighting youth participation in diplomacy, leadership and African unity.' },
  { date: 'May', title: 'Pan-African Youth Symposium', place: 'Kenyatta University, Kenya', image: 'exec-65-4', text: 'Valentine Mugun, Vice-President for East Africa, spoke on peacebuilding, governance and African-led solutions.' },
  { date: '4 June', title: 'Visit by the South African Qualifications Authority', place: 'Accra, Ghana', image: 'exec-65-6', text: 'The Secretary-General received SAQA Chief Executive Officer Nadia Starr to discuss education cooperation and student interests.' },
  { date: 'June', title: 'Maghreb Youth Summit', place: 'Tunisia', image: 'exec-66-1', text: 'Jaber Maataoui, Vice-President for North Africa, joined as a special guest in discussions on youth empowerment, innovation, leadership and regional cooperation.' },
  { date: '14–19 June', title: 'Presidential mission to China', place: 'Wuhan and Shiyan, China', image: 'exec-66-5', text: 'President Osisiogu Osikenyi participated in the World Youth Development Forum, addressed the China–Africa Youth Culture Forum and met African students at Hubei University of Medicine.' },
  { date: 'June', title: 'Reparatory justice conference', place: 'Accra, Ghana', image: 'exec-67-2', text: 'The Secretary-General advocated turning recognition into implementation, with youth participation, educational justice and equitable opportunities at the centre.' },
  { date: 'June', title: 'Day of the African Child', place: 'Liberia', image: 'exec-67-6', text: 'Ambassador Oumu Sall convened a strategic dialogue on child rights, educational equity, safe learning environments and access to water, sanitation and hygiene.' },
  { date: '3 July', title: 'Third African Union Reflection Forum', place: 'Accra, Ghana', image: 'exec-67-9', text: 'The Secretary-General attended the opening of the Forum on Unconstitutional Changes of Government, themed “Youth Inclusion for African Stability”.' },
  { date: '3 July', title: 'African Youth Charter evaluation appointment', place: 'Continental', image: 'exec-68-0', text: 'Rosália Djedjo, Vice-President for West Africa, was selected as an African Youth Technical Expert for the Charter’s twentieth anniversary evaluation.' },
  { date: '9–17 July', title: 'Girls’ Leadership and Communication Skills Initiative', place: 'Monrovia, Liberia', image: 'exec-68-2', text: 'Forty young female leaders received training and mentorship in communication, public speaking, civic engagement and advocacy.' },
  { date: '28–30 July', title: 'Seventh ACQF Continental Forum', place: 'Nairobi, Kenya', image: 'exec-69-1', text: 'Valentine Mugun and Samuel Sasu Adonteng represented AASU, sharing lessons from the green skills project and on student participation in qualifications reform.' },
  { date: '27 August', title: 'Engagement with the Zambian National Students’ Union', place: 'Accra, Ghana', image: 'exec-69-5', text: 'The Secretary-General hosted ZANASU President Dennis Chipili to discuss student welfare, academic freedom and constructive engagement with authorities.' },
  { date: '2026', title: 'Education Cannot Wait governance appointments', place: 'Global', image: 'exec-69-3', text: 'Divine Kwadzodeh was appointed to the ECW High-Level Steering Group and Valentine Mugun to its Executive Committee, representing the Youth and Student-Led Constituency.' },
  { date: 'October', title: 'Education Sub-Saharan Africa dialogue', place: 'Accra, Ghana', image: 'exec-70-1', text: 'The Secretary-General received ESSA Chief Executive Officer Dr Pauline Essah and Dr Rexford Akrong to explore research, future-ready skills and student participation.' },
  { date: 'October', title: 'African Students’ Leadership Summit', place: 'Cairo, Egypt', image: 'exec-70-3', text: 'With the Association of African Universities at Al-Azhar University, Habiba Mohamed delivered a lecture on volunteerism and sustainable social impact.' },
  { date: '21 October', title: '15th Groningen Declaration Network Annual Meeting', place: 'Cape Town, South Africa', image: 'exec-71-1', text: 'The Secretary-General presented outputs from the AASU–ACQF II User Engagement Project, alongside a student-led dialogue on recognising green skills.' },
  { date: '26 November', title: 'National Technical and Vocational Education Fair', place: 'Angola', image: 'exec-71-4', text: 'Deputy President Augusta Maravilha Kapaia showcased student projects and practical innovations and helped recognise outstanding educators.' },
]

export const REPORT_PARTNERSHIPS = [
  { name: 'Africa Coalition for Academic Freedom (ACAF)', status: 'Memorandum of Understanding signed', text: 'A framework for cooperation on academic freedom, institutional autonomy, democratic participation and the rights of students and academic communities, through joint research, monitoring, policy dialogue, advocacy and training.' },
  { name: 'Education Sub-Saharan Africa (ESSA)', status: 'Partnership dialogue', text: 'Discussions on education transformation, research and evidence generation, meaningful student participation, employability and the transition from education to work. The next step is to turn these into practical joint initiatives.' },
  { name: 'West Africa Green Economic Development Institute (WAGEDI)', status: 'Proposed cooperation framework', text: 'A proposed Continental Student Climate Literacy and Action Initiative, beginning with a pilot in three to five universities, subject to institutional readiness and resources.' },
]

export const REPORT_DOWNLOADS = [
  { title: 'Inauguration & Honours Ceremony Report', href: '/documents/aasu-inauguration-honours-report-2026.pdf' },
  { title: 'AASU Inspire Tour 2026 Report', href: '/documents/aasu-inspire-tour-2026-report.pdf' },
  { title: 'LeaderShift Summit 2026 Report', href: '/documents/aasu-leadershift-summit-2026-report.pdf' },
  { title: 'World Clean-up Day 2026 Report', href: '/documents/aasu-world-cleanup-day-2026-report.pdf' },
  { title: 'Adolescence 360 Report', href: '/documents/aasu-adolescent-360.pdf' },
  { title: 'Toolkit on Greening Skills and Qualifications', href: '/documents/acqf-toolkit-greening-skills.pdf' },
  { title: 'Book of Good Practices', href: '/documents/acqf-book-of-good-practices.pdf' },
  { title: 'AASU 2027 Annual Programme', href: '/documents/aasu-2027-annual-programme.pdf' },
  { title: 'Annual Report 2025 (interactive)', href: '/annual-report/2025' },
  { title: 'Annual Report 2024 (interactive)', href: '/annual-report/2024' },
]
