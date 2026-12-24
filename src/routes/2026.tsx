import { createFileRoute, Link } from '@tanstack/react-router';
import { SiteLayout } from '@/components/site-layout';
import { attendeeNotes, editions, reflectionQuestions } from '@/data/editions';
import { year2026Config } from '@/config/year-2026';

const INSTAGRAM_URL = 'https://www.instagram.com/womeninleadershipteam/';
const INSTAGRAM_HANDLE = '@womeninleadershipteam';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream';

const focusRingOnPurple =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-purple';

export const Route = createFileRoute('/2026')({
  component: Year2026Page,
  head: () => ({
    meta: [
      { title: 'Your 2026 with Women in Leadership' },
      {
        name: 'description',
        content:
          'Eight Women in Leadership editions, the four questions for 2027, and a thank-you to the community that showed up all year.',
      },
      { property: 'og:title', content: 'Your 2026 with Women in Leadership' },
      {
        property: 'og:description',
        content:
          'Eight Women in Leadership editions, the four questions for 2027, and a thank-you to the community that showed up all year.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Year2026Page() {
  const cardUrl = year2026Config.reflectionCardUrl.trim();
  const wil9Date = year2026Config.wil9Date.trim();
  const cardFileName = cardUrl ? cardUrl.split('/').pop() : undefined;
  const stats = [
    { value: String(editions.length).padStart(2, '0'), label: 'Editions' },
    { value: String(reflectionQuestions.length).padStart(2, '0'), label: 'Questions' },
    { value: '01', label: 'Community' },
  ];

  return (
    <SiteLayout>
      <div className="scroll-smooth">
        <div className="mx-auto w-full max-w-5xl px-6 pt-10 pb-8 md:pt-16">
          {/* Hero */}
          <header className="wil-rise relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-purple/[0.07] blur-3xl"
            />

            <p className="relative inline-flex w-fit items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/5 px-4 py-1.5 text-xs uppercase tracking-widest text-brand-purple">
              <i className="bx bxs-crown text-sm" aria-hidden="true" />
              2026 in review
            </p>

            <h1 className="relative mt-6 max-w-4xl font-display text-[2.75rem] leading-[1.02] text-brand-ink sm:text-6xl lg:text-7xl">
              Your <span className="font-serif italic text-brand-purple">2026</span> with Women in
              Leadership
            </h1>

            <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-brand-ink/70 md:text-xl">
              Eight editions. One community. Thank you for showing up.
            </p>

            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#editions"
                className={`group inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-sm font-medium text-white transition-all hover:gap-3 hover:opacity-90 ${focusRing}`}
              >
                Explore the editions
                <i
                  className="bx bx-down-arrow-alt text-lg transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#questions"
                className={`inline-flex items-center gap-2 rounded-full border border-brand-ink/20 px-6 py-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-purple hover:text-brand-purple ${focusRing}`}
              >
                Four questions for 2027
              </a>
            </div>

            <div className="relative mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-border/60 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl leading-none text-brand-ink md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-brand-ink/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </header>

          {/* The year in editions */}
          <section
            id="editions"
            aria-labelledby="editions-heading"
            className="mt-20 scroll-mt-28 border-t border-border/50 pt-12 md:mt-24 md:pt-16"
          >
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.25em] text-brand-purple">
                May — December 2026
              </p>
              <h2
                id="editions-heading"
                className="mt-3 font-display text-3xl leading-tight text-brand-ink md:text-4xl"
              >
                The year in <span className="font-serif italic text-brand-purple">editions</span>
              </h2>
            </div>

            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {editions.map((edition) => {
                const recordings = (edition.recordings ?? []).filter(
                  (recording) => recording.url.trim().length > 0,
                );
                const speakers = edition.speakers ?? [];
                const editionNumber = edition.label.replace(/^WIL\s*/i, '');

                return (
                  <li key={edition.label} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-6 sm:p-7">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-5 right-1 select-none font-serif text-[7.5rem] italic leading-none text-brand-purple/[0.07]"
                      >
                        {editionNumber}
                      </span>

                      <div className="relative flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full bg-brand-purple/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-purple">
                          {edition.label}
                        </span>
                        {edition.date && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-brand-ink/50">
                            <i
                              className="bx bx-calendar text-sm text-brand-purple"
                              aria-hidden="true"
                            />
                            {edition.date}
                          </span>
                        )}
                      </div>

                      {edition.theme && (
                        <h3 className="relative mt-5 max-w-[22rem] font-display text-2xl leading-[1.15] text-brand-ink">
                          {edition.theme}
                        </h3>
                      )}

                      {speakers.length > 0 && (
                        <div className="relative mt-5">
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-brand-ink/40">
                            Speakers
                          </p>
                          <ul className="mt-3 space-y-1.5">
                            {speakers.map((speaker) => (
                              <li
                                key={`${edition.label}-${speaker.name}-${speaker.role ?? ''}`}
                                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed"
                              >
                                <span className="font-medium text-brand-ink">{speaker.name}</span>
                                {speaker.role && (
                                  <span className="rounded-full border border-border/70 bg-brand-cream/70 px-2 py-0.5 text-[0.62rem] uppercase tracking-[0.12em] text-brand-ink/50">
                                    {speaker.role}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {edition.takeaway && (
                        <p className="relative mt-5 border-l-2 border-brand-purple/30 pl-3 text-sm leading-relaxed text-brand-ink/70">
                          {edition.takeaway}
                        </p>
                      )}

                      <div className="relative mt-auto pt-6">
                        {recordings.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2.5 border-t border-border/50 pt-5">
                            {recordings.map((recording) => (
                              <a
                                key={recording.url}
                                href={recording.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center gap-2 rounded-full border border-brand-purple/40 px-4 py-2 text-sm font-medium text-brand-purple transition-colors hover:bg-brand-purple/10 ${focusRing}`}
                              >
                                <i
                                  className="bx bx-play-circle text-lg"
                                  aria-hidden="true"
                                />
                                {recording.label
                                  ? `Watch ${recording.label}`
                                  : 'Watch the recording'}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Four questions for 2027 */}
          <section
            id="questions"
            aria-labelledby="questions-heading"
            className="mt-20 scroll-mt-28 border-t border-border/50 pt-12 md:mt-24 md:pt-16"
          >
            <div className="grid gap-8 lg:grid-cols-5 lg:items-start lg:gap-12">
              <div className="lg:col-span-2">
                <p className="text-xs uppercase tracking-[0.25em] text-brand-purple">
                  For the year ahead
                </p>
                <h2
                  id="questions-heading"
                  className="mt-3 font-display text-3xl leading-tight text-brand-ink md:text-4xl"
                >
                  Four questions for{' '}
                  <span className="font-serif italic text-brand-purple">2027</span>
                </h2>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-brand-ink/70">
                  Answer these before you write your goals.
                </p>

                {cardUrl && (
                  <a
                    href={cardUrl}
                    download={cardFileName}
                    className={`mt-6 inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-sm font-medium text-white transition-all hover:gap-3 hover:opacity-90 ${focusRing}`}
                  >
                    <i className="bx bx-download text-lg" aria-hidden="true" />
                    Download the reflection card
                  </a>
                )}
              </div>

              <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
                {reflectionQuestions.map((question, index) => (
                  <li
                    key={question}
                    className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card p-6 transition-colors hover:border-brand-purple/30"
                  >
                    <span
                      aria-hidden="true"
                      className="font-serif text-4xl italic leading-none text-brand-purple/35"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="font-serif text-2xl italic leading-snug text-brand-ink">
                      {question}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* What you told us */}
          {attendeeNotes.length > 0 && (
            <section
              id="notes"
              aria-labelledby="notes-heading"
              className="mt-20 scroll-mt-28 border-t border-border/50 pt-12 md:mt-24 md:pt-16"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-brand-purple">In your words</p>
              <h2
                id="notes-heading"
                className="mt-3 font-display text-3xl leading-tight text-brand-ink md:text-4xl"
              >
                What you told us
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {attendeeNotes.map((note, index) => (
                  <blockquote
                    key={`${index}-${note.firstName ?? note.text.slice(0, 24)}`}
                    className="rounded-3xl border border-border/60 bg-card p-6"
                  >
                    <p className="font-serif text-xl italic leading-relaxed text-brand-ink">
                      “{note.text}”
                    </p>
                    {note.firstName && (
                      <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-brand-ink/50">
                        <cite className="not-italic">— {note.firstName}</cite>
                      </footer>
                    )}
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {/* What's next */}
          <section
            id="next"
            aria-labelledby="next-heading"
            className="mt-20 scroll-mt-28 border-t border-border/50 pt-12 md:mt-24 md:pt-16"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-purple px-6 py-10 text-white sm:px-10 md:px-14 md:py-14">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-10 hidden select-none font-serif text-[13rem] italic leading-none text-white/10 sm:block"
              >
                2027
              </span>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full border border-white/10"
              />

              <div className="relative max-w-2xl">
                <p className="text-xs uppercase tracking-[0.25em] text-white/75">
                  What&apos;s next
                </p>
                <h2
                  id="next-heading"
                  className="mt-4 font-display text-3xl leading-[1.1] sm:text-4xl md:text-5xl"
                >
                  {wil9Date ? (
                    <>
                      WIL 9.0 —{' '}
                      <span className="font-serif italic text-brand-cream">{wil9Date}</span>
                    </>
                  ) : (
                    <>
                      Follow{' '}
                      <span className="font-serif italic text-brand-cream">
                        {INSTAGRAM_HANDLE}
                      </span>{' '}
                      for the next date.
                    </>
                  )}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85">
                  {wil9Date
                    ? 'The next edition is on the calendar. Details and registration will be shared on Instagram.'
                    : 'Until then, keep the four questions close. The next date will be announced on Instagram.'}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-brand-purple transition-opacity hover:opacity-90 ${focusRingOnPurple}`}
                  >
                    <i className="bx bxl-instagram text-lg" aria-hidden="true" />
                    {INSTAGRAM_HANDLE}
                  </a>
                  <Link
                    to="/"
                    className={`inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 ${focusRingOnPurple}`}
                  >
                    <i className="bx bx-home-alt text-lg" aria-hidden="true" />
                    Women in Leadership home
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
