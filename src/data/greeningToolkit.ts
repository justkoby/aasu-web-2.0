// Text of the Toolkit on Greening Skills and Qualifications in Africa (AASU and ACQF-II, 2026), with typing errors corrected.
// The PDF repeats the heading of policymaker guideline 3 over its fourth guideline (page 19), so that title is ours.
// Page numbers are those of the PDF viewer: the printed number plus 3.

export interface Guideline {
  title: string
  page: number
  what?: string
  why: string
  actions: string[]
  challenges?: string[]
  solutions?: string[]
}

export interface ToolkitRole {
  slug: string
  label: string
  title: string
  intro: string
  guidelines: Guideline[]
}

/** A heading, an optional sentence before and after, and a list. */
export interface ToolkitBlock {
  title: string
  intro?: string
  items: string[]
  outro?: string
}

export const TOOLKIT_PATH = '/knowledge-hub/greening-skills-toolkit'
export const TOOLKIT_PDF = '/documents/acqf-toolkit-greening-skills.pdf'
export const CASE_BOOK_PDF = '/documents/acqf-book-of-good-practices.pdf'
export const TOOLKIT_TITLE = 'Toolkit on Greening Skills and Qualifications in Africa'

export const TOOLKIT_INTRO = [
  'Africa’s green transition is gaining momentum as the continent faces intensifying climate risks, economic vulnerabilities, and the urgent need to prepare its youthful population for emerging labour market opportunities. While climate impacts continue to threaten livelihoods and deepen inequalities, the global shift toward low-carbon and resource-efficient economies is creating new employment possibilities that require updated skills and qualifications.',
  'The African Union, through ACQF II, has prioritised greening qualifications to respond to these demands. Evidence shows that green skills now span multiple sectors, including energy, agriculture, construction, transportation, waste management, the blue economy, and digitally enabled green services. However, skills mismatches, weak policy alignment, and limited inclusion of youth and informal workers remain significant challenges.',
]

export const GREEN_SKILLS = {
  definition: 'Green skills are the knowledge, skills, values and attitudes that individuals need to live, work and act in ways that reduce environmental harm, support climate resilience, and enable the sustainable use of natural resources.',
  types: [
    { title: 'For everyone', text: 'Transversal competences such as systems thinking, responsible citizenship, problem solving, collaboration, respect for biodiversity and resource efficiency.' },
    { title: 'For existing jobs', text: 'Skills for greening existing occupations, such as eco-efficient construction, cleaner production, sustainable tourism, climate-smart agriculture and improved waste management.' },
    { title: 'For specialists', text: 'Highly specialised skills that support the development and deployment of green technologies, such as solar and wind engineering, environmental auditing or climate data analysis.' },
  ],
  qualifications: 'Green qualifications are formal, non-formal or hybrid credentials that validate sustainability-related learning outcomes. They recognise competences acquired through structured training, work experience, informal practices and indigenous knowledge. They may be full qualifications at any level of a national qualifications framework (NQF), or shorter micro-credentials that certify specific green competences.',
}

