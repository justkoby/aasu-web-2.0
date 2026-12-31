import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ReelRow } from "@/components/news/ReelRow";
import { VideoCard } from "@/components/news/VideoCard";
import { Button, Reveal } from "@/components/ui";
import { INSTAGRAM_REELS, VERIFIED_VIDEOS } from "@/data/newsMedia";

const VIDEOS = VERIFIED_VIDEOS.filter((v) => v.status === "published").slice(
  0,
  3,
);

export function VideosSection() {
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

        {INSTAGRAM_REELS.length > 0 && (
          <div className="mt-10">
            <ReelRow reels={INSTAGRAM_REELS} />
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
