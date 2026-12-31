import report from './annualReport2024.json'
import type { AnnualReport, ReportEngagement, ReportStat, ReportUnit } from './annualReport'

// annualReport2024.json holds the text of the 2024 PDF with small typing errors corrected. Where the PDF is
// wrong: 5.6 leaves out the page that repeats 5.5's outcomes, 5.8 is titled after its text (the PDF's heading
// belongs to 5.7), and the unfinished sentences in 2.6 and 6.2 are left out or closed early.

export const {
  foreword: FOREWORD,
  executiveSummary: EXECUTIVE_SUMMARY,
  emergencies: EMERGENCIES,
  unesco: UNESCO,
} = report

// Chapter numbers follow the PDF, where chapter 1 is the executive summary.
const UNITS: ReportUnit[] = [
  {
    number: 2,
    slug: 'education-students-rights',
    title: 'Education & Students’ Rights',
    color: '#a5161c',
    image: 'group-education',
    headline: 'Education justice, from Addis Ababa to the classroom',
    intro: 'The working group carried student voices into the African Union, led the campaign against unequal education funding and studied how students take part in quality assurance.',
    stats: [
      { value: 60, prefix: 'About ', label: 'Organisations mobilised by the Justice for Africa Campaign' },
      { value: 100, prefix: 'Over ', label: 'Storybooks and essential items donated at Echoing Hills Village' },
      { value: 80, prefix: 'About ', label: 'Participants at the Job Shadow launch' },
    ],
  },
  {
    number: 3,
    slug: 'environment-climate-action',
    title: 'Environment & Climate Action',
    color: '#0f6b34',
    image: 'group-environment',
    headline: 'Cleaner beaches, new trees and climate education',
    intro: 'The working group planted trees with pupils, joined the World Clean-Up at Laboma Beach and built digital tools for climate education and justice.',
    stats: [
      { value: 1500, prefix: 'Over ', label: 'Participants in World Clean-Up Day at Laboma Beach' },
      { value: 3, prefix: 'About ', suffix: ' tons', label: 'Waste collected' },
      { value: 200, prefix: 'Over ', label: 'Pupils at the Green Ghana Day tree planting' },
    ],
  },
  {
    number: 4,
    slug: 'gender-advocacy',
    title: 'Gender Advocacy',
    color: '#a8480b',
    image: 'group-gender',
    headline: 'From affirmative action to women in STEM',
    intro: 'The working group advanced Ghana’s Affirmative Action Act, offered breast cancer screening and spoke up for girls and women in education, climate action and STEM.',
    stats: [
      { value: 500, prefix: 'Over ', label: 'Participants in the Affirmative Action Conference' },
      { value: 150, prefix: 'Over ', label: 'Pupils engaged on the Day of the African Child' },
      { value: 85, label: 'Attendees at the breast cancer screening and awareness talk' },
    ],
  },
  {
    number: 5,
    slug: 'capacity-building',
    title: 'Capacity Building',
    color: '#2b2a80',
    image: 'group-capacity',
    headline: 'Skills for green jobs, sound finances and leadership',
    intro: 'The working group helped young people define green skills, manage money, lead with purpose and gain access to digital tools.',
    stats: [
      { value: 750, prefix: 'Over ', label: 'Young people in the Green Skills Workshops' },
      { value: 750, prefix: 'Over ', label: 'Students at the Financial Literacy Conference' },
      { value: 200, prefix: 'Over ', label: 'Participants in the Emerge Africa Conference' },
    ],
  },
  {
    number: 6,
    slug: 'democracy-good-governance',
    title: 'Democracy & Good Governance',
    color: '#77561a',
    image: 'group-democracy',
    headline: 'Young people at the centre of peace and democracy',
    intro: 'The working group convened webinars on peace, security and disinformation, and brought young Ghanaians together to talk about their democracy.',
    stats: [
      { value: 500, prefix: 'Over ', label: 'Participants in the National Conversation on Youth Democracy' },
      { value: 200, prefix: 'About ', label: 'Youth leaders at the YouLead Summit in Arusha' },
      { value: 73, label: 'Participants in the disinformation webinar' },
    ],
  },
  {
    number: 7,
    slug: 'pan-africanism-african-culture',
    title: 'Pan-Africanism & African Culture',
    color: '#3f3a36',
    image: 'group-pan-africanism',
    headline: 'Celebrating culture, educating girls',
    intro: 'The working group joined the African Union’s first conference on girls’ and women’s education and celebrated cultural diversity with students in Accra.',
    stats: [
      { value: 500, prefix: 'Over ', label: 'Attendees at International Cultural Day' },
      { value: 50, prefix: 'About ', label: 'Representatives at the girls’ and women’s education conference' },
    ],
  },
  {
    number: 8,
    slug: 'migration-mobility',
    title: 'Migration & Mobility',
    color: '#7b2a7d',
    image: 'group-migration',
    headline: 'Opening the door to study abroad',
    intro: 'The working group connected students with universities, scholarships and people who have studied abroad, online and at fairs in Accra and Cape Coast.',
    stats: [
      { value: 3000, prefix: 'Over ', label: 'Students at the Study Abroad fair' },
      { value: 50, prefix: 'Over ', label: 'Attendees at the virtual info session' },
    ],
  },
]