export const TOOLKIT_FOREWORDS = [
  {
    label: 'Foreword from the ACQF-II project',
    paragraphs: [
      'Africa’s transition towards greener and more sustainable economies is reshaping the nature of work, skills demand and qualifications across the continent.',
      'The African Continental Qualifications Framework (ACQF) provides a common reference point to support this transformation. By promoting learning outcomes–based qualifications, transparency and comparability, the ACQF offers a powerful mechanism for embedding green skills into national qualifications frameworks, curricula and training pathways. Integrating sustainability competences into qualifications systems is essential to ensure that green transitions translate into recognised skills and employability opportunities.',
      'The “Toolkit on Greening Skills and Qualifications in Africa” is the result of a collaborative effort, drawing on the insights and experiences of stakeholders from across the continent as part of the AASU-ACQF Pilot Project on “Greening Skills and Qualifications in Africa – Users’ Engagement”. The collaboration reflects a shared commitment to place learners and youth at the centre of the green transition. As a pan-African student organisation with strong networks across higher education and TVET institutions, AASU brings a unique perspective, connecting policy discussions with the realities, aspirations and innovations of young people across the continent.',
      'This toolkit is designed as a practical resource for educators, students, policymakers, qualification authorities, and community leaders. It offers actionable strategies, tools, and frameworks to help integrate green skills into education, policy, and community initiatives.',
      'We invite you to use this toolkit as a guide and inspiration, adapting its approaches to your context, and joining forces in building a future-ready skills ecosystem that supports Africa’s sustainable development.',
      'ACQF-II Project Team, European Training Foundation (ETF)',
    ],
  },
  {
    label: 'Foreword from the All-Africa Students Union',
    paragraphs: [
      'Africa’s transition to sustainable and low-carbon development pathways is both an environmental necessity and a strategic opportunity. With a rapidly growing youth population, the continent holds significant potential to drive innovation, strengthen resilience, and expand inclusive green employment. Realising this potential, however, requires skills systems and qualifications frameworks that are responsive, inclusive, and aligned with emerging labour market needs.',
      'It is my privilege to present the Toolkit on Greening Skills and Qualifications in Africa, developed under the ACQF II Pilot Project on “Greening Skills and Qualifications in Africa – Users’ Engagement.” This toolkit comes at a critical moment for the African continent, as it confronts the intersecting challenges of climate change, economic vulnerability, and the urgent need to align education and training systems with the demands of a rapidly evolving green economy.',
      'This toolkit responds directly to that need. Drawing on multi-country data, continental research, and practical case studies, it translates evidence into actionable guidance for stakeholders across education, policy, and community systems. It provides structured approaches to integrating green skills into curricula, strengthening policy coherence, and fostering collaboration between institutions, industry, and communities. It also highlights the importance of engaging youth, informal sector actors, and local knowledge systems in shaping Africa’s green transition.',
      'The All-Africa Students Union (AASU), through its partnership with ACQF II, remains committed to advancing transformative education and amplifying student voices in continental and global processes. This toolkit reflects a shared vision of an Africa where skills development contributes to climate action, social equity, and sustainable livelihoods.',
      'Policymakers, educators, qualification authorities, private sector actors, and community leaders are encouraged to actively utilise this toolkit and adapt it to their contexts. Its effectiveness will depend on collective action, sustained collaboration, and a commitment to building a future-ready workforce that supports Africa’s sustainable and just transition.',
      'Peter Kwasi Kodjie, Secretary General, All-Africa Students Union',
    ],
  },
]

