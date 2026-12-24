/**
 * Private speaker thank-you pages (/thanks/:slug).
 *
 * To add a speaker, add one entry to `thanksSpeakers` below:
 *   - put her flyer in `public/` (e.g. /flyers/wil-7-0.jpg)
 *   - put her share card in `public/cards/`
 *   - pick a slug that is random and not derivable from her name
 *   - omit `recordingUrl` and leave `moments` empty when the edition has no
 *     recording link; the moments section and "Watch the recording" button
 *     are then hidden for that speaker.
 *
 * The `note` paragraphs are drafts in Maranatha's voice (or the community's
 * voice for her own page), grounded in the Fathom summaries where available
 * and in each edition's theme/description otherwise. Edit them freely.
 *
 * Nothing in the public site links to these pages, and they are noindexed.
 */

export type ThanksMoment = {
  label: string;
  /** Where the moment starts in the recording, in seconds. */
  seconds: number;
};

export type ThanksAttendeeNote = {
  text: string;
  /** Optional — leave out for anonymous notes. */
  name?: string;
};

export type ThanksSpeaker = {
  /** Unguessable URL segment, e.g. "victory-k7x2". */
  slug: string;
  /** How she is addressed in the heading, e.g. "Victory" or "Mrs Osobajo". */
  displayName: string;
  fullName: string;
  /** e.g. "WIL 6.0" */
  edition: string;
  theme: string;
  /** Display date, e.g. "18 October 2026". */
  date: string;
  /** Path in /public, e.g. "/flyers/wil-6-0.jpg". */
  flyerImage: string;
  /** Optional short thank-you video from Maranatha, e.g. "/videos/thanks-victory.mp4". */
  videoUrl?: string;
  /**
   * Set for Maranatha's own page: the header attribution and note come from
   * the community instead of from her. Leave unset for every other speaker.
   */
  fromCommunity?: boolean;
  /** Note from Maranatha (or the community, when `fromCommunity` is set), one string per paragraph. */
  note: string[];
  moments: ThanksMoment[];
  /** Optional — omit when the edition has no recording link. */
  recordingUrl?: string;
  attendeeNotes: ThanksAttendeeNote[];
  /** Downloadable image in /public/cards, e.g. "/cards/victory-k7x2.png". */
  shareCard: string;
};

