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
  const heroThemes = editions
    .map((edition) => edition.theme)
    .filter((theme): theme is string => Boolean(theme));

  return (
    <SiteLayout>
      <div className="scroll-smooth">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-cream via-brand-cream to-brand-sand/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-[-7rem] h-[32rem] w-[32rem] rounded-full bg-brand-purple/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-[-6rem] h-80 w-80 rounded-full bg-brand-clay/15 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-5xl gap-10 px-6 pt-10 pb-10 md:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-6 lg:pt-16 lg:pb-14">
            <header className="wil-rise relative">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-cream/80 px-4 py-1.5 text-xs uppercase tracking-widest text-brand-purple backdrop-blur-sm">
                <i className="bx bxs-crown text-sm" aria-hidden="true" />
                2026 in review
              </p>

              <h1 className="mt-6 max-w-[34rem] font-display text-[2.75rem] leading-[1.02] text-brand-ink sm:text-6xl lg:text-[3.5rem] xl:text-[4rem]">
                Your <span className="font-serif italic text-brand-purple">2026</span> with Women
                in Leadership
              </h1>

              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-brand-ink/70 md:text-xl">
                Eight editions. One community. Thank you for showing up.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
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

              <div className="mt-10 grid max-w-lg grid-cols-3 border-t border-border/60 pt-6">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={index > 0 ? 'border-l border-border/50 pl-5 sm:pl-6' : ''}
                  >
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

            {/* Edition flyer fan */}
            <div className="wil-rise wil-rise-delay-2 relative mx-auto flex h-[300px] w-full max-w-[340px] items-center justify-center sm:h-[360px] sm:max-w-[380px] lg:h-[400px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute h-[76%] w-[76%] rounded-full bg-brand-purple/[0.08]"
              />
              <div
                aria-hidden="true"
                className="absolute h-[94%] w-[94%] rounded-full border border-dashed border-brand-purple/25"
              />

              <figure className="absolute left-0 top-1/2 z-0 w-[40%] -translate-y-1/2 -rotate-[9deg] overflow-hidden rounded-2xl border-[5px] border-card bg-card shadow-xl ring-1 ring-border/60 transition-transform duration-500 hover:-rotate-[6deg] sm:left-[2%]">
                <img
                  src="/flyers/wil-5-0.jpg"
                  alt="Women in Leadership 5.0 flyer — Leading Through Change"
                  width={1200}
                  height={1500}
                  className="block h-auto w-full"
                />
              </figure>

              <figure className="absolute right-0 top-1/2 z-0 w-[40%] -translate-y-1/2 rotate-[9deg] overflow-hidden rounded-2xl border-[5px] border-card bg-card shadow-xl ring-1 ring-border/60 transition-transform duration-500 hover:rotate-[6deg] sm:right-[2%]">
                <img
                  src="/flyers/wil-6-0.jpg"
                  alt="Women in Leadership 6.0 flyer — Understanding The Leadership Mandate"
                  width={1200}
                  height={1500}
                  className="block h-auto w-full"
                />
              </figure>

              <figure className="relative z-10 w-[46%] rotate-[2deg] overflow-hidden rounded-2xl border-[5px] border-card bg-card shadow-2xl ring-1 ring-border/60 transition-transform duration-500 hover:rotate-0">
                <img
                  src="/flyers/wil-7-0.jpg"
                  alt="Women in Leadership 7.0 flyer — Building Lasting Influence"
                  width={1200}
                  height={1500}
                  className="block h-auto w-full"
                />
              </figure>

              <div className="absolute -bottom-1 right-0 z-20 flex h-24 w-24 -rotate-6 items-center justify-center rounded-full bg-brand-purple text-white shadow-xl ring-4 ring-brand-cream sm:right-[2%] sm:h-28 sm:w-28 lg:right-0">
                <div className="text-center leading-none">
                  <p className="font-serif text-4xl italic leading-none">8</p>
                  <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-white/80">
                    editions
                  </p>
                </div>
              </div>

              <div className="absolute left-0 top-[6%] z-20 -rotate-[5deg] rounded-full border border-brand-purple/20 bg-brand-cream/95 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-purple shadow-sm sm:left-[3%]">
                May — Dec 2026
              </div>
            </div>
          </div>

          {/* Theme ticker */}
          <div
            aria-hidden="true"
            className="relative overflow-hidden border-y border-border/40 bg-brand-cream/70 py-3"
          >
            <div
              className="wil-marquee font-serif text-lg italic text-brand-ink/70 md:text-xl"
              style={{ animationDuration: '44s' }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {heroThemes.map((theme, index) => (
                    <span key={`${copy}-${index}-${theme}`} className="flex items-center">
                      <span className="px-5">{theme}</span>
                      <i className="bx bxs-crown text-sm text-brand-purple/60" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-5xl px-6 pb-8">
          {/* The year in editions */}
          <section
            id="editions"
            aria-labelledby="editions-heading"
            className="mt-12 scroll-mt-28 md:mt-16"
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
