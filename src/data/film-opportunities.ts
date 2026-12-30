export type OpportunityType = 'contest' | 'festival' | 'grant' | 'residency';
export type Opportunity = {
  slug: string;
  title: string;
  type: OpportunityType;
  description: string;
  image?: string; // Use only owned or licensed 16:9 artwork.
  imageAlt?: string;
  organizer: string;
  country?: string;
  submissionDeadline?: string; // YYYY-MM-DD
  submissionDeadlineTime?: string; // UTC time
  submissionOpens?: string; // YYYY-MM-DD
  submissionOpensTime?: string; // e.g. 22:00 UTC
  resultDate?: string; // YYYY-MM-DD
  eventStart?: string; // YYYY-MM-DD
  eventEnd?: string; // YYYY-MM-DD
  entryFee?: string;
  prizes?: string;
  eligibility?: string;
  aiRules?: string;
  highlights?: string[];
  keyRequirements?: string[];
  importantNotes?: string[];
  officialRulesUrl?: string;
  officialUrl: string;
  verifiedAt: string; // YYYY-MM-DD
  published: boolean;
  cancelled?: boolean;
  archiveOverride?: boolean;
};

/**
 * Add only verified third-party opportunities here.
 * Each opportunity must link to the organizer's original page.
 * Do not paste organizer descriptions or use unlicensed event posters.
 * Empty categories are hidden automatically; no invented listings are published.
 */
export const filmOpportunities: Opportunity[] = [
  {
    slug: 'higgsfield-arena-zero-contest-2027',
    title: 'Higgsfield Arena Zero Contest 2027',
    type: 'contest',
    description: 'Create a 5–15 minute AI film set in the Arena Zero universe for the chance to win a $50,000 Grand Prix. Entries are produced through a Higgsfield Contest Project and submitted with public YouTube and Instagram links.',
    // Official promotional images have not been licensed for reuse here.
    organizer: 'Higgsfield Inc.',
    country: 'Worldwide, where legally permitted',
    submissionOpens: '2026-12-30',
    submissionOpensTime: '22:00 UTC',
    submissionDeadline: '2027-01-06',
    submissionDeadlineTime: '22:00 UTC',
    resultDate: '2027-01-16',
    entryFee: 'Free to enter. A paid Higgsfield subscription is NOT required. Free or paid accounts are eligible; film generation uses Higgsfield Credits at standard rates.',
    prizes: '$50,000 cash Grand Prix; 3 × 300,000 Credits for Finalists; 12 × 50,000 Credits for Honorable Mentions.',
    eligibility: 'Individuals aged 18+ and of legal majority; solo creators or teams of up to 4, subject to country restrictions.',
    aiRules: 'A 5–15 minute Arena Zero story, 16:9 or 21:9. Substantially all generated visuals must be produced in the Higgsfield Contest Project. AI-generated music, voices and dialogue are required.',
    highlights: [
      'Grand Prix — 1 winner: $50,000 cash, plus Road to Originals under a separate agreement.',
      'Finalist Prizes — 3 winners: 300,000 Higgsfield Credits each.',
      'Honorable Mentions — 12 winners: 50,000 Higgsfield Credits each.'
    ],
    keyRequirements: [
      'Create an original 5–15 minute episode using the Arena Zero characters and world.',
      'Generate all AI visuals inside the Higgsfield Contest Project during the creation period; no outside AI images or video, real people or real brands.',
      'Publish the full finished film publicly on both YouTube and Instagram and submit both links from the Contest Project.',
      'Include the official Higgsfield watermark, packshot and platform-specific disclosure required by the rules.'
    ],
    importantNotes: [
      'Submission opens December 30, 2026 at 22:00 UTC. A free Higgsfield account is sufficient to enter; generating the film requires platform credits, and production may incur costs. Create in Public projects may receive discretionary credit Grants (not guaranteed).',
      'Upon submission, the Contest Project becomes public, including prompts, generation history and project assets.',
      'Participants retain their entry but grant Higgsfield a perpetual license; commercial exploitation and reuse of Arena Zero material are restricted. Read Section 10 before entering.',
      'Dates, prize verification and eligibility are governed by Higgsfield’s official rules, which may be updated.'
    ],
    officialUrl: 'https://higgsfield.ai/contests/arena-zero',
    officialRulesUrl: 'https://higgsfield.ai/contests/arena-zero?tab=rules',
    verifiedAt: '2026-12-30',
    published: true
  }
];

export function datePassed(date?: string, now = new Date()): boolean {
  if (!date) return false;
  const localToday = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  return date < localToday;
}

export function isArchived(item: Opportunity, now = new Date()): boolean {
  if (item.archiveOverride) return true;
  if (item.cancelled) return true;
  if (item.eventEnd) return datePassed(item.eventEnd, now);
  if (item.eventStart) return datePassed(item.eventStart, now);
  if (item.submissionDeadline && item.submissionDeadlineTime) {
    const hhmm = item.submissionDeadlineTime.match(/^\d{2}:\d{2}/)?.[0];
    if (hhmm) return now > new Date(`${item.submissionDeadline}T${hhmm}:00Z`);
  }
  return datePassed(item.submissionDeadline, now);
}

export function isOpenForEntries(item: Opportunity, now = new Date()): boolean {
  if (item.submissionOpens) {
    const opens = new Date(`${item.submissionOpens}T${item.submissionOpensTime?.match(/^\d{2}:\d{2}/)?.[0] || '00:00'}:00Z`);
    if (now < opens) return false;
  }
  if (item.submissionDeadline) {
    const cutoff = new Date(`${item.submissionDeadline}T${item.submissionDeadlineTime?.match(/^\d{2}:\d{2}/)?.[0] || '23:59'}:59Z`);
    if (now > cutoff) return false;
  }
  return !item.cancelled && !isArchived(item, now) && !!item.submissionDeadline;
}

export function daysUntil(date: string, now = new Date()): number {
  const localToday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const [year, month, day] = date.split('-').map(Number);
  return Math.round((Date.UTC(year, month - 1, day) - localToday) / 86400000);
}

export function closingSoon(item: Opportunity, now = new Date()): boolean {
  return isOpenForEntries(item, now) && !!item.submissionDeadline && daysUntil(item.submissionDeadline, now) <= 7;
}

export const liveOpportunities = filmOpportunities.filter((item) => item.published);
