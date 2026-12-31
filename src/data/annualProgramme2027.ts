// The 35 activities of the AASU Annual Programme 2027 (PDF pages 4 to 15), with typing errors corrected.
// Steps sit in the quarter their month belongs to; the PDF puts a few in the wrong column.

export interface ProgrammeActivity {
  num: number
  title: string
  aim: string
  /** Planned steps for Q1 to Q4 */
  plan: [string[], string[], string[], string[]]
  /** Values of the "Where" filter */
  places: string[]
  host: string
  lead?: string
  format: string
  partners?: string
  needs?: string
  sdgs?: string
  agenda?: string
  page: number
}

export interface ProgrammeUnit {
  title: string
  slug: string
  color: string
  activities: ProgrammeActivity[]
}

export const PROGRAMME_PATH = '/annual-programme/2027'
export const PROGRAMME_PDF = '/documents/aasu-2027-annual-programme.pdf'
export const activityId = (num: number) => `activity-${num}`

export const PROGRAMME_THEME = 'Students Powering African Integration: Mobility, Innovation and Future-Ready Education for a Connected Africa in a Changing World'

export const THEME_TEXT = [
  { title: 'Overview', text: [
    'The year 2027 marks 55 years since the establishment of the All-Africa Students Union (AASU) in 1972. For more than five decades, the Union has advanced student leadership, educational equity, social justice, Pan-African solidarity and Africa’s development. AASU @ 55 is therefore both a celebration of this legacy and a moment to define the student movement’s contribution to Africa’s future.',
    'The theme responds to a continent increasingly shaped by regional integration, artificial intelligence, digital technologies and changing patterns of work and learning. Yet many African students still face barriers to quality education, cross-border mobility, employment, digital access and meaningful participation in decisions affecting them. The theme links AASU’s historic mission of solidarity to practical opportunities for the next generation.',
  ] },
  { title: 'From solidarity to integration', text: [
    'The theme builds on AASU’s 2026 focus, “Students Leading CESA 2026–2035: Sustainable, Resilient, and Innovative Education for Africa’s Future.” It moves from the principle of student leadership to the tangible results that leadership should deliver: recognised learning, accessible mobility, stronger skills, innovation and a more connected African education space. Pan-Africanism must increasingly be experienced through opportunity, knowledge exchange and collaboration, not only through political commitment.',
  ] },
  { title: 'Mobility and connectivity', text: [
    'Mobility is a central pillar of the agenda. It includes student exchanges, credit portability, recognition of qualifications, research collaboration, skills mobility and digital learning across borders. AASU will advocate for systems in which students can study, transfer credits, collaborate and pursue opportunities across Africa without unnecessary administrative or financial barriers. Attention must be paid to visa restrictions, high costs, linguistic challenges, weak information systems and unequal institutional capacities.',
    'A stronger African higher education space must also remain globally engaged. AASU will promote equitable exchanges and partnerships with other regions, positioning African students and institutions as co-creators of knowledge and innovation.',
  ] },
  { title: 'Innovation and future-ready education', text: [
    'Artificial intelligence, automation and technological change are reshaping education and labour markets. African education must therefore combine disciplinary knowledge with digital and AI literacy, critical thinking, creativity, research, entrepreneurship, green skills and lifelong learning. AASU will advocate for stronger links between educational institutions, industry and communities, while promoting responsible technology governance and ensuring that no student is excluded by income, disability, gender, geography or inadequate infrastructure.',
  ] },
  { title: 'Students as drivers of change', text: [
    'Students must be partners in designing, implementing and assessing policies on education, mobility, qualifications and technology. Student organisations should participate in setting priorities, generating evidence, monitoring results and evaluating whether integration initiatives improve learners’ lives. AASU @ 55 will also create opportunities for intergenerational reflection and for strengthening the Union’s institutional capacity.',
  ] },
]

export const PRIORITIES_2027 = [
  'Celebrate and document AASU’s 55-year legacy, alongside intergenerational dialogue on the future of Pan-African student leadership.',
  'Champion accessible student mobility, credit transfer, qualifications recognition and student participation in CESA 2026–2035 and related continental frameworks.',
  'Promote future-ready skills, responsible AI, student-led research, green entrepreneurship and innovation that responds to African communities.',
  'Build stronger connections among African students and institutions, and pursue balanced international education partnerships.',
  'Advance inclusive digital transformation while strengthening AASU’s institutional memory, partnerships, visibility and long-term capacity.',
]

export const CLOSING_MESSAGE = 'Africa’s students must not merely inherit the continent’s integration project; they must help power it.'

const FORUM_NEEDS = 'Summit venue, speakers, exhibition and media; innovation funding framework, sponsorship letters, entry portal, jury and due diligence'
const EUNICE = 'Eunice Kaanye, Special Education'
const MEMUNATU = 'Memunatu Abubakari'
const BELINDA = 'Belinda Mensah'
const BISMARK = 'Bismark A. Kudoafor'
const HILDA = 'Hilda Osei-Poku, MME'
const RAYMOND = 'Raymond Nkansah Frempong'
const SHAMSIA = 'Shamsia Sulemana Atawa'
const TBC = 'To be confirmed'

