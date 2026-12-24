import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { findThanksSpeaker, type ThanksSpeaker } from '@/data/thanks';

const INSTAGRAM_URL = 'https://www.instagram.com/womeninleadershipteam/';

export const Route = createFileRoute('/thanks/$slug')({
  component: ThanksPage,
  head: ({ params }) => {
    const speaker = findThanksSpeaker(params.slug);
    const title = speaker
      ? `Thank you, ${speaker.displayName} — Women in Leadership`
      : 'Women in Leadership';
    return {
      meta: [
        { title },
        { name: 'robots', content: 'noindex, nofollow' },
        { property: 'og:title', content: title },
        { name: 'twitter:title', content: title },
      ],
    };
  },
});

function formatTimestamp(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value: number) => String(value).padStart(2, '0');
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${minutes}:${pad(seconds)}`;
}

function momentUrl(recordingUrl: string, seconds: number) {
  return `${recordingUrl}?timestamp=${seconds}`;
}

function ThanksPage() {
  const { slug } = Route.useParams();
  const speaker = findThanksSpeaker(slug);

  if (!speaker) {
    return <ThanksUnavailable />;
  }

  return <SpeakerThanks key={speaker.slug} speaker={speaker} />;
}

function ThanksUnavailable() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-cream px-6 text-brand-ink">
      <div className="w-full max-w-md text-center">
        <h1 className="font-display text-3xl text-brand-ink md:text-4xl">
          This page isn&apos;t available
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-purple px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function SpeakerThanks({ speaker }: { speaker: ThanksSpeaker }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    if (typeof window === 'undefined') return;
    const shareData = {
      title: `Thank you, ${speaker.displayName}.`,
      text: speaker.fromCommunity
        ? 'A note from all of us at the Women in Leadership community.'
        : 'A note from Maranatha Ovbiagele and the Women in Leadership community.',
      url: window.location.href,
    };

    try {
      if (typeof navigator.share === 'function') {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // Closing the share sheet is not an error; anything else is a blocked
      // clipboard and stays quiet, like the share button on the events page.
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  };

  const cardFileName = speaker.shareCard.split('/').pop();
  const recordingUrl = speaker.recordingUrl;

  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <main className="mx-auto w-full max-w-[720px] px-6 pt-12 pb-16 md:pt-20">
        <header className="wil-rise">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-purple">
            {speaker.edition} <span className="text-brand-ink/40">·</span> {speaker.date}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.08] text-brand-ink sm:text-5xl md:text-6xl">
            Thank you,{' '}
            <span className="font-serif italic text-brand-purple">{speaker.displayName}.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-ink/70">
            {speaker.fromCommunity
              ? 'From all of us at the Women in Leadership community.'
              : 'From Maranatha Ovbiagele and the Women in Leadership community.'}
          </p>

          {speaker.videoUrl && (
            <video
              src={speaker.videoUrl}
              controls
              playsInline
              preload="metadata"
              className="mt-8 w-full rounded-2xl border border-border/60 bg-brand-ink/5 shadow-xl ring-1 ring-border/40"
            >
              Your browser does not support the video tag.
            </video>
          )}

          <figure className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-border/50 bg-brand-sand shadow-xl ring-1 ring-border/40">
              <img
                src={speaker.flyerImage}
                alt={`${speaker.edition} flyer — ${speaker.theme}`}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-brand-ink/60">{speaker.theme}</figcaption>
          </figure>
        </header>

        <section className="mt-14 border-t border-border/50 pt-10">
          <h2 className="font-display text-2xl leading-snug text-brand-ink md:text-3xl">
            {speaker.fromCommunity ? (
              <>
                A note from{' '}
                <span className="font-serif text-[1.1em] font-medium italic text-brand-ink/80">
                  all of us at the{' '}
                  <span className="text-brand-purple">Women in Leadership community</span>
                </span>
              </>
            ) : (
              <>
                A note from Maranatha{' '}
                <span className="font-serif text-[1.1em] font-medium italic text-brand-ink/80">
                  and all of us at the{' '}
                  <span className="text-brand-purple">Women in Leadership community</span>
                </span>
              </>
            )}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-brand-ink/80">
            {speaker.note.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {recordingUrl && speaker.moments.length > 0 && (
          <section className="mt-14 border-t border-border/50 pt-10">
            <h2 className="font-display text-2xl text-brand-ink md:text-3xl">
              Moments we kept coming back to
            </h2>
            <ul className="mt-6 space-y-3">
              {speaker.moments.map((moment) => (
                <li key={`${moment.seconds}-${moment.label}`}>
                  <a
                    href={momentUrl(recordingUrl, moment.seconds)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-brand-purple/40 hover:shadow-md"
                  >
                    <span className="min-w-0">
                      <span className="block font-serif text-xl italic leading-snug text-brand-ink transition-colors group-hover:text-brand-purple">
                        {moment.label}
                      </span>
                      <span className="mt-2 block text-xs uppercase tracking-[0.2em] text-brand-ink/50">
                        Watch from {formatTimestamp(moment.seconds)}
                      </span>
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white transition-transform group-hover:scale-105">
                      <i className="bx bx-play text-xl" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {speaker.attendeeNotes.length > 0 && (
          <section className="mt-14 border-t border-border/50 pt-10">
            <h2 className="font-display text-2xl text-brand-ink md:text-3xl">What attendees said</h2>
            <div className="mt-6 space-y-4">
              {speaker.attendeeNotes.map((note, index) => (
                <blockquote
                  key={`${index}-${note.name ?? note.text.slice(0, 24)}`}
                  className="rounded-2xl border border-border/60 bg-card p-5"
                >
                  <p className="font-serif text-xl italic leading-relaxed text-brand-ink">
                    “{note.text}”
                  </p>
                  {note.name && (
                    <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-brand-ink/50">
                      <cite className="not-italic">— {note.name}</cite>
                    </footer>
                  )}
                </blockquote>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap items-center gap-3">
          {recordingUrl && (
            <a
              href={recordingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-sm font-medium text-white transition-all hover:gap-3 hover:opacity-90"
            >
              Watch the recording
              <i className="bx bx-right-arrow-alt text-lg" />
            </a>
          )}
          <a
            href={speaker.shareCard}
            download={cardFileName}
            className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 px-6 py-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-purple hover:text-brand-purple"
          >
            <i className="bx bx-download text-lg" />
            Download your card
          </a>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 px-6 py-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-purple hover:text-brand-purple"
          >
            <i className={`bx ${copied ? 'bx-check' : 'bx-share-alt'} text-lg`} />
            {copied ? 'Link copied' : 'Share'}
          </button>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-[720px] flex-col items-start justify-between gap-3 px-6 pb-12 text-sm sm:flex-row sm:items-center">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-brand-purple hover:underline"
        >
          <i className="bx bx-left-arrow-alt text-lg" /> Back to home
        </Link>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-brand-ink/70 transition-colors hover:text-brand-purple"
        >
          <i className="bx bxl-instagram text-base" /> @womeninleadershipteam
        </a>
      </footer>
    </div>
  );
}
