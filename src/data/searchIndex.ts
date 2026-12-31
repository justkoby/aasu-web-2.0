import * as about from './about'
import { activityId, PRIORITIES_2027, PROGRAMME_PATH, PROGRAMME_THEME, PROGRAMME_UNITS, THEME_TEXT } from './annualProgramme2027'
import { FOCUS_AREAS, GREEN_SKILLS, ROADMAP, TOOLKIT_CASES, TOOLKIT_INTRO, TOOLKIT_PATH, TOOLKIT_ROLES } from './greeningToolkit'
import { EXECUTIVE_ENGAGEMENTS, REPORT_2026, REPORT_OBJECTIVES, REPORT_PARTNERSHIPS, type AnnualReport } from './annualReport'
import * as r2026 from './annualReport'
import * as r2025 from './annualReport2025'
import * as r2024 from './annualReport2024'
import { NELS_FAQ, NELS_JOURNEY, NELS_PARTNERS, NELS_PATH, NELS_RECOGNITION, NELS_SUMMARY, NELS_TERMS, NELS_VOICES } from './nels'
import { YLC_FUNNEL, YLC_NEXT, YLC_PARTNERS, YLC_PATH, YLC_SUMMARY, YLC_TRACKS, YLC_WEEKS } from './ylc'
import { DEPARTMENTAL_CONTACTS, PARTNERSHIP_TRACKS, SECRETARIAT_CONTACT, STUDENT_RIGHTS_GUIDANCE } from './contact'
import { getPublishedEvents } from './events'
import { VERIFIED_OPPORTUNITIES } from './homepage'
import { AFRICA_REGION_PROFILES, AFFILIATION_STEPS, MEMBER_SERVICES, MEMBER_UNIONS, RIGHTS_AND_RESPONSIBILITIES } from './membership'
import { MEGA_MENU_CATEGORIES } from './navigation'
import * as news from './newsMedia'
import { getPublishedOpportunities } from './opportunities'
import { VOICE_THEMES, VOICES, VOICES_PATH, VOICES_SUMMARY } from './studentVoices'
import { getPublicPublications, PRIORITY_LABELS } from './publications'
import { CAMPAIGNS_DATA, IMPACT_STORIES, POLICY_PILLARS, PRIORITY_DETAILS, PROGRAMMES_CATALOG } from './whatWeDo'

// Everything the site search can find. Records added to the data files above are picked up automatically;
// a new data file or page needs a line in buildIndex. Only text that visitors can see belongs here.

export interface SearchItem {
  category: string
  title: string
  subtitle?: string
  href: string
  external?: boolean
}

type Text = string | undefined | Text[]
interface Entry extends SearchItem {
  body: string[]
  /** Normalised title, subtitle with category, and body paragraphs */
  hay: [string, string, string[]]
}

/** Lower case, no accents or apostrophes, other punctuation as spaces, "clean-up" as "cleanup", YLC and MUN spelled out, with a space at each end. */
const normalise = (s: string) =>
  ` ${s.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\bclean up/g, 'cleanup')
    .replace(/\bylc\b/g, 'youth leadership cohort').replace(/\bmun\b|\bmodel un\b/g, 'model united nations').trim()} `

const STOP_WORDS = new Set('a an the of in on at to for and or by with is are was were what how who when where about'.split(' '))

/** "planting", "planted" and "plants" all become "plant", which then matches the start of any word. */
const stem = (w: string) => {
  const s = w.replace(/(ings?|ed|ies|es|s|y)$/, '')
  return s.length >= 4 && !w.endsWith('ss') ? s : w.length > 4 ? w.replace(/([^s])s$/, '$1') : w
}

function entry(category: string, title: string, href: string, subtitle?: string, ...body: Text[]): Entry {
  const paragraphs = (body.flat(9) as (string | undefined)[]).filter((t): t is string => !!t)
  return {
    category, title, href, subtitle, body: paragraphs,
    hay: [normalise(title), normalise(`${subtitle ?? ''} ${category}`), paragraphs.map(normalise)],
  }
}

