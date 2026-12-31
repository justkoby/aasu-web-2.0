import report from './annualReport2025.json'
import type { AnnualReport, ReportEngagement, ReportStat, ReportUnit } from './annualReport'

// annualReport2025.json holds the text of the 2025 PDF with small typing errors corrected. Left out because the
// PDF is wrong or cut off: outcomes for 5.2 (it repeats 5.3's) and unfinished sentences in the foreword, 2.7 and 4.5.

export const { foreword: FOREWORD, tribute: TRIBUTE, executiveSummary: EXECUTIVE_SUMMARY, congress: CONGRESS } = report

// Unit numbers follow the PDF, where chapter 1 is the executive summary.
const UNITS: ReportUnit[] = [
  {
    number: 2,
    slug: 'education-students-rights',
    title: 'Education & Students’ Rights',
    color: '#a5161c',
    image: 'group-education',
    headline: 'Students as co-creators of education policy',
    intro: 'The working group took student perspectives into parliaments, African Union platforms and UNESCO, and led research on how students take part in quality assurance and mobility across Africa.',
    stats: [
      { value: 1000, prefix: 'Over ', label: 'Young people engaged by the Africa Digital Student and Youth Initiative' },
      { value: 847, label: 'Respondents to the global youth survey with UNESCO' },
      { value: 26, label: 'African countries in the HAQAA3 mapping study' },
    ],
  },
  {
    number: 3,
    slug: 'gender-advocacy',
    title: 'Gender Advocacy',
    color: '#a8480b',
    image: 'group-gender',
    headline: 'Dignity, health and leadership for women and girls',
    intro: 'The working group tackled period poverty, breast health, gender-based violence and barriers to girls’ education through school outreach, screening, conferences and digital campaigns.',
    stats: [
      { value: 200, prefix: 'Over ', label: 'Women screened for breast cancer in Madina' },
      { value: 150, label: 'Sanitary pads distributed by the Pad A Girl campaign' },
      { value: 100, prefix: 'Over ', label: 'Participants in the Affirmative Action Conference 2.0' },
    ],
  },
  {
    number: 4,
    slug: 'environment-climate-action',
    title: 'Environment & Climate Action',
    color: '#0f6b34',
    image: 'group-environment',
    headline: 'Climate learning that ends in action',
    intro: 'The working group trained Eco Ambassadors, cleaned beaches, planted trees and worked with the African Continental Qualifications Framework to build green skills into education.',
    stats: [
      { value: 300, prefix: 'Over ', label: 'Students in the climate session at Ghanata Senior High School' },
      { value: 100, prefix: 'Over ', label: 'Volunteers at the World Clean-up exercise' },
      { value: 72, label: 'Participants in the Eco Ambassadors Training Workshop' },
    ],
  },
  {
    number: 5,
    slug: 'capacity-building',
    title: 'Capacity Building',
    color: '#2b2a80',
    image: 'a5-3-2',
    headline: 'Skills and confidence for the next student leaders',
    intro: 'The working group equipped student leaders through online training, a Commonwealth summit, International Youth Day and values-based leadership workshops.',
    stats: [
      { value: 500, prefix: 'Over ', label: 'Students at International Youth Day in Accra' },
      { value: 300, prefix: 'Over ', label: 'Delegates at the Model Commonwealth Summit' },
      { value: 130, prefix: 'Over ', label: 'Student leaders in the NELS programme' },
    ],
  },
  {
    number: 6,
    slug: 'migration-mobility',
    title: 'Migration & Mobility',
    color: '#7b2a7d',
    image: 'group-migration',
    headline: 'Clearer routes to study, and solidarity across borders',
    intro: 'The working group helped students understand study and scholarship routes abroad and stood with refugees through a student-led video campaign.',
    stats: [
      { value: 1000, prefix: 'Over ', label: 'Views of the World Refugee Day video' },
      { value: 100, prefix: 'Over ', label: 'Participants in the AASU Youth Mobility Talk' },
      { value: 50, prefix: 'Over ', label: 'Participants in the University at Buffalo session' },
    ],
  },
  {
    number: 7,
    slug: 'democracy-good-governance',
    title: 'Democracy & Good Governance',
    color: '#77561a',
    image: 'group-democracy',
    headline: 'Closing the gap between young people and policy',
    intro: 'The working group brought students, youth leaders and policy advocates together to discuss leadership, governance and civic responsibility.',
    stats: [{ value: 250, prefix: 'Over ', label: 'Participants in the UNMUTED Leadership Seminar' }],
  },
]

