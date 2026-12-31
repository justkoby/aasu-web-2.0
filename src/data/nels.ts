// Next Level Skills for Student Leaders (NELS). Sources: the NELS syllabus and one-sheet (2025), fh-ooe.at/en/nels,
// AASU's earlier NELS page and the Annual Report 2026 (activity 4.2, page 44).

export const NELS_PATH = '/what-we-do/programmes/nels'
export const NELS_SITE = 'https://fh-ooe.at/en/nels'
export const NELS_EMAIL = 'skills4studentleaders@gmail.com'
export const NELS_SUMMARY =
  'Free live online training that brings student leaders in Africa and Europe together to learn, organise and lead.'

export const NELS_PHOTOS = [
  { src: '/images/nels/photo-13.webp', alt: 'NELS partners wearing Ghanaian smocks at an evening gathering in Accra' },
  { src: '/images/nels/photo-01.webp', alt: 'Partners working around a table at the NELS meeting in Accra' },
  { src: '/images/nels/photo-07.webp', alt: 'Four people planning together over a large sheet of paper' },
  { src: '/images/nels/photo-08.webp', alt: 'Two partners shaking hands as colleagues look on' },
  { src: '/images/nels/photo-14.webp', alt: 'Group photo of NELS partners in front of the AASU banner' },
  { src: '/images/nels/photo-03.webp', alt: 'Three women discussing work around a laptop' },
  { src: '/images/nels/photo-02.webp', alt: 'A partner speaking to her table during a working session' },
  { src: '/images/nels/photo-11.webp', alt: 'A gift being presented at the NELS evening in Accra' },
  { src: '/images/nels/photo-04.webp', alt: 'Partners with laptops during a group session' },
  { src: '/images/nels/photo-09.webp', alt: 'Two partners talking between sessions' },
]

export const NELS_VOICES = [
  { title: 'Why showing up matters', who: 'Valentine Chepkoech Mugun and Manja Klemenčič', role: 'AASU and University of Ljubljana', length: '1:28' },
  { title: 'How feedback shapes NELS', who: 'Dr. Manja Klemenčič', role: 'University of Ljubljana', length: '1:15' },
  { title: 'New ways of student organising', who: 'Laura Reppmann', role: 'Austrian National Union of Students', length: '0:24' },
  { title: 'A space for growth', who: 'James Kodjie', role: 'All-Africa Students Union', length: '0:39' },
  { title: 'Communicating across cultures', who: 'Mbakeh Camara and Louis Brau', role: 'The Gambia National Assembly and European Students’ Union', length: '0:41' },
].map((v, i) => ({ ...v, src: `/videos/nels/voice-${i + 1}.mp4`, poster: `/videos/nels/voice-${i + 1}.webp` }))

export const NELS_TERMS = [
  {
    slug: 'autumn',
    label: 'Autumn: future challenges',
    topics: [
      { title: 'Future skills and megatrends', text: 'Digitalisation, climate and demographic change, and what they mean for universities.' },
      { title: 'Digital transformation', text: 'Tools for digital leadership in education, activism and governance.' },
      { title: 'Leadership for student leaders', text: 'Ethical decisions, time management and setting goals.' },
      { title: 'Communication in the virtual space', text: 'Clear, inclusive communication online.' },
      { title: 'New ways of organising I', text: 'Digital activism, decentralised leadership and participation.' },
    ],
  },
  {
    slug: 'spring',
    label: 'Spring: next-level skills',
    topics: [
      { title: 'Sustainability and the SDGs', text: 'Where student leadership meets the global goals.' },
      { title: 'Resistance and conflict', text: 'Handling disagreement inside the student movement.' },
      { title: 'Talking to decision makers', text: 'Getting student demands heard.' },
      { title: 'Cross-cultural communication', text: 'Working with stakeholders from a student perspective.' },
      { title: 'New ways of organising II', text: 'The tools behind effective student movements.' },
    ],
  },
]

export const NELS_RECOGNITION = [
  { title: 'A digital badge', text: 'for each single session you join.' },
  { title: 'A 3 ECTS micro-credential', text: 'for the full course: the welcome session, all five training sessions and the required work. Issued by the University of Applied Sciences Upper Austria.' },
]

export const NELS_JOURNEY = [
  { when: 'Autumn 2025', title: 'First cycle', text: 'Over 130 student leaders join from Africa and Europe.' },
  { when: 'February 2026', title: 'Partners meet in Accra', text: 'About 50 representatives plan the next cycles at UPSA.' },
  { when: 'March to April 2026', title: 'Second cycle', text: 'The SDGs, conflict, advocacy and partnerships.' },
  { when: 'October to November 2026', title: 'Third cycle', text: 'Megatrends, digital change and purpose-driven leadership.' },
  { when: 'Until January 2028', title: 'More to come', text: 'The project runs until 31 January 2028.' },
]

export const NELS_PARTNERS = [
  { name: 'University of Applied Sciences Upper Austria', logo: 'fhooe' },
  { name: 'European Students’ Union', logo: 'esu' },
  { name: 'Global Student Forum', logo: 'gsf' },
  { name: 'Austrian National Union of Students', logo: 'oeh' },
  { name: 'University of Cape Coast', logo: 'ucc' },
  { name: 'KCA University', logo: 'kca' },
  { name: 'University of The Gambia', logo: 'utg' },
  { name: 'African Council for Distance Education', logo: 'acde' },
  { name: 'Accra Metropolitan University' },
  { name: 'University of Duisburg-Essen' },
  { name: 'University of Ljubljana' },
]

export const NELS_FAQ = [
  { q: 'Who can join?', a: 'Any student in Europe or Sub-Saharan Africa, at any level of study. You don’t need leadership experience.' },
  { q: 'Is it free?', a: 'Yes. The online sessions are free for registered participants.' },
  { q: 'Do I have to attend every session?', a: 'No. Join single sessions and earn a digital badge for each, or complete the welcome session and all five training sessions for the micro-credential.' },
  { q: 'What if a session clashes with my timetable?', a: 'Every session runs twice in each cycle, on different dates.' },
  { q: 'Which platforms do you use?', a: 'Moodle and Microsoft Teams, with tools such as Miro and Padlet for group work.' },
  { q: 'What happens after I register?', a: 'You get a confirmation email, the session schedule, and access details for Moodle and the online sessions.' },
]

export const NELS_DISCLAIMER =
  'Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or EACEA. Neither the European Union nor the granting authority can be held responsible for them.'