function reportEntries(report: AnnualReport): Entry[] {
  const name = `Annual Report ${report.year}`
  return report.units.flatMap((unit) => {
    const href = `${report.path}/${unit.slug}`
    return [
      entry(name, unit.title, href, unit.headline, unit.intro, unit.stats.map((s) => `${s.prefix ?? ''}${s.value.toLocaleString('en')}${s.suffix ?? ''} ${s.label}`)),
      ...report.engagements
        .filter((e) => e.num.startsWith(`${unit.number}.`))
        .map((e) =>
          entry(`${name} · ${unit.title}`, e.title, `${href}#activity-${e.num.replace('.', '-')}`, undefined,
            e.summary, e.reach, e.outcomes, e.lessons, e.nextSteps, e.evidence, e.people?.text, e.partners),
        ),
    ]
  })
}

function buildIndex(): Entry[] {
  const statements = (year: number, list: { date: string; title: string; tag: string }[]) =>
    list.map((s) => entry(`Annual Report ${year} · Statement`, s.title, `/annual-report/${year}#statements`, `${s.tag} · ${s.date} ${year}`))

  return [
    // The pages themselves come first, so they win ties; the catalogue's copies of the same page are dropped as duplicates
    entry('YLC', 'Youth Leadership Cohort (YLC)', YLC_PATH, YLC_SUMMARY, YLC_FUNNEL.map((f) => `${f.prefix ?? ''}${f.value.toLocaleString('en')}${f.suffix ?? ''} ${f.label}`), `Run by AASU with ${YLC_PARTNERS.join(', ')}`),
    entry('NELS', 'Next Level Skills for Student Leaders (NELS)', NELS_PATH, NELS_SUMMARY, 'NELS dates and registration', `NELS partners: ${NELS_PARTNERS.map((p) => p.name).join(', ')}`),
    entry('NELS', 'What you earn with NELS', `${NELS_PATH}#recognition`, NELS_RECOGNITION.map((r) => `${r.title} ${r.text}`).join(' ')),
    ...PROGRAMMES_CATALOG.map((p) => entry('Programme', p.title, p.href ?? `/what-we-do/programmes#${p.id}`, p.summary, p.focusPoints, p.impact, p.priorityArea)),
    entry('Youth Leadership Cohort', 'Seven weeks of YLC', `${YLC_PATH}#weeks`, YLC_SUMMARY, YLC_WEEKS.map((w) => `${w.title}: ${w.text}`)),
    ...YLC_TRACKS.map((t) => entry('Youth Leadership Cohort · Track', t.title, `${YLC_PATH}?track=${t.slug}#tracks`, undefined, t.explore.join(', '), t.careers.join(', '))),
    entry('Youth Leadership Cohort', 'Join the 2027 cohort', `${YLC_PATH}#next`, YLC_NEXT.map((n) => `${n.what}: ${n.when}`).join(' · ')),
    ...NELS_TERMS.flatMap((t) => t.topics.map((x) => entry('NELS · Topic', x.title, `${NELS_PATH}?term=${t.slug}#topics`, x.text))),
    ...NELS_VOICES.map((v) => entry('Video', `NELS: ${v.title}`, `${NELS_PATH}#voices`, `${v.who}, ${v.role}`)),
    entry('NELS', 'NELS questions and answers', `${NELS_PATH}#questions`, NELS_SUMMARY, NELS_FAQ.map((f) => `${f.q} ${f.a}`), NELS_JOURNEY.map((j) => `${j.when}: ${j.title}. ${j.text}`)),
    ...CAMPAIGNS_DATA.map((c) => entry('Campaign', c.title, `/what-we-do/campaigns-advocacy#${c.id}`, c.summary, c.keyFocus, c.bucket)),
    ...PRIORITY_DETAILS.map((p) =>
      entry('Strategic Priority', p.title, `/what-we-do/strategic-priorities/${p.slug}`, p.overview, p.objectives,
        p.activities.map((a) => [a.name, a.description]), p.policyEngagements.map((e) => [`${e.title} ${e.location ?? ''} ${e.date}`, e.summary])),
    ),
    ...POLICY_PILLARS.map((p) => entry('Policy Engagement', p.title, `/what-we-do/policy-engagement#${p.id}`, p.summary, p.engagements)),
    ...IMPACT_STORIES.map((s) => entry('Results & Impact', s.title, `/what-we-do/results-impact#${s.id}`, s.summary, s.outcome, s.tag)),

    ...news.getPublishedArticles().map((a) => entry('News', a.title, `/news/${a.slug}`, `${a.date} · ${a.category}`, a.excerpt, a.body, a.featuredImageCaption)),
    ...news.getPublishedPressReleases().map((p) =>
      entry('Official Statement', p.title, `/news/press-releases/${p.slug}`, [p.refNumber, p.date].filter(Boolean).join(' · '), p.excerpt, p.fullText, p.topic, p.signatory)),
    ...news.getPublishedSpeeches().map((s) =>
      entry(s.kind, s.title, `/news/speeches/${s.slug}`, `${s.speaker} · ${s.date}`, s.summary, s.verifiedQuote, s.transcript, `${s.event} ${s.location}`)),
    ...news.getPublishedAlbums().map((a) =>
      entry('Photo Album', a.title, `/news/gallery/${a.slug}`, `${a.date} · ${a.location}`, a.description, a.assets.map((x) => x.caption))),
    ...news.EXTERNAL_GALLERY_ARCHIVES.map((a) => entry('Photo Album', a.title, a.url, `${a.year} · ${a.category}`)),
    entry('Student Voices', 'Student Voices', VOICES_PATH, VOICES_SUMMARY, 'student stories interviews testimonials videos', VOICES.map((v) => v.name)),
    entry('Student Voices', 'Share your story', `${VOICES_PATH}#share`, 'Send AASU a video, a photo, a poem or a few lines from your campus'),
    ...VOICES.map((v) => entry('Student Voices · Video', v.slug === 'day-of-the-african-child' ? 'Day of the African Child: school visit in Accra' : v.name, `${VOICES_PATH}?watch=${v.slug}`, `${v.line} ${v.role}`, VOICE_THEMES.find((t) => t.slug === v.theme)?.label)),
    ...news.YLC_REELS.map((r) => entry('Video', r.title, `${YLC_PATH}?reel=${r.id}#watch`, `YLC reel · ${r.date}`, `@${r.account}`)),
    ...news.INSTAGRAM_REELS.filter((r) => !news.YLC_REELS.includes(r)).map((r) => entry('Video', r.title, r.url, `${r.account} · Reel · ${r.date}`)),
    ...news.PRESS_RESOURCES.map((r) => entry('Media Centre', r.title, r.fileUrl, r.description, `${r.category} ${r.year}`)),
    ...news.BRAND_LOGO_DOWNLOADS.map((b) => entry('Media Centre', b.title, '/news/media-centre', b.description)),

    ...getPublishedEvents().map((e) =>
      entry('Event', e.title, `/events/${e.slug}`, `${e.dateDisplay} · ${e.cityOrPlatform}, ${e.country}`, e.shortDescription, e.overview,
        e.agendaHighlights, e.verifiedOutcomes, e.speakers?.map((s) => `${s.name}, ${s.role}`), e.organisersAndPartners, `${e.venue} ${e.programmeTag} ${e.eventType}`)),

    ...getPublishedOpportunities().map((o) =>
      entry('Opportunity', o.title, `/opportunities/${o.slug}`, `${o.provider} · ${o.deadlineDisplay}`, o.overview, o.eligibility, o.benefits,
        o.requirements, o.applicationProcedure, `${o.location} ${o.subcategory} ${o.studyLevel ?? ''}`)),
    ...VERIFIED_OPPORTUNITIES.map((o) => ({ ...entry(o.type, o.title, o.href, `${o.dateLabel} · ${o.locationOrMeta}`), external: o.external })),

    ...getPublicPublications().map((p) =>
      entry(`Knowledge Hub · ${p.subcategory}`, p.title.includes(p.year) ? p.title : `${p.title} (${p.year})`, `/knowledge-hub/publications/${p.slug}`, p.summary,
        p.keywords.join(', '), p.authors?.join(', '), `${p.publisher} ${p.language}`, p.relatedPriorityIds.map((id) => PRIORITY_LABELS[id] ?? id))),

    ...[REPORT_2026, r2025.REPORT_2025, r2024.REPORT_2024].flatMap(reportEntries),
    entry('Annual Report 2026', 'Annual Report 2026', REPORT_2026.path, 'Foreword, executive summary and highlights of 2026', r2026.FOREWORD, r2026.EXECUTIVE_SUMMARY, r2026.CONCLUSION),
    entry('Annual Report 2025', 'Annual Report 2025', r2025.REPORT_2025.path, 'Foreword, executive summary and highlights of 2025', r2025.FOREWORD, r2025.EXECUTIVE_SUMMARY),
    entry('Annual Report 2025', 'Tribute in the 2025 report', '/annual-report/2025#remembering', undefined, r2025.TRIBUTE),
    entry('Annual Report 2025', '14th Elective Congress', '/annual-report/2025#congress', undefined, r2025.CONGRESS, r2025.CONGRESS_STEPS.map((s) => `${s.date}, ${s.title}: ${s.text}`)),
    entry('Annual Report 2024', 'Annual Report 2024', r2024.REPORT_2024.path, 'Foreword, executive summary and highlights of 2024', r2024.FOREWORD, r2024.EXECUTIVE_SUMMARY),
    ...r2024.LANDMARKS.map((l) => entry('Annual Report 2024 · Landmark', l.title, `/annual-report/2024${l.href ? `/${l.href}` : '#landmarks'}`, l.text, l.more)),
    ...EXECUTIVE_ENGAGEMENTS.map((e) => entry('Annual Report 2026 · Executive engagement', e.title, '/annual-report/2026#executive', `${e.date} · ${e.place}`, e.text)),
    ...REPORT_PARTNERSHIPS.map((p) => entry('Annual Report 2026 · Partnership', p.name, '/annual-report/2026#partnerships', p.status, p.text)),
    entry('Annual Report 2026', 'Report objectives', '/annual-report/2026#objectives', undefined, REPORT_OBJECTIVES.map((o) => `${o.title}: ${o.text}`)),
    ...r2025.EXTERNAL_ENGAGEMENTS.map((e) => entry('Annual Report 2025 · External engagement', e.title, '/annual-report/2025#external', e.where, e.text)),
    ...statements(2025, r2025.STATEMENTS),
    ...statements(2024, r2024.STATEMENTS),

    entry('Greening Skills Toolkit', 'Greening Skills Toolkit: interactive version', TOOLKIT_PATH, 'Guidance by role, case studies, focus areas and a roadmap you can tick off', TOOLKIT_INTRO),
    entry('Greening Skills Toolkit', 'What are green skills?', `${TOOLKIT_PATH}#green-skills`, GREEN_SKILLS.definition, GREEN_SKILLS.types.map((t) => t.text), GREEN_SKILLS.qualifications),
    ...TOOLKIT_ROLES.flatMap((r) =>
      r.guidelines.map((g, i) =>
        entry(`Greening Skills Toolkit · ${r.label}`, g.title, `${TOOLKIT_PATH}?role=${r.slug}&guideline=${i + 1}#guidance`, undefined, g.what, g.actions, g.why, g.challenges, g.solutions)),
    ),
    ...TOOLKIT_CASES.map((c) => entry('Greening Skills Toolkit · Case study', `${c.name}, ${c.country}`, `${TOOLKIT_PATH}#cases`, undefined, c.text)),
    ...FOCUS_AREAS.map((f, i) => entry('Greening Skills Toolkit · Focus area', f.title, `${TOOLKIT_PATH}?focus=${i + 1}#focus`, undefined, f.purpose, f.blocks.map((b) => [b.title, b.items]), f.impact)),
    ...ROADMAP.map((s, i) => entry('Greening Skills Toolkit · Roadmap', `Step ${i + 1}: ${s.title}`, `${TOOLKIT_PATH}#step-${i + 1}`, undefined, s.tasks.map((t) => [t.title, t.intro, t.items, t.outro]))),
    entry('Annual Programme 2027', 'Annual Programme 2027', PROGRAMME_PATH, PROGRAMME_THEME, THEME_TEXT.map((t) => t.text), PRIORITIES_2027),
    ...PROGRAMME_UNITS.flatMap((u) =>
      u.activities.map((a) =>
        entry(`Annual Programme 2027 · ${u.title}`, a.title, `${PROGRAMME_PATH}#${activityId(a.num)}`, undefined, a.aim, a.plan, a.host, a.format, a.lead, a.partners, a.needs)),
    ),

    entry('About AASU', 'Who We Are', '/about/who-we-are', about.WHO_WE_ARE_DATA.heroSubtitle, about.WHO_WE_ARE_DATA.overviewParagraphs,
      `Vision: ${about.WHO_WE_ARE_DATA.vision}`, `Mission: ${about.WHO_WE_ARE_DATA.mission}`,
      [...about.WHO_WE_ARE_DATA.coreValues, ...about.WHO_WE_ARE_DATA.mandatePillars].map((v) => `${v.title}: ${v.description}`)),
    ...about.HISTORICAL_MILESTONES.map((m) => entry('History', `${m.title} (${m.year})`, '/about/history-legacy', m.location, m.summary)),
    ...about.GOVERNANCE_ORGANS.map((o) => entry('Governance', o.title, '/about/governance', o.summary, o.details)),
    ...about.EXECUTIVE_COMMITTEE.map((p) => entry('Executive Committee', p.name, '/about/governance#executive-committee', `${p.position} · ${p.country}`, p.bio, p.region)),
    ...about.SECRETARIAT_TEAM.map((p) => entry('Secretariat', p.name, '/about/governance#secretariat', p.position)),
    ...about.GOVERNANCE_DOCUMENTS.map((d) => entry('Governance Document', d.title, d.fileUrl ?? '/about/governance', d.description, `${d.category} ${d.year}`)),
    ...about.VERIFIED_PARTNERS_DIRECTORY.map((p) => entry('Partner', p.name, '/about/partners', p.description, p.collaboration, p.category)),
    ...about.FEATURED_COLLABORATIONS.map((c) => entry('Partnership', c.title, '/about/partners', c.partner, c.summary)),

    ...MEMBER_UNIONS.map((u) => entry(`Member Union · ${u.regionName}`, u.acronym && !u.name.includes(u.acronym) ? `${u.name} (${u.acronym})` : u.name, `/membership/member-unions/${u.slug}`, u.country, u.overview)),
    ...AFRICA_REGION_PROFILES.map((r) => entry('AASU Region', r.name, `/membership/regions/${r.slug}`, r.summary, r.introduction, r.countries.map((c) => c.name).join(', '), r.activities.map((a) => `${a.title} (${a.year}): ${a.summary}`))),
    ...MEMBER_SERVICES.map((s) => entry('Member Service', s.title, '/membership/services', s.summary, s.highlights)),
    entry('Membership', 'Join AASU: affiliation, rights and responsibilities', '/membership/affiliation', 'Steps for national student unions to join AASU',
      AFFILIATION_STEPS.map((s) => `${s.title}: ${s.description}`), RIGHTS_AND_RESPONSIBILITIES.map((r) => [r.title, r.points])),

    entry('Contact', 'Contact the Secretariat', '/contact', SECRETARIAT_CONTACT.address, SECRETARIAT_CONTACT.emails.map((e) => `Email: ${e.address}`),
      SECRETARIAT_CONTACT.phones.map((p) => `Phone: ${p.display}`), DEPARTMENTAL_CONTACTS.map((d) => `${d.department}: ${d.scope}`)),
    entry('Contact', 'Partner with AASU', '/contact/partner', 'Partnership and sponsorship enquiries', PARTNERSHIP_TRACKS.map((t) => `${t.title}: ${t.description}`)),
    entry('Contact', 'Student support', '/contact/student-support', 'Student rights guidance and support', STUDENT_RIGHTS_GUIDANCE.map((t) => `${t.title}: ${t.summary}`)),
    entry('Website', 'Privacy Policy', '/privacy', 'How AASU handles personal data and cookies'),
    entry('Website', 'Terms of Use', '/terms', 'Terms for using this website'),
    entry('Website', 'Accessibility', '/accessibility', 'Accessibility statement'),

    ...MEGA_MENU_CATEGORIES.flatMap((c) => c.groups.flatMap((g) => g.links.map((l) => ({ ...entry(c.label, l.label, l.href, l.description), external: l.external })))),
  ]
}