export const PROGRAMME_UNITS: ProgrammeUnit[] = [
  {
    title: 'Education & Students’ Rights',
    slug: 'education-and-students-rights',
    color: '#a5161c',
    activities: [
      {
        num: 1, title: 'Beyond Disability Summit', page: 4, sdgs: '4', agenda: 'Aspiration 4',
        aim: 'Promote equal access to quality education, skills development, social protection and opportunities for persons with disabilities.',
        plan: [['Jan: confirm speakers, venue and transport', 'Feb: report'], [], [], []],
        places: ['Ghana'], host: 'Ghana', lead: EUNICE, format: 'In person',
        partners: 'Ghana Federation of Disability Organisations (GFD); UNICEF Ghana',
        needs: '6 speakers; School for the Blind, Okuapeman',
      },
      {
        num: 2, title: 'National Pathway Education Fair 2027', page: 4, sdgs: '4', agenda: 'Aspiration 6',
        aim: 'Equip prospective tertiary students with relevant information and career guidance to make informed decisions about their educational pathways and future careers.',
        plan: [['Jan: secure venue, speakers, partners and sponsorships', 'Feb: prepare fair materials and logistics', 'Mar: speaker guides, exhibition guide and speaker presentations'], ['Apr: report'], [], []],
        places: ['Ghana'], host: 'Ghana', lead: EUNICE, format: 'In person',
        partners: 'Commission for Technical and Vocational Education and Training (CTVET); Ghana Scholarship Secretariat; UPSA; UNER; CESA; Mastercard; FAWE Ghana',
        needs: '10 speakers; Techiman Senior High, Techiman',
      },
      {
        num: 3, title: 'African Youth and Students Forum', page: 4, sdgs: '4', agenda: 'Aspiration 3',
        aim: 'Develop an African Student Charter setting out common principles on student rights, representation, academic freedom, welfare, inclusion and institutional participation.',
        plan: [[], [], ['Jul: confirm speakers, partners, venue and sponsors', 'Aug: develop templates for the declaration and implementation framework; prepare forum materials', 'Sep: forum and report'], []],
        places: ['Ghana'], host: 'Ghana', lead: EUNICE, format: 'In person',
        partners: 'Ghana Education Service (GES); Ghana Federation of Disability Organisations (GFD); National Youth Authority (NYA); universities and technical universities; Access Bank; Ecobank',
        needs: FORUM_NEEDS,
      },
      {
        num: 4, title: 'The State of African Students’ Rights', page: 5, sdgs: '4', agenda: 'Aspiration 3',
        aim: 'Produce an annual evidence-based flagship publication assessing the state of student rights, access, affordability, academic freedom, welfare and participation across African education systems, to inform policy advocacy and institutional reforms.',
        plan: [[], ['Apr: engagement strategy, survey and online session on AASU’s expectations', 'May: collect and analyse data', 'Jun: draft, review and publish the Annual African Student Report'], ['Jul: report'], []],
        places: ['Continental', 'Online'], host: 'Across Africa', format: 'Online', partners: 'AAU; ESSA',
      },
      {
        num: 5, title: 'Africa Education Monitoring and Accountability Programme', page: 5, sdgs: '4', agenda: 'Aspiration 3; CESA 2026–2035; AU Decade of Education and Skills Development (2025–2034)',
        aim: 'Strengthen student-led monitoring and accountability in African education systems by assessing progress on access, quality, education financing, inclusion, student welfare and learning outcomes, and generating evidence-based recommendations to inform education policy and reform.',
        plan: [[], ['May: concept note', 'Jun: call for grassroots reports with a policy recommendation'], ['Jul: review reports and recommendations; draft final policy recommendations', 'Aug: forum', 'Sep: report'], []],
        places: ['Ghana', 'Online'], host: 'Ghana, Foreign Affairs Institute', format: 'Online and in person', needs: FORUM_NEEDS,
      },
      {
        num: 6, title: 'The Annual Education Forum', page: 5, sdgs: '4', agenda: 'CESA 2026–2035: Youth Empowerment and Participation',
        aim: 'Facilitate collaboration among students, governments and educational institutions through policy labs that generate practical, evidence-based proposals for education reform and inform policy dialogue across Africa.',
        plan: [[], ['May: concept note', 'Jun: call for grassroots reports with a policy recommendation'], ['Jul: concept note', 'Aug: develop a policy critique framework', 'Sep: call for student critics'], ['Oct: plan the forum', 'Nov: forum and report']],
        places: ['Ghana'], host: 'Ghana, Foreign Affairs Institute', format: 'In person', needs: FORUM_NEEDS,
      },
      {
        num: 7, title: 'Quality Assurance: Students as Partners', page: 6, sdgs: '4', agenda: 'Education transformation, HAQAA3',
        aim: 'Strengthen student participation in higher education quality assurance, institutional review and policy development across Africa.',
        plan: [[], ['Jun: concept note'], ['Jul: develop questionnaires', 'Aug: interviews and data collection', 'Sep: plan the forum'], ['Oct: forum and report']],
        places: ['Ghana', 'Online'], host: 'Ghana, Ministry of Foreign Affairs', format: 'Online', partners: 'AAU', needs: FORUM_NEEDS,
      },
    ],
  },
  {
    title: 'Gender Equity & Social Inclusion',
    slug: 'gender-equity-and-social-inclusion',
    color: '#a8480b',
    activities: [
      {
        num: 8, title: 'Keep a Girl in School', page: 7, sdgs: '5', agenda: 'Aspiration 6',
        aim: 'Identify girls at risk of dropping out.',
        plan: [['Concept note'], ['Partner and sponsor letters', '28 May: Pad a Girl'], ['Hold event'], ['Report']],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'CAMFED; Girls Education Unit, GES; UNICEF Ghana; Power to Girls Foundation',
        needs: 'Implementation team; educational, menstrual health, mentorship and leadership resources',
      },
      {
        num: 9, title: 'Girls in STEM', page: 7, sdgs: '5', agenda: 'Aspirations 1 and 6',
        aim: 'Increase girls’ interest and participation in STEM fields.',
        plan: [['Concept note and sponsorship letters'], ['Hold STEM/AI camp'], ['Report'], []],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'Ghana Girls in ICT Trust; Academic City; UNDP Ghana; MTN Ghana Foundation',
        needs: 'Laptops; robotics kits; internet routers and data bundles; programme coordinators; digital learning material',
      },
      {
        num: 10, title: 'African Student Wellbeing & Gender Equity Initiative', page: 7, sdgs: '5', agenda: 'Aspirations 1 and 3',
        aim: 'Promote mental health awareness and literacy: increase students’ understanding of mental health conditions, stress, anxiety, depression, academic pressure and other psychological challenges, while reducing stigma and encouraging early help-seeking.',
        plan: [['Concept note'], ['Partner and sponsor letters', '28 May: Pad a Girl'], ['Series of events'], ['Report']],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'Mental Health Authority, Ghana; Ghana Psychological Authority; Ghana Health Service',
        needs: 'Programme coordinator; mental health professionals; psychologists and counsellors',
      },
      {
        num: 11, title: 'Young Women in Leadership Fellowship', page: 7, sdgs: '5', agenda: 'Aspiration 6',
        aim: 'Identify and equip emerging women leaders.',
        plan: [['Concept note, sponsors and fellowship'], ['Report'], [], []],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'UN Women Ghana; ActionAid Ghana; universities and student unions; Mastercard',
        needs: 'Fellowship coordinator; programme officer; leadership facilitators; mentors; career coaches; gender and policy experts',
      },
      {
        num: 12, title: 'Safe Campuses Initiative', page: 8, sdgs: '5', agenda: 'Aspirations 3 and 6',
        aim: 'Raise awareness of gender-based violence in educational institutions: educate students and educational stakeholders on the different forms of GBV, their consequences, prevention strategies and available support services.',
        plan: [['Concept note'], ['University outreach'], ['Social media campaign; dialogue or event'], ['16 Days of Activism; report']],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'UNFPA Ghana; DOVVSU, Ghana Police Service; Legal Aid Commission Ghana; universities',
        needs: 'Programme coordinator; AASU Safe Campus focal persons; Campus GBV Champions; gender and GBV specialists; psychologists and counsellors; DOVVSU officers',
      },
      {
        num: 13, title: 'Women in Climate Leadership & Green Enterprise Programme', page: 8, sdgs: '5, 13', agenda: 'Aspirations 1 and 6',
        aim: 'Develop women’s leadership in climate governance: equip young women with the knowledge and leadership competencies to participate in climate negotiations, environmental policymaking, climate governance and decision-making processes.',
        plan: [['Concept note'], ['Partner and sponsor letters'], ['Hold training'], ['Report']],
        places: ['Ghana'], host: 'Ghana', lead: MEMUNATU, format: 'In person',
        partners: 'Women Environmental Program Ghana; Green Africa Youth Organisation; Environmental Protection Agency',
        needs: 'Conference and training venues; internet and mobile data; publicity and media coverage; refreshments and meals',
      },
    ],
  },
  {
    title: 'Climate Action & Environmental Sustainability',
    slug: 'climate-action-and-environmental-sustainability',
    color: '#0f6b34',
    activities: [
      {
        num: 14, title: 'AASU Eco-Ambassadors Network', page: 9, sdgs: '13, 17', agenda: 'Aspirations 1 and 6',
        aim: 'Equip African students with knowledge, practical skills and networks to lead evidence-informed environmental action and promote sustainable practices in their institutions and communities.',
        plan: [['Feb: module, partners and recruitment'], ['Jun: 2-day training; assess learning'], ['Aug: review network; mentor'], ['Document 20 action plans; follow-up']],
        places: ['Burkina Faso', 'Burundi', 'Continental'], host: 'Continental; proposed country is Burkina Faso or Burundi', lead: BELINDA, format: 'Hybrid, or in-person training with online participation where feasible',
        partners: 'Universities and student unions; environmental NGOs; climate and waste-management experts; Oxfam in Africa and other partners (subject to agreement)',
        needs: 'Programme lead and facilitators; venue; training materials; interpretation and accessibility; travel support (Protocol Officer); internet and documentation',
      },
      {
        num: 15, title: 'Greenified', page: 9, sdgs: '11, 13', agenda: 'Aspirations 1 and 6',
        aim: 'Accelerate the integration of sustainability into university governance, infrastructure and daily operations, making campuses models of low-carbon, resource-efficient and environmentally responsible practice, while mobilising students to contribute to biodiversity conservation, ecosystem restoration and climate resilience through sustained tree-growing and environmental stewardship, rather than one-off planting events.',
        plan: [['Feb: sites, species, partners and monitoring', 'Mar: toolkit and awards criteria'], ['Apr: enrol universities', 'May: action plans'], ['Jul: monitor survival'], ['8 assessments; awards and report']],
        places: ['Continental'], host: 'Participating African countries; each university to nominate a campus focal person and restoration site', lead: BELINDA, format: 'Institutional self-assessment, campus visits where feasible, virtual technical support and annual awards. Community planting, supported by common continental guidance and monitoring',
        partners: 'Universities; student unions and green offices; AU and African higher education networks; environmental agencies; technical sustainability and energy or waste partners; national forestry services; local authorities; conservation organisations; nurseries and community groups (subject to agreement)',
        needs: 'Assessment framework; technical assessors; university focal persons; campus data; travel; communications; award materials and event logistics; indigenous seedlings; site assessments; technical guidance; tools; water and maintenance arrangements; student volunteers; monitoring materials',
      },
      {
        num: 16, title: 'Students Summit at COP32', page: 9, sdgs: '13, 17', agenda: 'Aspirations 1 and 6',
        aim: 'Amplify and communicate a coordinated African student voice in global climate governance and strengthen students’ meaningful participation in climate policy and decision-making.',
        plan: [['Jan: map access and partners; consult unions; priorities and concept'], ['May: delegation, logistics and policy inputs'], ['Jul: consultation framework; sub-regional and national consultations', 'Sep: Pre-COP Summit'], ['Nov: COP32 engagement; declaration and report']],
        places: ['Ethiopia', 'Continental'], host: 'COP32 host Ethiopia, venue to be confirmed against official arrangements. Pre-COP: continental, host country and venue to be confirmed', lead: BELINDA, format: 'In-person summit or side event, with hybrid or virtual student engagement where permitted. Pre-COP: in-person continental convening with sub-regional and hybrid consultations',
        partners: 'COP32 Presidency and organisers; African student unions; Global Student Forum; youth climate networks; AU and African Group of Negotiators stakeholders; universities and civil society (engagement subject to access and approval)',
        needs: 'Delegation coordination; travel and accommodation; accreditation and access; venue; interpretation; policy research; communications and documentation; convening team; consultation facilitators; digital consultation tools',
      },
      {
        num: 17, title: 'Climate Education in African Curricula Campaign', page: 10, sdgs: '13, 17', agenda: 'Aspirations 1 and 6',
        aim: 'Improve students’ and young people’s understanding of climate change and the carbon impacts of everyday and institutional activities, enabling them to make informed decisions and champion practical, measurable emissions-reduction actions in their institutions and communities.',
        plan: [['Jan: curriculum, toolkit, facilitators, pilots and baseline'], ['Apr: 3-day sessions; train facilitators'], ['Aug: action plans'], ['Final toolkit, plans, assessment and report']],
        places: ['Burkina Faso', 'Burundi', 'Continental'], host: 'Continental; proposed country is Burkina Faso or Burundi', lead: BELINDA, format: 'Hybrid learning sessions, institutional workshops and online learning resources; practical group exercises and student-led action planning',
        partners: 'Universities and student unions; climate education organisations; youth-led environmental organisations; carbon-accounting and sustainability practitioners; relevant public institutions',
        needs: 'Programme coordinator; carbon literacy facilitators; learning toolkit; venue or online platform; participant materials; baseline and post-training assessment tools; communications and monitoring support',
      },
      {
        num: 18, title: 'Cleaner Shore Africa Project', page: 10, sdgs: '6, 11, 13, 14, 17', agenda: 'Aspirations 1 and 6',
        aim: 'Mobilise students and young people to contribute to cleaner, healthier and more resilient coastal communities by preventing marine litter, promoting responsible waste practices and strengthening community participation in coastal and marine protection.',
        plan: [['Project guidance, sites, baseline and mobilisation'], ['May: concept and guidance'], ['20 Sep: initial clean-ups and awareness'], ['Oct: expand locations; reuse and recycling; consolidate and report']],
        places: ['Continental'], host: 'Continental initiative with pilot coastal locations and host institutions to be confirmed', lead: BELINDA, format: 'In-person community clean-ups and awareness activities, supported by student mobilisation, waste sorting and audits, and stakeholder engagement; hybrid coordination and reporting where useful',
        partners: 'Coastal community groups; student unions and campus environmental clubs; local authorities; environmental NGOs; waste collectors and recycling organisations; relevant marine and coastal protection institutions (subject to engagement and agreement)',
        needs: 'Project coordinator and local focal persons; volunteers; gloves, reusable collection sacks and safety supplies; weighing and sorting materials; transport and waste transfer; awareness materials; first-aid support; monitoring and documentation',
      },
      {
        num: 19, title: 'Guiding Green Growth Africa (G3) Summit', page: 10, sdgs: '13, 17', agenda: 'Aspirations 1 and 6',
        aim: 'Harness indigenous knowledge as a catalyst for a just transition by bringing students, young professionals, policymakers, industry and development partners together to examine pathways for inclusive, low-carbon economic growth. Generate practical, regionally grounded proposals and strengthen youth and student contributions to green growth policy and implementation.',
        plan: [['Jan: concept, framework, budget and partners', 'Mar: call for indigenous knowledge'], ['Apr: select indigenous knowledge; regional policy labs; logistics'], ['Jul: G3 Summit; showcase; recommendations and report'], []],
        places: [TBC, 'Continental'], host: 'Continental; regional policy lab locations and summit host country and venue to be confirmed', lead: BELINDA, format: 'A continental, in-person G3 Summit, with hybrid participation and dissemination where feasible',
        partners: 'Universities and student unions; indigenous knowledge holders and community leaders; regional economic communities; AU organs and relevant agencies; policymakers; industry associations; green businesses; research institutions; youth',
        needs: 'Summit coordination team; regional facilitators and rapporteurs; indigenous knowledge contributors; policy researchers; venue and event logistics; travel and accommodation support; interpretation; digital participation tools; communications, documentation and publication',
      },
    ],
  },
  {
    title: 'Capacity Building, Skills Development & Employability',
    slug: 'capacity-building-skills-development-and-employability',
    color: '#2b2a80',
    activities: [
      {
        num: 20, title: 'AASU Leadership & Governance Academy', page: 11, sdgs: '4, 16, 17', agenda: 'Aspiration 1',
        aim: 'Improve student leadership, governance, advocacy, financial management and institutional effectiveness.',
        plan: [['Jan: concept', 'Feb: budget', 'Mar: speakers'], ['Apr: partners', 'May: materials', 'Jun: approvals'], ['Jul: advertise', 'Aug: select participants', 'Sep: logistics'], ['Oct: academy', 'Nov: certificates and report', 'Dec: closeout']],
        places: [TBC, 'Continental'], host: 'Continental; host and venue to be confirmed', lead: BISMARK, format: 'In person or hybrid, October',
        partners: 'National student unions; governance experts', needs: 'Facilitators, curriculum, venue or online platform, logistics, certificates',
      },
      {
        num: 21, title: 'AASU Youth Leadership Cohort', page: 11, sdgs: '4, 8, 16, 17', agenda: 'Aspirations 6 and 7',
        aim: 'Develop youth leadership competences and practical civic and community engagement.',
        plan: [['Jan: concept and 7 topics', 'Feb: budget', 'Mar: venue and mentors'], ['Apr: trainers', 'May: applications', 'Jun: selection and calendar'], ['Jul–Sep: 7 Saturday sessions; mentoring'], ['Oct: graduation', 'Nov: assessment and report', 'Dec: closeout']],
        places: ['Ghana'], host: 'Ghana; venue and focal persons to be confirmed', lead: BISMARK, format: 'In person, over 7 Saturdays; October graduation',
        partners: 'Ghanaian universities, mentors, youth organisations', needs: 'Venue, seven themed facilitators, mentors, learning packs, graduation costs',
      },
      {
        num: 22, title: 'Member Union Institutional Strengthening Programme', page: 11, sdgs: '4, 16, 17', agenda: 'Aspiration 3',
        aim: 'Strengthen the governance, strategic planning, financial administration and operational capacity of 60–100 executives from at least 20 AASU member unions.',
        plan: [['Jan: needs', 'Feb: bilingual materials', 'Mar: nominate 3–5 executives per union'], ['Apr: online workshop', 'May: union plans', 'Jun: report'], ['Jul: delegates and venue', 'Aug: in-person workshop', 'Sep: coaching'], ['Oct: monitor plans', 'Nov: evaluate', 'Dec: final report']],
        places: ['Online', TBC, 'Continental'], host: 'Continental; April online; August host to be confirmed', lead: BISMARK, format: 'April bilingual online; August in person',
        partners: 'AASU member unions; bilingual governance advisers; national student leaders (prospective)', needs: 'Bilingual English and French trainers and interpretation; nomination lists for 3–5 executives per union',
      },
      {
        num: 23, title: 'African Student Entrepreneurs Summit', page: 11, sdgs: '4, 8, 9, 17', agenda: 'Aspiration 1',
        aim: 'Advance African student entrepreneurship, innovative solutions, fundraising partnerships, mentorship, commercial networks and access to investment and markets.',
        plan: [['Jan: theme and concept', 'Feb: budget and funding framework', 'Mar: Morocco and UEIC outreach'], ['Apr: host', 'May: sponsors', 'Jun: speakers and conditional competition launch'], ['Jul: call and registration', 'Aug: pitches', 'Sep: evaluation and logistics'], ['Oct: sponsors and conditional selection', '20 Nov: summit and showcase', 'Dec: report']],
        places: ['Morocco', 'Online'], host: 'Morocco (summit host); continental innovation competition and call', lead: BISMARK, format: 'Innovation fundraising competition, online call and pitches; physical summit in Morocco, 20 November',
        partners: 'Moroccan host institutions; UEIC; incubators; innovation jury; funders; corporate sponsors', needs: FORUM_NEEDS,
      },
      {
        num: 24, title: 'Future Skills and Decent Work Initiative', page: 11, sdgs: '4, 8, 9, 17', agenda: 'Aspiration 1',
        aim: 'Build digital and future-of-work competences and create safe pathways to practical workplace experience, decent work and green employment.',
        plan: [['Jan: modules, budget, trainers and employers', 'Feb: first hybrid edition', 'Mar: report and letters'], ['Apr: evaluate; partners', 'May: vacation places', 'Jun: shortlist and confirm second edition'], ['Jul–Sep: 2-day readiness training; deploy and monitor interns; plan second edition'], ['Oct: second hybrid edition', 'Nov: verify placements and outcomes', 'Dec: certificates and report']],
        places: [TBC, 'Online'], host: 'Hybrid training venues and employer placement sites to be confirmed', lead: BISMARK, format: 'Two 3-week hybrid skills editions (February and October); 2-day readiness training; vacation internships',
        partners: 'Digital-skills trainers, universities, technology firms, employers, green firms and HR partners', needs: 'Trainers, broadband, digital platform and learning resources; employer outreach, applicant screening, readiness training and placement tracking',
      },
    ],
  },
  {
    title: 'Migration, Mobility & Exchanges',
    slug: 'migration-mobility-and-exchanges',
    color: '#7b2a7d',
    activities: [
      {
        num: 25, title: 'Migrant Student Support Programme', page: 12, sdgs: '4, 11, 17', agenda: 'Aspiration 2',
        aim: 'Provide information, referral, advocacy and emergency-support mechanisms for migrant, refugee and international students facing discrimination, documentation difficulties, displacement or other vulnerabilities.',
        plan: [['Jan–Mar: concept note, speaker and partner engagement, budgeting'], ['Apr–May: registration, venue confirmation', '2 Jun: hybrid conference; report'], [], []],
        places: ['Ghana', 'Online'], host: 'Ghana', lead: HILDA, format: 'Hybrid',
        partners: 'Member unions; educational agencies such as DAAD and EducationUSA; universities', needs: 'Venue, logistics, online engagement tools, resource persons',
      },
      {
        num: 26, title: 'AASU Scholarships Hub', page: 12, sdgs: '4, 17', agenda: 'Aspiration 2',
        aim: 'Create a central continental platform to identify and disseminate scholarships, fellowships, exchanges, internships and other educational opportunities, while negotiating dedicated opportunities for students.',
        plan: [['Jan: train researchers; website outline and design', 'Feb: begin desktop research and compilation', 'Mar: upload approved links to website'], ['Apr–Jun: continue research and uploads; first half report'], ['Jul–Sep: continue research and uploads'], ['Oct–Dec: continue research and uploads']],
        places: ['Ghana', 'Online'], host: 'Ghana', lead: HILDA, format: 'Desktop research for scholarship opportunities, and compilation',
        partners: 'AASU Research and Creatives Units', needs: 'Internet data, database template, research assistants, website mapping and maintenance support',
      },
      {
        num: 27, title: 'African Diaspora Students & Youth Connect', page: 12, sdgs: '4, 17', agenda: 'Aspirations 2, 3 and 6',
        aim: 'Deepen engagement between students and young Africans on the continent and in the diaspora through mentoring, professional networks, skills transfer, research partnerships and return and engagement opportunities.',
        plan: [['Jan–Feb: concept note, speaker and partner engagement, budgeting', 'Mar: publicity and registration'], ['7 Apr: webinar; report'], [], []],
        places: ['Ghana', 'Online'], host: 'Ghana', lead: HILDA, format: 'Online pre-event webinar ahead of the AASU @ 55 Summit, featuring diaspora and youth speakers',
        partners: 'African diaspora student associations, university partners, professional networks', needs: 'Resource persons, communications and digital-content support, webinar platform, registration form, internet',
      },
      {
        num: 28, title: 'African Student Mobility Observatory', page: 12, sdgs: '4, 11',
        aim: 'Track student experiences on mobility barriers, including visas, qualifications recognition, cost, discrimination and portability of credits, and produce evidence for policy advocacy on a more integrated African education space.',
        plan: [['Jan–Mar: prepare concept note'], ['Apr–Jun: prepare interview guide and speaker invitations'], ['Jul–Aug: prepare interview sessions and set-ups', '14 Sep: interviews with 10 students; edit and publish approved videos'], ['Oct–Dec: track publication and report']],
        places: [TBC], host: 'AASU (country not specified)', lead: HILDA, format: 'Interviews and consultations, video editing and compilation of the Case Book',
        partners: 'Association of African Universities (AAU), member unions, regional universities, African diasporas', needs: 'Student contributors, interview guides, video editing tools, camera, internet data',
      },
    ],
  },
  {
    title: 'Democracy, Good Governance, Peace & Security',
    slug: 'democracy-good-governance-peace-and-security',
    color: '#77561a',
    activities: [
      {
        num: 29, title: 'Africa Students Governance Index', page: 13, sdgs: '16', agenda: 'Aspiration 3',
        aim: 'Assess transparency, accountability, participation, service delivery and leadership effectiveness. Use the findings to inform a governance toolkit.',
        plan: [['Review governance indicators'], ['Develop and test scoring and ranking; questionnaire; union evidence sets'], ['Collect and verify union evidence'], ['Oct: publish index, share diagnostics, recognise top performers']],
        places: ['Continental', 'Online'], host: 'Continental pilot; member union focal points to be confirmed', lead: RAYMOND, format: 'Online evidence collection and hybrid validation',
        partners: 'Member unions, tertiary institutions and governance researchers', needs: 'Working group, survey tools, research support and report production',
      },
      {
        num: 30, title: 'AASU Election Observer Missions', page: 13, sdgs: '16', agenda: 'Aspiration 3',
        aim: 'Strengthen impartial observation and youth participation in credible electoral processes.',
        plan: [['Agree on methods; check accreditation'], ['Train 15 observers; prepare applications'], ['Civic education', '10 Aug: proposed Kenya observation (conditional)'], ['Publish mission report if deployed']],
        places: ['Kenya'], host: 'Kenya; local liaison to be confirmed', lead: RAYMOND, format: 'Hybrid training and in-person field observation',
        partners: 'Kenyan student union liaison and observer organisations', needs: 'Trainers, observation tools, travel, lodging and field communications',
      },
      {
        num: 31, title: 'African Students Youth, Peace & Security Dialogue', page: 13, sdgs: '16', agenda: 'Aspirations 4 and 6',
        aim: 'Increase youth participation in conflict prevention and peacebuilding under the AU and UN Youth, Peace and Security frameworks.',
        plan: [['Define network; recruit focal points'], ['Orient 20 peace ambassadors'], ['Test early warning; hold 1 dialogue'], ['Hold dialogue; submit policy brief']],
        places: ['Continental', 'Online'], host: 'Continental network; country focal points to be confirmed', lead: RAYMOND, format: 'Online coordination and hybrid dialogues',
        partners: 'Member unions, youth councils and peace networks', needs: 'Coordinator, training, referral protocol and research support',
      },
    ],
  },
  {
    title: 'Pan-Africanism & African Culture',
    slug: 'pan-africanism-and-african-culture',
    color: '#3f3a36',
    activities: [
      {
        num: 32, title: 'Africa Heritage Festival', page: 14, agenda: 'Aspirations 2, 3 and 6',
        aim: 'Promote African identity, cultural appreciation and intercultural exchange among students and young people.',
        plan: [['Jan: festival concept, theme and budget', 'Feb: identify cultural groups and partners', 'Mar: draft programme and outreach letters'], ['Apr: confirm partners and participating institutions', 'May: invite countries, universities and performers', 'Jun: confirm venue, programme and logistics'], ['Jul: launch publicity and registration', 'Aug: confirm performers, exhibitors and cultural displays', 'Sep: finalise logistics and participant list'], ['Oct: final coordination and promotion', 'Nov: host Africa Heritage Festival', 'Dec: document outcomes and submit report']],
        places: ['Ghana'], host: 'Ghana', lead: SHAMSIA, format: 'Primarily in-person festival; online publicity and registration',
        partners: 'National Commission on Culture; Ghana Tourism Authority; cultural institutions; universities and student unions', needs: 'Programme coordinator; cultural performers and presenters; volunteers; venue',
      },
      {
        num: 33, title: 'African Languages and Indigenous Knowledge Forum', page: 14, agenda: 'Aspirations 2, 3 and 6',
        aim: 'Encourage the preservation, promotion and intergenerational transfer of African languages and knowledge.',
        plan: [['Jan: agree forum theme and concept; identify speakers', 'Feb: confirm linguists and language partners; prepare webinar materials', '21 Feb: host webinar around International Mother Language Day'], [], [], []],
        places: ['Online'], host: 'Online', lead: SHAMSIA, format: 'Webinar around International Mother Language Day',
        partners: 'African language departments; universities; linguists and cultural researchers; language and cultural organisations', needs: 'Webinar host or moderator; speakers; online meeting platform; internet data; publicity; registration form; technical support; recording and report',
      },
      {
        num: 34, title: 'The Student Heritage Caravan', page: 14, agenda: 'Aspirations 2, 3 and 6',
        aim: 'Use historical tourism and educational exchanges to strengthen continental solidarity and understanding of African history and Africa’s liberation journey and the contributions of different countries.',
        plan: [['Jan: develop caravan concept and learning objectives', 'Feb: initiate Angola, Namibia and South Africa partner outreach', 'Mar: identify heritage sites and country focal persons'], ['Apr: confirm institutional partners and proposed route', 'May: prepare participant criteria and learning materials', 'Jun: confirm itinerary, budget and travel requirements'], ['Jul: open nominations and select participants', 'Aug: conduct pre-departure orientation and safeguarding briefing', 'Sep: undertake heritage and educational exchange in Namibia and South Africa'], ['Oct: hold post-visit reflection and learning session', 'Nov: compile participant contributions and documentation', 'Dec: submit final report and closeout']],
        places: ['Namibia', 'South Africa'], host: 'Namibia and South Africa (proposed)', lead: SHAMSIA, format: 'In-person heritage and educational exchange with pre-departure and post-visit online sessions',
        partners: 'Heritage and liberation-history institutions; universities; national student unions; museums and historical-site authorities in Namibia and South Africa (partnerships to be confirmed)', needs: 'Trip coordinator; country focal persons; travel and accommodation; local transport; site access; insurance and safeguarding; learning materials; documentation',
      },
      {
        num: 35, title: 'African Music, Art and Cultural Exhibition', page: 15, agenda: 'Aspirations 2, 3 and 6',
        aim: 'Use culture to promote African identity, unity, cultural preservation and continental integration.',
        plan: [['Jan: define exhibition concept, theme and objectives', 'Feb: establish curatorial team and draft budget', 'Mar: map countries, artists and exhibitors'], ['Apr: engage cultural institutions and student unions', 'May: issue participation and invitation letters and sponsorship requests', 'Jun: open exhibitor registration and confirm country focal persons'], ['Jul: review submissions and select exhibitors', 'Aug: develop country and cultural booth plan and exhibition programme', 'Sep: confirm artists, performers, venue and technical requirements'], ['Oct: finalise booth layouts, exhibits and publicity', 'Nov: host African Music, Art and Cultural Exhibition', 'Dec: evaluate participation, document outcomes and submit report']],
        places: [TBC], host: 'Host country and venue to be confirmed', lead: SHAMSIA, format: 'Primarily in-person Pan-African cultural exhibition with country and cultural booths; online publicity and registration',
        partners: 'National cultural institutions; African artists and performers; visual artists and designers; universities and student unions; cultural centres; creative arts organisations; food and fashion exhibitors (roles to be agreed)', needs: 'Programme coordinator and curatorial team; artists, musicians, dancers and exhibitors; country and student focal persons; volunteers; venue and exhibition booths; stage and sound; display materials; audiovisual equipment; publicity',
      },
    ],
  },
]