export const REPORT_2025: AnnualReport = {
  year: 2025,
  path: '/annual-report/2025',
  pdf: '/documents/aasu-annual-report-2025.pdf',
  unitNoun: 'working group',
  units: UNITS,
  engagements: report.engagements as unknown as ReportEngagement[],
  image: (name) => `/images/annual-report-2025/${name}.webp`,
}

export const COMMITMENTS = [
  { lead: 'Raising', strong: 'student voice', image: 'a2-4-1', caption: 'Africa Youth Summit, Addis Ababa', unit: 'education-students-rights', text: 'We amplified student voices in education policy and reform. In Addis Ababa, 300 young people from across Africa took part in the Africa Youth Summit, which produced a Youth Declaration on Skills for Industrialisation.' },
  { lead: 'Widening', strong: 'equity and access', image: 'a3-1-1', caption: 'Pad A Girl campaign, Madina', unit: 'gender-advocacy', text: 'We advocated for equity, gender inclusion and access to quality education. The Pad A Girl campaign engaged 85 girls and 19 boys at Madina M/A Basic School and distributed 150 sanitary pads.' },
  { lead: 'Acting on', strong: 'new priorities', image: 'a4-1-1', caption: 'World Clean-up exercise, Laboma Beach', unit: 'environment-climate-action', text: 'We highlighted the student role in digitalisation, greening education and education in emergencies. At Laboma Beach in Accra, over 100 volunteers collected more than 35 bags of sorted waste.' },
]

export const AT_A_GLANCE: ReportStat[] = [
  { value: REPORT_2025.engagements.length, label: 'Programme activities documented' },
  { value: UNITS.length, label: 'Working groups' },
  { value: 1000, prefix: 'Over ', label: 'Young people engaged on digital skills and EdTech' },
  { value: 847, label: 'Young people surveyed on public service' },
  { value: 500, prefix: 'Over ', label: 'Students at International Youth Day' },
  { value: 300, prefix: 'Over ', label: 'Model Commonwealth Summit delegates' },
  { value: 200, prefix: 'Over ', label: 'Women screened for breast cancer' },
  { value: 26, label: 'African countries in the HAQAA3 study' },
]

export const CONGRESS_STEPS = [
  { date: '10 January', title: 'Call for bids', text: 'Member unions were invited to host. No submission met the minimum standard, so AASU adopted a virtual Congress.' },
  { date: '22 November', title: 'Phase I elections', text: 'Seven positions were contested by candidates whose unions were in good financial standing.' },
  { date: '15 December', title: 'Phase II elections', text: 'The remaining eleven positions were filled, completing the Executive Committee and Secretariat for 2026–2029.' },
]

export const STATEMENTS = [
  { date: '3 January', title: '2025 message from the AASU Secretary-General', tag: 'PR.SG.25.001' },
  { date: '21 January', title: 'AASU congratulates Hon. Samuel Okudzeto Ablakwa on his appointment as Minister for Foreign Affairs', tag: 'PR.SG.25.002' },
  { date: '1 March', title: 'AASU congratulates Comrade Oladoja Olushola on his election as President of the National Association of Nigerian Students (NANS)', tag: 'PR.SG.25.003' },
  { date: '16 March', title: 'Sustainability: new chances for students to advocate and act', tag: 'In the news' },
  { date: '8 May', title: 'AASU congratulates Mr. Julian Cobbinah on his appointment as Chairperson of the National Youth Authority (NYA) Governing Board', tag: 'PR.SG.25.004' },
  { date: '17 June', title: 'New initiative to attract more African students to Denmark and strengthen university collaboration', tag: 'PR.DFC.25.001' },
  { date: '12 August', title: 'AASU celebrates International Youth Day 2025, spotlighting local youth actions for the SDGs and beyond', tag: 'PR.SG.25.005' },
  { date: '19 September', title: 'Passive? No, students want to be co-creators of solutions', tag: 'In the news' },
  { date: '24 October', title: 'AASU regrets to announce the passing of its President', tag: 'PR.SG.25.006' },
  { date: '23 November', title: 'AASU announces results of the first phase of elections for the 14th Elective Congress', tag: 'PR.SG.25.007' },
]

