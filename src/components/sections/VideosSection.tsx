import { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { VideoCard } from "@/components/news/VideoCard";
import { Button, Reveal } from "@/components/ui";
import { INSTAGRAM_REELS, VERIFIED_VIDEOS } from "@/data/newsMedia";

const VIDEOS = VERIFIED_VIDEOS.filter((v) => v.status === "published").slice(
  0,
  3,
);

export function VideosSection() {
  const reelsRef = useRef<HTMLUListElement>(null);
  const scrollReels = (dir: 1 | -1) =>
    reelsRef.current?.scrollBy({
      left: dir * reelsRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  if (VIDEOS.length === 0 && INSTAGRAM_REELS.length === 0) return null;

  return (
    <section
      id="watch"
      aria-labelledby="watch-heading"
      className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22"
    >
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="watch-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Watch AASU in Action.
              </h2>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                Addresses, panels and highlights from AASU&apos;s work with
                students, institutions and partners.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  href="https://www.instagram.com/aasu_1972/"
                  variant="dark"
                  size="sm"
                >
                  <span>Follow on Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/news/gallery" variant="outline" size="sm">
                  <span>Media Gallery</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Reels: one swipeable row at every size, opening on Instagram */}
        {INSTAGRAM_REELS.length > 0 && (
          <div className="relative mt-10">
            <ul
              ref={reelsRef}
              className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {INSTAGRAM_REELS.map((reel) => (
                <li
                  key={reel.id}
                  className="w-[62%] shrink-0 snap-start sm:w-56 lg:w-[calc((100%-4rem)/5)]"
                >
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${reel.title}, reel on Instagram (opens in a new tab)`}
                    className="group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-[#101114] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aasu-red"
                  >
                    <img
                      src={reel.thumbnail}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <span
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      @{reel.account}
                    </span>
                    <span
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-aasu-red text-white shadow-lg transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4">
                      <span className="block text-[11px] font-medium text-white/75">
                        {reel.date}
                      </span>
                      <span className="mt-1 line-clamp-3 block font-display text-sm font-bold leading-snug text-white">
                        {reel.title}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-white/90 group-hover:text-white">
                        Watch on Instagram
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {/* Mouse users can't swipe, so larger screens get arrows */}
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollReels(dir as 1 | -1)}
                aria-label={dir < 0 ? "Previous reels" : "More reels"}
                className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-card text-ink shadow-md transition-colors hover:text-aasu-red sm:flex ${dir < 0 ? "-left-5" : "-right-5"}`}
              >
                {dir < 0 ? (
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        )}

        {VIDEOS.length > 0 && (
          <div className="swipe-row mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video, idx) => (
              <Reveal key={video.id} delay={idx * 0.06}>
                <VideoCard video={video} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