export const KEY_DATES = [
  { date: '21 February', title: 'Webinar for International Mother Language Day', place: 'Online', num: 33 },
  { date: '7 April', title: 'African Diaspora Students & Youth Connect webinar', place: 'Online', num: 27 },
  { date: '28 May', title: 'Pad a Girl', place: 'Ghana', num: 8 },
  { date: '2 June', title: 'Migrant Student Support conference', place: 'Ghana and online', num: 25 },
  { date: 'July', title: 'Guiding Green Growth Africa (G3) Summit', place: 'Host to be confirmed', num: 19 },
  { date: '10 August', title: 'Proposed election observation', place: 'Kenya, conditional', num: 30 },
  { date: 'September', title: 'African Youth and Students Forum', place: 'Ghana', num: 3 },
  { date: 'September', title: 'Pre-COP Summit', place: 'Host to be confirmed', num: 16 },
  { date: '20 September', title: 'Cleaner Shore Africa clean-ups', place: 'Pilot coastal locations', num: 18 },
  { date: 'October', title: 'AASU Leadership & Governance Academy', place: 'Host to be confirmed', num: 20 },
  { date: 'November', title: 'Students Summit at COP32', place: 'Ethiopia', num: 16 },
  { date: 'November', title: 'Africa Heritage Festival', place: 'Ghana', num: 32 },
  { date: '20 November', title: 'African Student Entrepreneurs Summit', place: 'Morocco', num: 23 },
]