export const EXTERNAL_PHOTOS = [
  { image: 'ext-winta', alt: 'Participants of WINTA Coaching 2025 in Baden, Switzerland' },
  { image: 'ext-russia-1', alt: 'AASU presentation at the Russia–Africa Raw Materials Dialogue in Saint Petersburg' },
  { image: 'ext-sos-1', alt: 'Students seated in a circle at the SOS-International Summit in Ghent' },
  { image: 'ext-aypf', alt: 'Delegates at the African Youth in Politics Forum in Accra' },
]

export const EXTERNAL_ENGAGEMENTS = [
  { title: 'Education Advocacy Training Workshop', where: 'Nairobi, Kenya', text: 'George Sampson-Graves presented AASU’s work on public education and student rights and set out how Oxfam should involve organised student groups in its advocacy.' },
  { title: 'WINTA Coaching Training', where: 'Baden, Switzerland, 24–30 August', text: 'Abigail Dziedzorm Felitse joined workshops on barriers to women’s inclusion and co-presented on data privacy for women and children.' },
  { title: 'Dialogue on Just Transition and Ghana’s NDC 3.0', where: 'Accra, Ghana', text: 'Belinda Mensah and Abigail Felitse gave input on just transition and the role of young people in Ghana’s climate commitments.' },
  { title: 'SOS International Summit 2025', where: 'Ghent, Belgium', text: 'Secretary General Peter Kwasi Kodjie gave a keynote at the opening. AASU convened seven student leaders from Ghana, Tanzania and Burundi.' },
  { title: 'Minamata Convention on Mercury (COP-6)', where: 'Geneva, Switzerland, November', text: 'Bismark Amefianu Kudoafor and Belinda Mensah represented AASU. Belinda spoke in the Global Youth Dialogue on Mercury.' },
  { title: 'African Youth in Politics Forum', where: 'Accra, Ghana', text: 'AASU took part in the inaugural forum, which launched a five-year plan to build youth leadership pipelines.' },
  { title: '13th High-Level Dialogue: youth consultations', where: 'African Union, 26 July', text: 'Divine Edem Kwadzodeh spoke on reparative justice, extractive trade and discriminatory visa regimes.' },
  { title: 'Russia–Africa Raw Materials Dialogue', where: 'Saint Petersburg, Russia, 30–31 October', text: 'AASU signed an MoU with the Consortium of Russian Universities “NEDRA” on student mobility, joint research and academic partnerships.' },
  { title: 'Africa Universities’ Day', where: 'Accra, Ghana, 12 November', text: 'Divine Edem Kwadzodeh called for inclusive, technology-driven education that empowers students to create, innovate and lead.' },
  { title: 'Workshop on Gender-Transformative Education', where: 'Nairobi, Kenya, 26–27 August', text: 'Eunice Kaanye contributed to discussions on inclusive education, disability inclusion, data gaps and youth-led advocacy.' },
  { title: '5th ACQF Continental Forum', where: 'Johannesburg, South Africa, 31 July – 1 August', text: 'James Kodjie secured AASU’s inclusion in the Cluster 3 working group and expanded partnerships across eight institutions.' },
  { title: 'SAQA 30th Anniversary Conference', where: 'Pretoria, South Africa, October', text: 'William Christodea Afrifa-Konadu advocated for harmonised African qualifications: “An African degree should be valid anywhere in Africa.”' },
]

export const REPORT_DOWNLOADS = [
  { title: 'AASU Impact Report 2025', href: '/documents/aasu-impact-report-2025.pdf' },
  { title: 'HAQAA3 Pre-dissemination 2025', href: '/documents/aasu-haqaa3-pre-dissemination-2025.pdf' },
  { title: 'NELS One Sheet 2025', href: '/documents/aasu-nels-one-sheet-2025.pdf' },
  { title: 'NELS Syllabus 2025', href: '/documents/aasu-nels-syllabus-2025.pdf' },
  { title: 'Toolkit on Greening Skills and Qualifications', href: '/documents/acqf-toolkit-greening-skills.pdf' },
  { title: 'Book of Good Practices', href: '/documents/acqf-book-of-good-practices.pdf' },
  { title: 'Annual Report 2026 (interactive)', href: '/annual-report/2026' },
  { title: 'Annual Report 2024 (interactive)', href: '/annual-report/2024' },
]