export const thanksSpeakers: ThanksSpeaker[] = [
  {
    slug: 'victory-k7x2',
    displayName: 'Victory',
    fullName: 'Victory Lawrence-Oyeyemi',
    edition: 'WIL 6.0',
    theme: 'Understanding The Leadership Mandate',
    date: '18 October 2026',
    flyerImage: '/flyers/wil-6-0.jpg',
    note: [
      'Victory, thank you for saying yes to WIL 6.0 and for bringing such clarity and generosity to the room. You took a word that many of us carry loosely — mandate — and gave it weight, helping us see that leadership is not a reward for being important but a responsibility to make things better.',
      'The questions you left with us — “Who am I called to serve?” and “Who becomes better because I lead?” — have stayed with me since. Thank you for reminding us that leadership is stewardship and not control, that our mandate is active now and not only when a title arrives, and that making room for God’s direction is not a footnote to leadership but its foundation. I am grateful for the honesty and grace you brought to that sixth edition, and I pray you keep carrying this mandate with the same courage.',
    ],
    moments: [
      { label: 'Who am I called to serve?', seconds: 3490 },
      { label: 'Who becomes better because I lead?', seconds: 3771 },
    ],
    recordingUrl: 'https://fathom.video/share/r7aLUgqF8zsPfPT2f2Ndc55vdxGaUuJ-',
    attendeeNotes: [],
    shareCard: '/cards/victory-k7x2.png',
  },
  {
    slug: 'victory-ope-l2mg',
    displayName: 'Victory',
    fullName: 'Victory Opeyemi',
    edition: 'WIL 1.0',
    theme: 'Excellence is a Language',
    date: '4 May 2026',
    flyerImage: '/flyers/wil-1-0.jpg',
    note: [
      'Victory, thank you for being part of the very first Women in Leadership room. WIL 1.0 was where this community began, and you helped us set its standard from day one. Your life and work as a self-development coach carried the theme of that evening — Excellence is a Language — not as a slogan, but as something you have clearly practised.',
      'Thank you for reminding us that excellence is not only what we produce; it is how we show up, how we prepare, how we finish, and how we treat the people beside us. I am grateful that you said yes at the beginning, when the vision was still bigger than the proof. May every woman who builds on that foundation keep speaking excellence in every room she enters.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/victory-ope-l2mg.png',
  },
  {
    slug: 'kessy-hs27',
    displayName: 'Kessy',
    fullName: 'Kessy Osaro',
    edition: 'WIL 1.0',
    theme: 'Excellence is a Language',
    date: '4 May 2026',
    flyerImage: '/flyers/wil-1-0.jpg',
    note: [
      'Kessy, thank you for saying yes to WIL 1.0 and for helping us open the Women in Leadership series with such intention. The theme that evening, Excellence is a Language, took on a deeper meaning because of your work as a purpose alignment coach: you help women connect who they are with how they lead.',
      'Thank you for the reminder that excellence and purpose belong together. A woman who knows what she is called to do carries herself differently in every room, and the women in that first room were better for hearing you. I am grateful for your voice in our very first edition, and I pray that the seeds you planted there continue to bear fruit in the lives you touch.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/kessy-hs27.png',
  },
  {
    slug: 'oluwatosin-m0bk',
    displayName: 'Oluwatosin',
    fullName: 'Oluwatosin Omotola Ajayi',
    edition: 'WIL 1.0',
    theme: 'Excellence is a Language',
    date: '4 May 2026',
    flyerImage: '/flyers/wil-1-0.jpg',
    note: [
      'Oluwatosin, thank you for saying yes to WIL 1.0 and for bringing your warmth and wisdom to the very first Women in Leadership edition. You came to that first room as a builder — the woman behind Kesiana Aesthetics — and you showed us what it looks like to pursue excellence without apologising for it.',
      'Excellence is a Language was our theme, and your journey reminded us that it is a language women can speak fluently in business, in leadership, and in life. Thank you for representing what is possible when a woman refuses to lower her standard. I am grateful that you were part of the beginning of this community, and I am cheering you on as you keep building with beauty and integrity.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/oluwatosin-m0bk.png',
  },
  {
    slug: 'osayuwamen-in3q',
    displayName: 'Dr. Yuwa',
    fullName: 'Osayuwamen Aladeselu Ph.D',
    edition: 'WIL 2.0',
    theme: 'Leadership Beyond Positions: Understanding Influence Beyond Titles And Recognition',
    date: '7 June 2026',
    flyerImage: '/flyers/wil-2-0.jpg',
    note: [
      'Dr. Yuwa, thank you for saying yes to WIL 2.0. Your session on Leadership Beyond Positions spoke directly to a question many of us are still sitting with: what happens when influence is not tied to a title? You brought over eighteen years of experience across development, gender inclusion, governance, and systems transformation into a conversation that was as practical as it was profound.',
      'Thank you for showing us that true influence is not about the chair we sit in, but about the lives we help to shift and the systems we help to make more just. Your calm, generous way of sharing what you have learned gave the women in the room permission to think bigger about the leadership they already carry. I am grateful for your presence in that second edition, and for the way you model leadership that goes far beyond position.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/osayuwamen-in3q.png',
  },
  {
    slug: 'mildred-dmki',
    displayName: 'Barr. Mildred',
    fullName: 'Barr. Mildred Ekhator-Obasogie',
    edition: 'WIL 2.0',
    theme: 'Leadership Beyond Positions: Understanding Influence Beyond Titles And Recognition',
    date: '7 June 2026',
    flyerImage: '/flyers/wil-2-0.jpg',
    note: [
      'Barr. Mildred, thank you for joining us for WIL 2.0 and for bringing such clarity to the conversation on Leadership Beyond Positions. As a lawyer, managing partner, and corporate adviser, you know what it means to lead with both competence and conviction, and it showed in the way you engaged the room.',
      'Thank you for reminding us that influence is built on credibility — on doing the work, keeping your word, and standing on principle even when it is costly. Your example as a woman leading at the highest levels of her profession gave the women in the room a picture of what is possible. I am grateful that you gave us your time and your voice in that second edition; keep leading with the same excellence and steadiness.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/mildred-dmki.png',
  },
  {
    slug: 'ifueko-hbkb',
    displayName: 'Ifueko',
    fullName: 'Ifueko Okoro',
    edition: 'WIL 2.0',
    theme: 'Leadership Beyond Positions: Understanding Influence Beyond Titles And Recognition',
    date: '7 June 2026',
    flyerImage: '/flyers/wil-2-0.jpg',
    note: [
      'Ifueko, thank you for taking on the role of moderator for WIL 2.0. A conversation about leadership beyond positions needs someone who can hold the room with grace, listen for what is underneath the answers, and keep the focus on what matters — and you did that so well.',
      'Thank you for the thoughtful questions, for making space for each speaker’s voice, and for helping the women in the room connect the conversation to their own journeys. A great moderator is felt as much as she is seen, and your presence shaped that evening from beginning to end. I am grateful you said yes to serving in that second edition, and I hope you will continue to share your gift for bringing people and ideas together.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/ifueko-hbkb.png',
  },
  {
    slug: 'mercy-ip89',
    displayName: 'Mercy',
    fullName: 'Mercy Ekpeh',
    edition: 'WIL 3.0',
    theme: 'Breaking Invisible Barriers: Thriving In Spaces Built Without You In Mind',
    date: '5 July 2026',
    flyerImage: '/flyers/wil-3-0.jpg',
    note: [
      'Mercy, thank you for saying yes to WIL 3.0 and for stepping into a conversation that so many women needed to hear. Breaking Invisible Barriers: Thriving in Spaces Built Without You in Mind is not an easy subject, and you handled it with honesty, warmth, and a strength that filled the room.',
      'Thank you for speaking to the woman who is the only one at the table, the youngest voice in the room, or simply tired of shrinking herself to fit in. You reminded us that thriving in spaces not built for us does not mean becoming someone else — it means refusing to let those spaces define our worth or limit our contribution. I am grateful for your courage in that third edition, and I pray the women who heard you keep walking into every room with their heads held high.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/mercy-ip89.png',
  },
  {
    slug: 'yuwa-q1q6',
    displayName: 'Yuwa',
    fullName: 'Yuwa Naps',
    edition: 'WIL 4.0',
    theme: 'How to Navigate Organizational Dynamics Without Compromising Your Values',
    date: '2 August 2026',
    flyerImage: '/flyers/wil-4-0.jpg',
    note: [
      'Yuwa, thank you for saying yes to WIL 4.0. Your conversation on navigating organizational dynamics without compromising your values was exactly what the room needed. You did not speak about integrity in theory; you spoke as someone who has practised it in real rooms, with real pressure and real costs.',
      'Thank you for teaching us to define our values before pressure arrives, to learn the culture of an organization without selling our convictions to fit in, and to remember that our reputation is one of the most valuable things we carry. I keep coming back to the truth that integrity may slow the journey, but it protects the destination — and your life and work are proof of it. The women in that room left braver because of you.',
    ],
    moments: [
      { label: 'Define your values before pressure arrives', seconds: 2060 },
      { label: 'Integrity may slow your journey, but it protects your destination', seconds: 1761 },
      { label: 'Adapt to culture; never compromise on values', seconds: 4860 },
    ],
    recordingUrl: 'https://fathom.video/share/GNx58uKBxMsczkiKgo476hqLPRwM9P2H',
    attendeeNotes: [],
    shareCard: '/cards/yuwa-q1q6.png',
  },
  {
    slug: 'barbara-pmih',
    displayName: 'Mrs Osobajo',
    fullName: 'Barbara N. Osobajo',
    edition: 'WIL 5.0',
    theme: 'Leading Through Change',
    date: '6 September 2026',
    flyerImage: '/flyers/wil-5-0.jpg',
    note: [
      'Mrs Osobajo, thank you for saying yes to WIL 5.0. Your session on Leading Through Change felt like sitting at the feet of someone who has done it — in banking, in public service, and in the ministry you led. You spoke about change not as a theory to manage, but as a human experience to lead with empathy, clarity, and competence.',
      'Thank you for reminding us to sell the “why” before we announce the “what”, to build credibility through the quality of our work, and to have the wisdom to know when a season calls for perseverance, when it calls for patience, and when it calls for strategic repositioning. Your example of womanhood, excellence, and service made that fifth edition unforgettable. I am deeply grateful for your generosity with the room, and I pray that every woman who listened will lead change with the same grace and strength you modelled.',
    ],
    moments: [
      { label: 'Sell the why, not just the what', seconds: 329 },
      { label: 'Build credibility with competence', seconds: 445 },
      { label: 'Discern difficult seasons: perseverance, patience, or strategic repositioning', seconds: 1717 },
    ],
    recordingUrl: 'https://fathom.video/share/frkgSc4Hb69Lmd4XRNJxys_UWBs-tvf1',
    attendeeNotes: [],
    shareCard: '/cards/barbara-pmih.png',
  },
  {
    slug: 'maranatha-heow',
    displayName: 'Ms Maranatha',
    fullName: 'Maranatha Ovbiagele',
    edition: 'WIL 7.0',
    theme: 'Building Lasting Influence',
    date: '15 November 2026',
    flyerImage: '/flyers/wil-7-0.jpg',
    fromCommunity: true,
    note: [
      'Maranatha, thank you for saying yes to leading WIL 7.0. Building Lasting Influence was a message that needed to be handled with the depth and care you brought to it. You reminded us that influence outlives position, and that what remains after we leave a role is shaped by the character we carry, the people we empower, the consistency of our actions, and the purpose behind our work.',
      'Thank you for deprogramming the “me, myself, and I” mindset, for teaching us that emotional intelligence is part of the legacy we leave, and for modelling the kind of leadership that builds something which continues without us. Most of all, thank you for building this room for all of us — for convening, preparing, and carrying this community with such faithfulness. We are grateful for you, and we are better for the way you lead.',
    ],
    moments: [
      { label: 'What will people remember you for after you leave a role?', seconds: 276 },
      { label: 'Influence outlives position', seconds: 1365 },
      { label: 'The four pillars of lasting influence', seconds: 1435 },
    ],
    recordingUrl: 'https://fathom.video/share/x5ftjbXBhVbYvCpRps56EqQznN7rVmbM',
    attendeeNotes: [],
    shareCard: '/cards/maranatha-heow.png',
  },
  {
    slug: 'ele-pj85',
    displayName: 'Mrs Iweriebor',
    fullName: 'Mrs Ele Iweriebor',
    edition: 'WIL 8.0',
    theme: 'Beyond The Goals',
    date: '13 December 2026',
    flyerImage: '/flyers/wil-8-0.jpg',
    note: [
      'Mrs Iweriebor, thank you for saying yes to WIL 8.0 and for closing the year with us on such a timely theme. Beyond the Goals invited every woman in the room to look past another list of resolutions and ask a bigger question: what do we want our leadership to make possible for other people?',
      'Thank you for helping us reflect honestly on what this year taught us, decide what truly deserves our attention in the year ahead, and build goals that serve the women and people we lead rather than only ourselves. Your presence made the eighth edition a gift. I am grateful that you gave us your time and your voice, and I pray that the seeds sown in that room continue to grow in 2027 and beyond.',
    ],
    moments: [],
    attendeeNotes: [],
    shareCard: '/cards/ele-pj85.png',
  },
];

export function findThanksSpeaker(slug: string): ThanksSpeaker | undefined {
  return thanksSpeakers.find((speaker) => speaker.slug === slug);
}