export const TOOLKIT_ROLES: ToolkitRole[] = [
  {
    slug: 'students',
    label: 'Students',
    title: 'Empowering youth for climate action',
    intro: 'Tools and motivation for students to become climate leaders and active contributors to Africa’s green transition.',
    guidelines: [
      {
        title: 'Strengthen youth engagement in climate action', page: 13,
        what: 'Build student-led initiatives that promote sustainability and mobilise peers and communities.',
        why: 'Youth-led activities foster environmental responsibility, leadership and collaboration. They provide real-life exposure to climate challenges, build confidence and strengthen student ownership of sustainability initiatives, especially important in contexts where formal climate education is limited.',
        actions: ['Form or join a climate club, environmental brigade, or sustainability society.', 'Organise climate awareness campaigns, clean-up activities, exhibitions and community outreach projects.', 'Participate in youth climate networks at the school, community, national or regional levels.', 'Collaborate with peers to develop practical solutions, such as recycling initiatives, tree-planting projects, water conservation initiatives, or green innovations.'],
        challenges: ['Limited adult mentorship and insufficient school structures to support youth-led initiatives.', 'Few platforms for young people to engage in climate decision-making.'],
        solutions: ['Seek mentorship from teachers, NGOs, youth groups and community leaders.', 'Establish student committees to coordinate climate activities.', 'Use free digital platforms to organise, document and share initiatives.'],
      },
      {
        title: 'Build green skills for the future workforce', page: 14,
        why: 'Africa’s labour market is shifting toward green and climate-resilient sectors. Students who develop early green skills gain a competitive advantage, improve employability and contribute to solving community environmental challenges. These skills also support lifelong learning and innovation.',
        actions: ['Enrol in short courses or online modules on renewable energy, waste management, sustainable agriculture, water conservation and green entrepreneurship.', 'Join hands-on school or community projects to gain practical experience.', 'Participate in green innovation contests, hackathons or environmental competitions.', 'Form peer-learning groups to explore climate-related topics and emerging green careers.'],
        challenges: ['Limited access to training equipment, digital tools and specialised educators.', 'Unequal access to digital learning resources.'],
        solutions: ['Use free or low-cost online learning platforms and downloadable content.', 'Share devices and materials through peer groups or school ICT centres.', 'Seek mentorship from local technicians, artisans and environmental practitioners.'],
      },
      {
        title: 'Strengthen youth advocacy and policy engagement', page: 15,
        why: 'Youth perspectives are essential for designing effective, community-responsive climate policies. Advocacy builds confidence, fosters civic responsibility, and cultivates leadership. When young people are involved in decision-making, local climate solutions become more inclusive and sustainable.',
        actions: ['Learn basic advocacy skills, including writing, public speaking and negotiation.', 'Engage school boards, local assemblies, traditional leaders or district authorities on climate issues.', 'Participate in community consultations, youth forums and environmental dialogues.', 'Prepare policy briefs, petitions or position papers to express youth concerns and recommendations.'],
        challenges: ['Youth voices are often overlooked in decision-making spaces.', 'Limited experience with advocacy tools and policy processes.'],
        solutions: ['Partner with youth-led organisations to access advocacy training.', 'Utilise school clubs as opportunities to develop communication and leadership skills.', 'Work with mentors who can support youth participation in local dialogues.'],
      },
      {
        title: 'Use digital platforms to learn, educate and mobilise', page: 16,
        why: 'Digital tools expand access to climate knowledge, connect students to global networks and enhance visibility for youth-led action. They also help students monitor progress and demonstrate impact, which strengthens advocacy and accountability.',
        actions: ['Utilise educational apps, climate trackers, digital libraries, and virtual learning platforms to expand your knowledge.', 'Document and share climate projects on social media to inspire peers.', 'Join online events, webinars and virtual youth conferences on sustainability.', 'Track personal or school environmental footprints using digital tools.'],
        challenges: ['Limited devices, high data costs and digital inequality.', 'Misinformation circulating online.'],
        solutions: ['Use low-data applications and offline learning options.', 'Verify information using credible scientific sources.', 'Share devices through peer groups or community ICT centres.'],
      },
    ],
  },
  {
    slug: 'schools',
    label: 'Schools',
    title: 'Integrating green skills into curricula',
    intro: 'Support for schools in embedding green competences and climate education within teaching and learning systems.',
    guidelines: [
      {
        title: 'Align curriculum with emerging green skills needs', page: 10,
        what: 'Integrate green competences across relevant subjects, including science, geography, technology and vocational subjects.',
        why: 'Africa’s labour market demands are shifting toward renewable energy, waste management, sustainable agriculture, green mobility, and nature-based solutions. Early curriculum alignment prepares learners for future qualifications and green-sector opportunities.',
        actions: ['Map existing subjects against priority green sectors, as well as other general sectors.', 'Introduce green modules, topics or practical lessons linked to real-world applications into the existing curriculum.', 'Utilise findings from continental and national green skills studies to inform content, such as the Book of Good Practices and the ACQF study Greening Skills and Qualifications in Africa – Users’ Engagement.', 'Begin the integration process now at the school level and proceed to the national qualification authority for accreditation and subsequent implementation.'],
        challenges: ['Low readiness of national qualification systems.', 'Limited curriculum guidance and slow national reforms.'],
        solutions: ['Apply incremental curriculum updates at the school level.', 'Utilise open-source green education resources to supplement knowledge gaps.', 'Consult local experts, NGOs and environmental agencies for technical input.'],
      },
      {
        title: 'Strengthen teacher capacity in green competences', page: 11,
        what: 'Build teacher skills in sustainability, green technologies and systems thinking.',
        why: 'Surveys reveal major capacity gaps among teachers, especially in TVET and science subjects, due to limited training and infrastructure.',
        actions: ['Establish continuous professional development (CPD) on green skills.', 'Leverage partnerships with universities, TVET institutions and environmental bodies to build the capacity of teachers.', 'Utilise online, modular, or blended training when trainers are scarce.', 'Encourage teachers to incorporate simple, real-world, and practical demonstrations into lessons.'],
        challenges: ['Shortage of qualified trainers.', 'Insufficient practical infrastructure (labs, equipment, tools).'],
        solutions: ['Create teacher-learning circles for peer training.', 'Invite mobile trainers or regional experts on a rotational basis to provide expertise and support.', 'Use low-cost, improvised teaching materials.'],
      },
      {
        title: 'Use best practices from Africa to encourage application', page: 12,
        what: 'Incorporate practical examples from successful African school initiatives.',
        why: 'Case studies demonstrate feasibility, motivate adoption and provide step-by-step models for replication, especially in low-resource contexts.',
        actions: ['Compile case stories from local and regional schools using cost-effective innovations.', 'Integrate case studies into teacher training and school improvement planning.', 'Prioritise examples that address resource constraints and community engagement.'],
        challenges: ['Limited documentation of effective school-based green initiatives.'],
        solutions: ['Encourage schools to document and share their own innovations.', 'Collaborate with NGOs and youth climate groups to collect and publish case studies.'],
      },
      {
        title: 'Promote practical, hands-on environmental learning', page: 12,
        what: 'Utilise project-based learning, student clubs, and community projects to develop practical competencies.',
        why: 'Hands-on activities connect classroom learning to real-life environmental challenges and industry expectations, even where technical infrastructure is limited.',
        actions: ['Establish or strengthen environmental clubs.', 'Introduce simple, practical projects, such as school gardens, tree planting, reuse/recycling initiatives, water audits, and climate awareness campaigns.', 'Link students with community practitioners in agriculture, waste management and energy.', 'Use local environments as open laboratories when indoor labs are inadequate.'],
        challenges: ['Limited equipment, budgets and technical facilities.'],
        solutions: ['Adopt low-tech, low-cost project models.', 'Mobilise parents, local businesses and community groups as resource partners.', 'Seek micro-grants from environmental institutions and local authorities.'],
      },
    ],
  },
  {
    slug: 'policymakers',
    label: 'Policymakers',
    title: 'Supporting green skills frameworks',
    intro: 'Clear, evidence-based actions for developing and implementing coherent green skills and qualifications policies that respond to Africa’s climate and labour-market realities.',
    guidelines: [
      {
        title: 'Develop coherent national and regional green skills policy frameworks', page: 16,
        why: 'Strong policy alignment provides the foundation for systemic transformation. Coherent frameworks help countries embed green competences across qualifications, ensure institutional accountability and avoid fragmented approaches that slow down the green transition.',
        actions: ['Develop or update national green skills strategies that align with Agenda 2063, CESA 26–35, the Africa Continental TVET Strategy 2025–34, the AU Climate Change Strategy, UNESCO’s sustainability frameworks, and the ILO’s Just Transition principles.', 'Include green competences, occupational standards and learning outcomes in education, TVET and labour policies.', 'Harmonise national strategies with regional and continental frameworks to ensure comparability and mobility across Africa.'],
        challenges: ['Fragmented policy landscapes and overlapping mandates across ministries.', 'Limited national guidance on green competences and qualifications reform.', 'Inconsistent integration of green skills across education, climate and economic policies.', 'Lack of labour market data.'],
        solutions: ['Establish cross-ministerial taskforces to harmonise policy development.', 'Use ACQF and continental guidelines to define green competences and learning outcomes.', 'Integrate green skills into national development, climate and employment strategies to ensure coherence.', 'Apply qualitative labour market intelligence by partnering with industry and green projects, and use sector-based signals (climate and green growth strategies, national adaptation plans).', 'Use international skills taxonomies as a complementary option.'],
      },
      {
        title: 'Strengthen stakeholder collaboration and system coordination', page: 17,
        why: 'Green transitions require multi-sector collaboration. Coordinated systems prevent duplication, improve the relevance of training, support effective qualification reforms and ensure that skills development responds to real market demands and community needs.',
        actions: ['Facilitate structured collaboration among schools, TVET institutions, higher education, industry, employers, youth groups and community stakeholders.', 'Establish national green-skills coordination bodies or working groups.', 'Create platforms for the industry to regularly share labour-market insights and emerging skill needs.'],
        challenges: ['Weak institutional coordination and siloed policy implementation.', 'Limited mechanisms for industry and communities to influence qualifications and curricula.', 'Insufficient engagement of youth and informal sector actors.'],
        solutions: ['Formalise stakeholder engagement mechanisms (national councils, advisory boards, intersectoral committees).', 'Institutionalise industry consultation in curriculum review and occupational standards development.', 'Include youth, women’s groups and community organisations in policy consultations.'],
      },
      {
        title: 'Mobilise sustainable funding for green skills development', page: 18,
        why: 'Without sustainable financing, even well-designed policies cannot be implemented effectively. Adequate funding ensures that institutions can acquire equipment, train educators, update curricula and deliver high-quality green skills training.',
        actions: ['Allocate dedicated budget lines for green skills, curriculum updates, infrastructure and capacity building.', 'Mobilise external financing from climate funds, development partners, and global green transition initiatives.', 'Create incentives and co-financing mechanisms for private-sector participation.', 'Support innovation hubs and green entrepreneurship programmes targeting youth.'],
        challenges: ['Limited national budgets and competing priority sectors.', 'Low awareness of climate finance mechanisms and donor programmes.', 'Weak public–private collaboration in financing training.'],
        solutions: ['Integrate green skills financing into national budget frameworks, climate adaptation plans and economic development strategies.', 'Leverage global climate funds (GCF, GEF, Adaptation Fund) and ODA resources.', 'Encourage industry co-investment and performance-based financing models.'],
      },
      {
        title: 'Strengthen monitoring, evaluation and labour-market intelligence', page: 19,
        why: 'Robust M&E ensures accountability, supports continuous improvement and enables data-driven decision-making. Labour-market intelligence strengthens the relevance of training and ensures that systems respond to dynamic climate and employment realities.',
        actions: ['Establish M&E systems to measure the performance of green skills policies, qualifications reforms and institutional programmes.', 'Develop national labour-market intelligence systems to track emerging green jobs and forecast skills needs.', 'Use evidence to update qualifications, occupational standards and curricula.', 'Set targets and indicators aligned with ACQF II and national qualifications frameworks.'],
        challenges: ['Weak data systems and limited institutional capacity for monitoring and evaluation (M&E) and skills forecasting.', 'Fragmented data collection across ministries, qualifications authorities and industry.', 'Infrequent updates to qualifications and curricula.'],
        solutions: ['Strengthen collaboration between labour ministries, national statistics agencies, industry and training institutions.', 'Invest in capacity-building for monitoring and evaluation (M&E) and data analysis.', 'Use ACQF tools to harmonise indicators and promote comparability across countries.'],
      },
    ],
  },
  {
    slug: 'leaders',
    label: 'Religious and traditional leaders',
    title: 'Leveraging cultural influence',
    intro: 'Religious and traditional leaders are trusted custodians of values, identity and communal responsibility. Their influence makes them essential partners in shaping attitudes toward the environment, guiding behaviour change, and strengthening community ownership of climate action.',
    guidelines: [
      {
        title: 'Align climate action with cultural and religious values', page: 20,
        why: 'When climate action is grounded in cultural and spiritual values, communities are more likely to embrace it. This fosters deep, lasting behavioural change and connects environmental responsibility to shared identity, faith, and tradition.',
        actions: ['Embed messages about environmental stewardship, conservation, and responsible resource use into sermons, festivals, community rituals, cultural narratives, and moral teachings.'],
      },
      {
        title: 'Mobilise communities for grassroots climate initiatives', page: 20,
        why: 'Grassroots mobilisation turns climate education into real, visible action. It empowers young people, strengthens community cohesion and accelerates the adoption of green practices across households, schools and local institutions.',
        actions: ['Organise and lead community-based climate activities, such as clean-ups, tree plantings, youth training sessions, eco-clubs, and awareness campaigns, through religious gatherings, clan systems, local councils, and community meetings.'],
      },
      {
        title: 'Promote and protect indigenous ecological knowledge', page: 20,
        why: 'Indigenous knowledge contains practical, place-based solutions that have sustained communities for generations. Integrating it into climate education enhances resilience, honours cultural heritage and aligns with ACQF principles on recognising informal and indigenous learning.',
        actions: ['Document, preserve, and actively teach traditional ecological practices, such as water conservation customs, land stewardship rituals, the use of medicinal plants, and local climate observation methods.'],
      },
      {
        title: 'Advocate for climate justice and inclusive climate policies', page: 21,
        why: 'Leaders help ensure that climate decisions consider the voices of vulnerable groups. Their advocacy strengthens accountability, bridges the gap between policy and community realities, and promotes a justice-driven transition that benefits all.',
        actions: ['Use your platforms, religious networks, traditional councils, public ceremonies and media spaces to advocate for fair climate policies and champion community needs in national and local dialogues.'],
      },
    ],
  },
]