let index: Entry[] | undefined

export const SUGGESTED_QUERIES = ['Education Financing', 'Green Skills', 'Student Rights', 'NELS', 'YLC', 'Annual Report']

export const searchPath = (query: string) => `/search?q=${encodeURIComponent(query)}`

export const SEARCH_GROUPS = [
  'Annual Reports', 'News & Statements', 'Events', 'Programmes & Priorities', 'Publications',
  'Opportunities', 'Photos & Videos', 'Membership', 'About AASU', 'Other',
] as const

/** The results page filter an item belongs to. */
export function searchGroup({ href, category }: SearchItem): (typeof SEARCH_GROUPS)[number] {
  if (href.startsWith('/annual-report')) return 'Annual Reports'
  if (category === 'Photo Album' || category === 'Video' || href.startsWith('/news/gallery')) return 'Photos & Videos'
  if (href.startsWith('/news')) return 'News & Statements'
  if (href.startsWith('/events') || category === 'Event') return 'Events'
  if (href.startsWith('/what-we-do') || href.startsWith('/annual-programme')) return 'Programmes & Priorities'
  if (href.startsWith('/knowledge-hub') || href.startsWith('/documents')) return 'Publications'
  if (href.startsWith('/opportunities') || category === 'Opportunity' || category === 'Pathway') return 'Opportunities'
  if (href.startsWith('/membership')) return 'Membership'
  if (href.startsWith('/about')) return 'About AASU'
  return 'Other'
}