const GLOBAL: ReportUnit = {
  number: 9,
  slug: 'influencing-policy',
  title: 'Influencing Policy on a Global Stage',
  color: '#6b0c13',
  image: 'group-global',
  headline: 'African students at the table',
  intro: 'AASU’s leaders and officers took student views to conferences, reviews and dialogues on education, skills, climate and youth leadership in Africa and Europe.',
  stats: [
    { value: 19, label: 'Conferences, reviews and dialogues' },
    { value: 2, label: 'National quality assurance reviews with AASU student experts, in Malawi and Mozambique' },
  ],
}

export const REPORT_2024: AnnualReport = {
  year: 2024,
  path: '/annual-report/2024',
  pdf: '/documents/aasu-annual-report-2024.pdf',
  unitNoun: 'chapter',
  units: [...UNITS, GLOBAL],
  engagements: report.engagements as unknown as ReportEngagement[],
  image: (name) => `/images/annual-report-2024/${name}.webp`,
}

export const WORKING_GROUPS = UNITS
export const GLOBAL_PATH = `${REPORT_2024.path}/${GLOBAL.slug}`
export const GLOBAL_ENGAGEMENTS = REPORT_2024.engagements.filter((e) => e.num.startsWith('9.'))

export const YEAR_IN_NUMBERS: ReportStat[] = [
  { value: REPORT_2024.engagements.length - GLOBAL_ENGAGEMENTS.length, label: 'Working group activities' },
  { value: UNITS.length, label: 'Working groups' },
  { value: GLOBAL_ENGAGEMENTS.length, label: 'Global policy engagements' },
  { value: 5000, prefix: 'Over ', label: 'Girls reached by the Keep A Girl in School Campaign' },
  { value: 3000, prefix: 'Over ', label: 'Students at the Study Abroad fair' },
  { value: 1500, prefix: 'Over ', label: 'World Clean-Up Day participants' },
  { value: 750, prefix: 'Over ', label: 'Students at the Financial Literacy Conference' },
  { value: 500, prefix: 'Over ', label: 'Affirmative Action Conference participants' },
]