/** The six cases; pages are those of the Book of Good Practices. */
export const TOOLKIT_CASES = [
  { country: 'Kenya', name: 'Climate and Child Initiative (CCI)', page: 14, text: 'School–community alliances for forest restoration and environmental education, using indigenous tree species, agroforestry techniques and restoration rooted in ancestral stewardship practices.' },
  { country: 'Nigeria', name: 'Carbon Literacy Project (CLP) with WAGEDI', page: 16, href: 'https://wagedi.com/', text: 'Multi-institutional partnerships linking universities, youth groups, governments and global accreditation bodies.' },
  { country: 'Mozambique', name: 'Blue Florest, by MARMO – Mar Moçambique', page: 18, href: 'https://oceanscape.org/organisation/mar-mocambique/', text: 'TVET schools, universities, local authorities and community groups develop coastal skills together. Local knowledge of mangrove regeneration, fisheries management and coastal adaptation feeds into training, monitoring and micro-credentials.' },
  { country: 'Zambia', name: 'Tourism, Wildlife and Environmental Sustainability Education Project (TWESEP), by KWEZ', page: 20, text: 'Partnerships between schools, wildlife authorities, and tourism stakeholders.' },
  { country: 'The Gambia', name: 'GreenCoal, by GreenUp Gambia', page: 22, href: 'https://www.greenupgambia.org/', text: 'Municipal–community partnerships for waste-to-energy solutions. Turning organic waste into biochar builds on long-standing knowledge of biomass utilisation and resource efficiency.' },
  { country: 'Egypt', name: 'Circular Economy Study', page: 24, text: 'Links between civil society, small businesses and communities that include youth and women in circular sectors.' },
]