/** A space after . ! or ?, but not after initials and titles such as "E.P." or "Hon." */
const SENTENCE_END = /(?<=[.!?])(?<!(?<!\p{L})(?:\p{L}|Dr|Mr|Mrs|Ms|Prof|Hon|Amb|St|No)\.)\s+/u

/** Every item containing all the words of the query, best match first. */
export function searchSite(query: string): SearchItem[] {
  const all = normalise(query).trim().split(' ').filter(Boolean)
  const words = all.filter((w) => !STOP_WORDS.has(w))
  const terms = (words.length ? words : all).map((w) => ` ${stem(w)}`)
  if (!terms.length) return []
  // The words next to each other, in order: "tree planting", "trees planted"
  const phrase = new RegExp(terms.map((t) => `${t}\\p{L}*`).join(''), 'u')
  const hasAll = (s: string) => terms.every((t) => s.includes(t))

  index ??= buildIndex()
  const seen = new Set<string>()
  return index
    .map((item) => {
      const [title, subtitle, body] = item.hay
      if (!terms.every((t) => title.includes(t) || subtitle.includes(t) || body.some((p) => p.includes(t)))) return { item, score: 0, at: -1 }
      let at = terms.length > 1 ? body.findIndex((p) => phrase.test(p)) : -1
      const adjacent = at >= 0 || (terms.length > 1 && phrase.test(subtitle))
      if (at < 0) at = body.findIndex(hasAll)
      const score = 1 + (phrase.test(title) ? 100 : hasAll(title) ? 60 : 0) + (adjacent ? 30 : 0) + (hasAll(subtitle) ? 15 : 0) + (at >= 0 ? 8 : 0)
      return { item, score, at }
    })
    .filter(({ item, score }) => {
      const key = `${item.href}|${item.hay[0]}`
      return score > 0 && !seen.has(key) && seen.add(key)
    })
    .sort((a, b) => b.score - a.score)
    .map(({ item, at }) => {
      const { category, title, href, external, subtitle } = item
      // Show the sentence that matched when the title and subtitle do not explain the result
      const explained = hasAll(item.hay[0]) || hasAll(item.hay[1])
      const sentences = item.body[at]?.split(SENTENCE_END) ?? []
      const matched = sentences.find((s) => phrase.test(normalise(s))) ?? sentences.find((s) => hasAll(normalise(s))) ?? sentences[0]
      return { category, title, href, external, subtitle: explained ? (subtitle ?? item.body[0]) : (matched ?? subtitle ?? item.body[0]) }
    })
}
