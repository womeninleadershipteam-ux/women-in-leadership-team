/**
 * Public 2026 retrospective data for /2026.
 *
 * The live site's canonical events live in Supabase (`events` and
 * `event_speakers`). This file holds the curated, display-ready edition list
 * for the 2026 recap page, including the second WIL 7.0 recording that is not
 * attached in Supabase yet. Leave a field empty/undefined to hide it.
 */

export type EditionSpeaker = {
  name: string;
  /** Role as listed for the edition, e.g. "Host", "Guest", "Guest speaker", "Moderator". */
  role?: string;
};

export type EditionRecording = {
  /** Optional label for editions with more than one recording, e.g. "Part I". */
  label?: string;
  url: string;
};

export type Edition = {
  /** Display label, e.g. "WIL 1.0". */
  label: string;
  /** Display date, e.g. "May 2026" or "7 June 2026". */
  date?: string;
  theme?: string;
  speakers?: EditionSpeaker[];
  /** Optional one-line takeaway. */
  takeaway?: string;
  recordings?: EditionRecording[];
};

export type AttendeeNote = {
  text: string;
  /** Optional — leave out for anonymous notes. */
  firstName?: string;
};

export const editions: Edition[] = [
  {
    label: 'WIL 1.0',
    date: 'May 2026',
    theme: 'Excellence is a Language',
    speakers: [
      { name: 'Victory Opeyemi', role: 'Guest speaker' },
      { name: 'Kessy Osaro', role: 'Guest speaker' },
      { name: 'Oluwatosin Omotola Ajayi', role: 'Guest speaker' },
    ],
  },
  {
    label: 'WIL 2.0',
    date: '7 June 2026',
    theme: 'Leadership Beyond Positions',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Osayuwamen Aladeselu, Ph.D', role: 'Guest' },
      { name: 'Barr. Mildred Ekhator-Obasogie', role: 'Guest' },
      { name: 'Ifueko Okoro', role: 'Moderator' },
    ],
  },
  {
    label: 'WIL 3.0',
    date: '5 July 2026',
    theme: 'Breaking Invisible Barriers',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Mercy Ekpeh', role: 'Guest' },
    ],
  },
  {
    label: 'WIL 4.0',
    date: '2 August 2026',
    theme: 'How to Navigate Organizational Dynamics Without Compromising Your Values',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Yuwa Naps', role: 'Guest' },
    ],
    recordings: [
      { url: 'https://fathom.video/share/GNx58uKBxMsczkiKgo476hqLPRwM9P2H' },
    ],
  },
  {
    label: 'WIL 5.0',
    date: '6 September 2026',
    theme: 'Leading Through Change',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Barbara N. Osobajo', role: 'Guest' },
    ],
    recordings: [
      { url: 'https://fathom.video/share/frkgSc4Hb69Lmd4XRNJxys_UWBs-tvf1' },
    ],
  },
  {
    label: 'WIL 6.0',
    date: '18 October 2026',
    theme: 'Understanding The Leadership Mandate',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Victory Nwankego Lawrence-Oyeyemi', role: 'Guest' },
    ],
    recordings: [
      { url: 'https://fathom.video/share/r7aLUgqF8zsPfPT2f2Ndc55vdxGaUuJ-' },
    ],
  },
  {
    label: 'WIL 7.0',
    date: '15 November 2026',
    theme: 'Building Lasting Influence',
    speakers: [{ name: 'Maranatha Ovbiagele', role: 'Host and convener' }],
    recordings: [
      {
        label: 'Part I',
        url: 'https://fathom.video/share/x5ftjbXBhVbYvCpRps56EqQznN7rVmbM',
      },
      {
        label: 'Part II',
        url: 'https://fathom.video/share/MWSeD3BntQCJJCHU8pnZDXTgPD2vcawT',
      },
    ],
  },
  {
    label: 'WIL 8.0',
    date: '13 December 2026',
    theme: 'Beyond The Goals',
    speakers: [
      { name: 'Maranatha Ovbiagele', role: 'Host' },
      { name: 'Mrs Ele Iweriebor', role: 'Guest' },
    ],
  },
];

export const reflectionQuestions = [
  'Who am I called to serve?',
  'What problem am I responsible for solving?',
  'What values will I refuse to compromise on?',
  'Who becomes better because I lead?',
] as const;

export const attendeeNotes: AttendeeNote[] = [];