export const LANDMARKS: { title: string; image: string; text: string; href?: string; more?: string[] }[] = [
  { title: 'The African Union’s Year of Education', image: 'a2-1-1', href: 'education-students-rights#activity-2-1', text: 'At the AU Heads of State Summit in Addis Ababa, AASU launched the Greater South Information System with the Organisation of Southern Cooperation and led a youth session on digital justice.' },
  { title: 'Unequal Education, Unequal Future', image: 'a2-8-1', href: 'education-students-rights#activity-2-8', text: 'With the 100 Million Campaign, AASU published a report showing that African education budgets per child have halved since 1976, and took its findings to the IMF and World Bank Annual Meetings.' },
  { title: 'Supporting students in emergencies', image: 'emergencies', more: report.emergencies, text: 'AASU mobilised learning materials, supplies and temporary arrangements for students in crisis, and spoke for African students in the Education Cannot Wait Youth Sub-Group.' },
  { title: 'Working with UNESCO', image: 'a4-6-1', more: report.unesco, text: 'Through the Global Education Coalition, AASU’s Keep A Girl in School Campaign has reached over 5,000 girls with mentorship, sanitary pads and medical check-ups.' },
  { title: 'Study Abroad fair', image: 'a8-2-1', href: 'migration-mobility#activity-8-2', text: 'Over 3,000 students in Accra and Cape Coast met universities from the UK and USA, with one-on-one counselling and guidance on scholarships.' },
  { title: 'Africa’s Campus Battle', image: 'a5-9-1', href: 'capacity-building#activity-5-9', text: 'AASU was a partner for Season 6, which drew over 200,000 students from 27 African countries and celebrated creative talent on campus.' },
]

export const STATEMENTS = [
  { date: '4 February', tag: 'PR.SG.24.002', title: 'AASU mourns with the government and people of Namibia following the passing of President Hage Geingob' },
  { date: '8 March', tag: 'PR.SG.24.003', title: 'Invest in young women, accelerate progress: AASU commemorates International Women’s Day 2024' },
  { date: '3 April', tag: 'PR.SG.24.004', title: 'AASU congratulates H.E. Bassirou Diomaye Faye, President of the Republic of Senegal' },
  { date: '8 April', tag: 'PR.SG.24.005', title: 'AASU welcomes release of University of Zimbabwe students arrested after peaceful protests' },
  { date: '2 May', tag: 'PR.SG.24.006', title: 'AASU stands in solidarity with students and communities affected by devastating floods in Kenya' },
  { date: '25 May', tag: 'PR.SG.24.007', title: 'AASU celebrates African Union Day 2024: call to action for education reforms across Africa' },
  { date: '24 June', tag: 'PR.SG.24.008', title: 'AASU urges immediate action on the humanitarian crisis in Sudan' },
  { date: '25 June', tag: 'PR.SG.24.009', title: 'AASU condemns the violence against protesting citizens in Kenya' },
  { date: '29 July', tag: 'PR.SG.24.010', title: 'AASU celebrates youth empowerment in UNESCO’s July newsletter: honouring World Youth Skills Day 2024' },
  { date: '12 August', tag: 'PR.SG.24.011', title: 'AASU celebrates International Youth Day, highlighting the crucial role of youth in digital pathways for sustainable development' },
  { date: '11 October', tag: 'PR.SG.24.012', title: 'AASU commemorates International Day of the Girl, championing “Girls’ Vision for the Future”' },
  { date: '16 October', tag: 'PR.SG.24.013', title: 'AASU congratulates Hayelom Siyoum Messele on his election as President of the Ethiopia Higher Education Institution Students’ Union (EHEISU)' },
  { date: '22 October', tag: 'PR.SG.24.014', title: 'Secretary-General of AASU advocates for equitable university rankings and empowerment of the Global South’s educational narrative' },
  { date: '26 October', tag: 'PR.SG.24.015', title: 'AASU congratulates Hon. Shirley Ayorkor Botchwey on her election as Secretary-General of the Commonwealth' },
  { date: '11 November', tag: 'PR.SG.24.016', title: 'AASU’s reflections on Africa Universities Day 2024' },
]

export const REPORT_DOWNLOADS = [
  { title: 'AASU Impact Report 2024', href: '/documents/aasu-impact-report-2024.pdf' },
  { title: 'Annual Report 2025 (interactive)', href: '/annual-report/2025' },
  { title: 'Annual Report 2026 (interactive)', href: '/annual-report/2026' },
]
