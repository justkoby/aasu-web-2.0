import { useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { SEARCH_GROUPS, searchGroup, searchPath, searchSite, SUGGESTED_QUERIES, type SearchItem } from '@/data/searchIndex'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 20

function ResultList({ items }: { items: SearchItem[] }) {
  const [shown, setShown] = useState(PAGE_SIZE)
  return (
    <>
      <ul className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
        {items.slice(0, shown).map((item) => (
          <li key={`${item.href}|${item.title}`}>
            <AppLink href={item.href} external={item.external} className="group flex items-start justify-between gap-5 py-6">
              <div className="min-w-0">
                <p className="text-sm font-medium text-aasu-red dark:text-[#ff8f88]">{item.category}</p>
                <h2 className="mt-1 font-display text-lg font-bold leading-snug text-ink group-hover:underline sm:text-xl">{item.title}</h2>
                {item.subtitle && <p className="mt-2 line-clamp-3 max-w-prose text-base leading-relaxed text-ink-secondary">{item.subtitle}</p>}
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink-muted group-hover:text-aasu-red" aria-hidden="true" />
            </AppLink>
          </li>
        ))}
      </ul>
      {items.length > shown && (
        <button
          type="button"
          onClick={() => setShown(shown + PAGE_SIZE)}
          className="mt-8 min-h-11 cursor-pointer rounded-full border border-ink/25 px-6 py-3 font-display text-sm font-semibold text-ink hover:border-ink"
        >
          Show more ({items.length - shown} left)
        </button>
      )}
    </>
  )
}

export function SearchPage() {
  const [params] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  return <SearchResults key={query} query={query} />
}

function SearchResults({ query }: { query: string }) {
  const [params, setParams] = useSearchParams()
  usePageMeta(query ? `Search: ${query}` : 'Search', 'Search news, events, programmes, publications and annual reports from the All-Africa Students Union.')

  const results = useMemo(() => searchSite(query), [query])
  const groups = SEARCH_GROUPS.map((name) => ({ name, items: results.filter((r) => searchGroup(r) === name) })).filter((g) => g.items.length)
  const active = groups.find((g) => g.name === params.get('type'))
  const items = active?.items ?? results

  return (
    <section className="min-h-[80vh] bg-surface pb-20 pt-28 lg:pt-36">
      <Container>
        <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">Search</h1>
        <form
          role="search"
          className="mt-6 flex max-w-3xl gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            const q = String(new FormData(e.currentTarget).get('q')).trim()
            if (q) setParams({ q })
          }}
        >
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search AASU"
            aria-label="Search AASU content"
            className="min-h-12 w-full min-w-0 rounded-full border-2 border-border-subtle bg-surface-card px-5 text-base text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
          <button type="submit" className="inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-aasu-red px-5 font-display text-sm font-semibold text-white hover:bg-aasu-red-dark">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Search</span>
          </button>
        </form>

        {query && (
          <p role="status" className="mt-8 text-lg text-ink">
            {items.length === 0 ? 'No results' : `${items.length} ${items.length === 1 ? 'result' : 'results'}`} for <strong className="break-words font-semibold">“{query}”</strong>
            {active && ` in ${active.name}`}
          </p>
        )}

        {groups.length > 1 && (
          <div role="group" aria-label="Filter results by type" className="mt-5 flex flex-wrap gap-2">
            {[{ name: 'All', items: results }, ...groups].map((g) => {
              const on = g.name === (active?.name ?? 'All')
              return (
                <button
                  key={g.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setParams(g.name === 'All' ? { q: query } : { q: query, type: g.name }, { replace: true })}
                  className={cn(
                    'min-h-11 cursor-pointer rounded-full px-4 py-2 font-display text-sm font-medium',
                    on ? 'bg-aasu-red text-white' : 'border border-border-subtle bg-surface-alt text-ink hover:border-ink/40',
                  )}
                >
                  {g.name} <span className="tabular-nums">({g.items.length})</span>
                </button>
              )
            })}
          </div>
        )}

        {items.length > 0 ? (
          <ResultList key={active?.name ?? 'All'} items={items} />
        ) : (
          <div className="mt-8">
            <p className="text-base text-ink-secondary">{query ? 'Check the spelling, use fewer words, or try one of these:' : 'Try one of these:'}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SUGGESTED_QUERIES.map((term) => (
                <li key={term}>
                  <AppLink href={searchPath(term)} className="inline-flex min-h-11 items-center rounded-full border border-border-subtle px-4 font-display text-sm font-medium text-ink hover:border-ink">
                    {term}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  )
}