export const FOCUS_AREAS: { title: string; page: number; purpose: string; blocks: ToolkitBlock[]; impact: string[] }[] = [
  {
    title: 'Practical applications of indigenous knowledge', page: 22,
    purpose: 'Indigenous knowledge systems provide practical, culturally grounded solutions for climate adaptation, environmental stewardship and skills development. The aim is to support education institutions, communities, and policymakers in integrating them into mainstream green skills strategies.',
    blocks: [
      { title: 'Curriculum infusion', items: ['Incorporate local ecological practices, such as seed selection, agroforestry, water harvesting, and seasonal cycles, into science, TVET, agriculture, and geography curricula.', 'Aligns with ACQF objectives on recognising informal and indigenous competences.'] },
      { title: 'Recognition of prior learning (RPL) and micro-credentials', items: ['Validate practical knowledge held by farmers, fishers, waste workers, herbalists and artisans through recognition of prior learning.', 'Enables upward mobility and formal labour-market access.'] },
      { title: 'Community co-teaching models', items: ['Involve elders, indigenous practitioners and local experts as co-facilitators in schools, TVET centres and training programmes.', 'Demonstrated in Blue Florest and CCI’s intergenerational learning.'] },
      { title: 'Community engagement tools', items: ['Community forums and learning exchanges: facilitate joint school–community restoration actions, similar to CCI’s Environmental Days.', 'Co-designed curricula: use participatory design with community members to ensure cultural accuracy and ownership.', 'Applied learning sites: establish community nurseries, seed banks, mangrove restoration sites, and circular-economy workshops.'] },
    ],
    impact: ['Strengthens ACQF priorities on diverse learning pathways.', 'Supports competency-based green-skills frameworks grounded in real-world knowledge.', 'Enhances cultural legitimacy and community buy-in for climate action.', 'Provides scalable models suitable for both rural and urban contexts.'],
  },
  {
    title: 'Multi-level stakeholder collaboration', page: 24,
    purpose: 'To promote effective collaboration among local, national and regional actors, enabling coordinated climate action, harmonised qualifications, and shared responsibility across systems.',
    blocks: [
      { title: 'Mapping and agreements', items: ['Stakeholder mapping templates: identify the roles of ministries, schools, TVETs, civil society, industry, and community actors.', 'Partnership agreements and MoUs: standardise roles, responsibilities and expected outputs.'] },
      { title: 'Joint training and capacity-building platforms', items: ['CLP’s facilitator model demonstrates how shared training builds scale.', 'Blue Florest’s multi-partner micro-credentials offer a replicable example.'] },
      { title: 'Coordination mechanisms', items: ['District climate committees', 'School–community advisory groups', 'Multi-stakeholder task teams for curriculum review'] },
      { title: 'Communication and knowledge sharing', items: ['Regular multi-stakeholder forums for policy dialogue (e.g., used by GreenCoal in municipal spaces).', 'Digital repositories for sharing curricula, case studies, and training modules.', 'Peer-learning exchanges under ACQF II for cross-country harmonisation.', 'Youth leadership platforms leveraging CLP and TWESEP models.'] },
    ],
    impact: ['Supports policy coherence across ministries and institutions.', 'Increases efficiency by pooling resources.', 'Accelerates qualification harmonisation under ACQF.', 'Ensures learning is grounded in real-world labour-market needs.'],
  },
  {
    title: 'Embedding green skills into education and training', page: 26,
    purpose: 'To provide practical tools, methods, and models that enable institutions to integrate green competencies into foundational education, TVET, higher education, and community-based learning.',
    blocks: [
      { title: 'Curriculum design', intro: 'Curriculum development should include:', items: ['Clear green learning outcomes, mapped to ACQF levels and following ACQF principles.', 'Practical and contextual learning, such as tree nurseries, waste valorisation, and mangrove monitoring.', 'Integration across subjects (science, agriculture, geography, business, entrepreneurship).', 'Adaptability for local contexts (urban, rural, coastal, forest, arid zones).'], outro: 'CCI and TWESEP demonstrate experiential, project-based learning. CLP shows how modular, competency-based programmes can fit into formal and informal systems. Blue Florest provides templates for sector-specific green skills in coastal and marine training.' },
      { title: 'Vocational training and TVET integration', intro: 'TVET systems require:', items: ['Sector-specific modules (e.g., biomass energy, coastal ecology, circular economy).', 'Micro-credentials, as demonstrated by Blue Florest and GreenCoal.', 'RPL systems to recognise indigenous and informal-sector skills.', 'Industry partnerships to ensure alignment with emerging green jobs.'] },
      { title: 'Professional development for educators', intro: 'Educator capacity is a significant barrier. Institutions should adopt:', items: ['Facilitator training models (CLP’s global training-of-trainers system).', 'Continuous in-service teacher training on sustainability, green technologies and climate science.', 'Peer mentoring models (used by TWESEP and CCI).', 'Digital learning platforms for scalable, cost-effective delivery.'] },
      { title: 'Certification and accreditation', intro: 'Green skills must be formally recognised to drive mobility and employability. Key considerations:', items: ['Embed green competences within NQF levels.', 'Ensure portability across regions by referencing NQFs to the ACQF.', 'Recognise informal learning through structured RPL pathways.'], outro: 'Models include CLP’s accredited certifications aligned with measurable action pledges, Blue Florest’s micro-credentials for coastal competencies, GreenCoal’s RPL-driven credentials for waste valorisation, and circular economy profiles emerging from the Egypt study for TVET reform.' },
    ],
    impact: ['Supports qualifications harmonisation under the ACQF initiative.', 'Expands access to green jobs for youth and women.', 'Improves institutional readiness for climate-responsive training.', 'Strengthens workforce mobility across sectors and countries.'],
  },
]

