import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { AppLink } from '@/components/ui/AppLink'
import type { PublicationRecord } from '@/data/publications'

interface PublicationCardProps {
  publication: PublicationRecord
}

export function PublicationCard({ publication }: PublicationCardProps) {
  const detailHref = publication.interactiveUrl ?? `/knowledge-hub/publications/${publication.slug}`

  return (
    <article className="group flex h-full flex-row overflow-hidden rounded-2xl border border-border-subtle bg-surface-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-col sm:rounded-3xl">
      {/* Original Extracted Cover Thumbnail */}
      <AppLink
        href={detailHref}
        className="block w-24 shrink-0 overflow-hidden bg-[#101114] p-2.5 sm:w-auto sm:p-5 sm:pb-0"
      >
        {publication.coverImage ? (
          <img
            src={publication.coverImage}
            alt={`Original cover of ${publication.title}`}
            className="aspect-[3/4] w-full rounded-md object-cover object-top shadow-md transition-transform duration-500 group-hover:scale-[1.03] sm:rounded-b-none sm:rounded-t-xl"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-md border border-white/10 bg-[#181A1F] p-2 text-center sm:rounded-b-none sm:rounded-t-xl sm:p-6 text-aasu-white">
            <FileText
              className="h-6 w-6 text-aasu-red sm:h-9 sm:w-9"
              aria-hidden="true"
            />
            <p className="mt-3 hidden font-display text-xs font-semibold text-neutral-300 sm:block">
              {publication.subcategory}
            </p>
            <p className="mt-1 hidden text-[11px] text-neutral-400 sm:block">
              Official PDF pending upload
            </p>
          </div>
        )}
      </AppLink>

      {/* Metadata & Actions */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-display font-semibold text-aasu-red">
              {publication.subcategory}
            </span>
            <span className="font-display font-semibold text-ink-muted">
              {publication.year}
              {publication.language !== 'English'
                ? ` · ${publication.language}`
                : ''}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-sm font-bold sm:mt-2 sm:text-base leading-snug text-ink transition-colors group-hover:text-aasu-red">
            <AppLink href={detailHref}>{publication.title}</AppLink>
          </h3>

          <p className="mt-2 hidden text-xs sm:line-clamp-2 leading-relaxed text-ink-secondary">
            {publication.summary}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-subtle pt-2.5 text-xs sm:mt-4 sm:pt-3.5">
          <AppLink
            href={detailHref}
            className="inline-flex items-center gap-1 font-display font-semibold text-ink hover:text-aasu-red"
          >
            <span>{publication.interactiveUrl ? 'Interactive version' : 'View Details'}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-aasu-red"
              aria-hidden="true"
            />
          </AppLink>

          {publication.pdfUrl ? (
            <a
              href={publication.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download PDF: ${publication.title}`}
              className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-border-subtle bg-surface-alt px-3 py-1 font-display text-[11px] font-semibold text-ink transition-colors hover:bg-aasu-red hover:text-aasu-white"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>{publication.fileSize ?? 'PDF'}</span>
            </a>
          ) : (
            <span className="text-[11px] text-ink-muted">Pending PDF</span>
          )}
        </div>
      </div>
    </article>
  )
}
