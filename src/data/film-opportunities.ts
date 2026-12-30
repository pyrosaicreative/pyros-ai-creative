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
  eventStart?: string; // YYYY-MM-DD
  eventEnd?: string; // YYYY-MM-DD
  entryFee?: string;
  prizes?: string;
  eligibility?: string;
  aiRules?: string;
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
export const filmOpportunities: Opportunity[] = [];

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
  return datePassed(item.submissionDeadline, now);
}

export function isOpenForEntries(item: Opportunity, now = new Date()): boolean {
  return !item.cancelled && !isArchived(item, now) && !!item.submissionDeadline && !datePassed(item.submissionDeadline, now);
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