/** Six steps holding tasks 5.1 to 5.14 of the toolkit. */
export const ROADMAP: { title: string; page: number; tasks: ToolkitBlock[] }[] = [
  {
    title: 'Map the context and set objectives', page: 28,
    tasks: [
      { title: 'Analyse the policy and labour market context', intro: 'Begin with a concise mapping exercise:', items: ['Identify national policies and strategies relevant to green transition, climate change, energy, agriculture, industry, employment and education.', 'Review the current status of your NQF, TVET reforms and higher education qualifications. Which sectors already mention environmental outcomes, and which do not?', 'Collect available labour market information on green sectors. This may include statistics on renewable energy, waste management, tourism, the blue economy, sustainable agriculture, or the circular economy.'], outro: 'Use the ACQF concept and case book as references for common patterns and data sources.' },
      { title: 'Clarify your objectives and scope', intro: 'Based on initial mapping, agree on clear objectives. Examples:', items: ['Integrate green competences into existing sector qualifications in energy, agriculture or tourism', 'Develop new green qualifications or micro-credentials in priority sectors', 'Design a recognition of prior learning pathway for workers in a specific green practice (for example, informal recyclers or community-based conservation groups)', 'Align existing pilot projects with national qualifications frameworks and ACQF instruments'], outro: 'Define the scope: Will you work at the national, regional, institutional or community level? Which sectors or value chains will you focus on? Which time horizon is realistic?' },
    ],
  },
  {
    title: 'Convene a multi-stakeholder platform', page: 29,
    tasks: [
      { title: 'Identify and invite key actors', intro: 'Use your mapping to identify actors who must be present. In most contexts, this will include:', items: ['Qualifications and quality assurance authorities', 'TVET and higher education institutions that deliver relevant programmes', 'Ministries in charge of the target sectors and education', 'Employers and sector bodies', 'Youth and student organisations, community groups and NGOs', 'Representatives of informal workers and social enterprises active in green areas'], outro: 'Send invitations that explain the purpose, expected contributions and benefits for each actor. Make sure venues, timing and language are accessible to all.' },
      { title: 'Design the first consultation workshop', intro: 'A typical first workshop will:', items: ['Share key facts about the green transition and labour market trends', 'Present the objectives of the greening skills initiative', 'Gather perspectives from different actors on current gaps and opportunities', 'Begin to build a shared language around green skills and qualifications'], outro: 'You can use participatory methods such as world café-style discussions around tables for each sector, story circles where practitioners share real experiences from their work, and gallery walks of posters describing existing projects, programmes or qualifications. End the workshop with a simple agreement on next steps and a small task team or steering group to guide the process.' },
    ],
  },
  {
    title: 'Diagnose existing qualifications and programmes', page: 30,
    tasks: [
      { title: 'Review qualifications and curricula', intro: 'The steering group should lead a structured review process, which may include:', items: ['Listing all relevant qualifications at different NQF levels in the target sectors', 'Analysing learning outcomes to see where environmental and sustainability aspects already appear and where they are missing', 'Reviewing curricula, course outlines and assessment methods to identify current practice', 'Comparing national qualifications with regional and international good practices documented in the ACQF case book and other sources'], outro: 'This diagnosis highlights entry points where you can embed green competences and identify qualifications that may need full revision.' },
      { title: 'Identify gaps and priority changes', intro: 'Based on the review, summarise:', items: ['Gaps in learning outcomes (for example, absence of resource efficiency or climate adaptation competencies)', 'Gaps in practical training infrastructure or teacher competencies', 'Misalignment between what employers require and what graduates can do', 'Opportunities to draw on existing community-based practices or pilots'], outro: 'Clarify which qualifications or programmes you will work on first and what type of change is feasible in the short, medium and long term.' },
    ],
  },
  {
    title: 'Define green competences and learning outcomes', page: 31,
    tasks: [
      { title: 'Develop a competence framework', intro: 'Use existing models from the ACQF concept, ILO and UNESCO as references to develop a simple competence framework tailored to your sectors. The framework may include:', items: ['Transversal green competences that all learners should acquire, regardless of sector', 'Sector-specific competences linked to concrete tasks and processes', 'Advanced competences for specialised occupations or leadership roles'], outro: 'Describe each competence in clear, observable terms that can later be assessed.' },
      { title: 'Align competences with NQF levels and ACQF', intro: 'For each qualification or module, specify:', items: ['Which competences it should cover', 'At which NQF level these competences sit', 'How they correspond to ACQF level descriptors and principles'], outro: 'This alignment strengthens portability and recognition across institutions and countries.' },
    ],
  },
  {
    title: 'Design or revise qualifications, curricula and assessment', page: 31,
    tasks: [
      { title: 'Revise learning outcomes and modules', items: ['Existing qualifications: update descriptions and learning outcomes to include green dimensions', 'Existing qualifications: adapt modules to integrate environmental content and practical activities', 'Existing qualifications: add new modules or units where necessary, for example, on renewable energy basics, climate-smart agriculture, eco-tourism practices or circular economy processes', 'New qualifications or micro-credentials: use your competence framework as the starting point', 'New qualifications or micro-credentials: build modules that are coherent, stackable and flexible', 'New qualifications or micro-credentials: ensure that practical learning and community or workplace exposure form a core part of the design'] },
      { title: 'Integrate recognition of prior learning and micro-credentials', intro: 'Many green skills are acquired in informal or non-formal settings. The good practices in Mozambique, The Gambia, and Egypt demonstrate how RPL and micro-credentials can recognise and validate such competences. When you revise qualifications:', items: ['Incorporate RPL pathways so experienced workers can obtain full or partial recognition of competencies', 'Define shorter micro-credentials that correspond to specific bundles of competences and can stack into full qualifications', 'Ensure that credentials awarded through RPL and micro-credentials follow clear quality assurance procedures and are included on the NQF'] },
      { title: 'Update assessment methods and tools', intro: 'Green competences often require practical demonstration. Move beyond written exams by using:', items: ['Practical project assignments', 'Work-based assessments in companies or community projects', 'Portfolios that include evidence from workplace or community experience', 'Simulations, role plays or problem-based tasks'], outro: 'Assessment criteria should reflect both technical and transversal aspects, including teamwork, innovation and environmental ethics.' },
    ],
  },
  {
    title: 'Pilot, learn and scale', page: 33,
    tasks: [
      { title: 'Implement pilots', intro: 'Select a manageable number of pilot sites, such as:', items: ['A group of TVET colleges in one sector', 'A cluster of schools or universities running new green modules', 'A set of community projects that integrate RPL or micro-credentials'], outro: 'Provide support for trainers and mentors, and establish simple monitoring tools to track participation, completion, satisfaction, and early employment outcomes.' },
      { title: 'Capture lessons and adjust', intro: 'Use regular reflection sessions with trainers, learners and employers to:', items: ['Identify what works well and why', 'Document challenges in content, delivery, assessment or organisation', 'Adjust curricula, methods or support in response to feedback'], outro: 'This reflective learning approach mirrors the iterative methodology used in the ACQF case book documentation and cross-case analysis.' },
      { title: 'Plan for scaling and institutionalisation', intro: 'Once pilots demonstrate results:', items: ['Embed revised qualifications and RPL arrangements in official regulations', 'Include green competences and modules in national curricula and provider guidelines', 'Mobilise funding for infrastructure, teacher development and expansion to more institutions or regions', 'Share experiences through ACQF peer learning platforms and regional networks'] },
    ],
  },
]
