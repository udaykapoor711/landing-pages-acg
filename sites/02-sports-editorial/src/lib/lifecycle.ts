import { cacheLife } from "next/cache";

/**
 * The site changes as the Prize moves through its calendar. All dates are
 * pending ACG's revised calendar (go-live no later than 31 May 2027).
 */
export const MILESTONES = [
  { at: "2027-01-15T00:00:00Z", label: "15 January 2027", event: "Submissions open" },
  { at: "2027-02-17T00:00:00Z", label: "17 February 2027", event: "Jury announced" },
  { at: "2027-03-03T00:00:00Z", label: "3 March 2027", event: "Jury chair announced" },
  { at: "2027-04-15T23:59:00Z", label: "15 April 2027, 23:59 GMT", event: "Submissions close" },
  {
    at: "2027-06-02T00:00:00Z",
    label: "2 June 2027",
    event: "10 finalists announced; virtual presentations to the jury",
  },
  { at: "2027-06-15T00:00:00Z", label: "15 June 2027", event: "3 finalists announced" },
  { at: "2027-07-12T00:00:00Z", label: "12 July 2027", event: "Winner announced at the prize ceremony" },
] as const;

export const DEADLINE = MILESTONES[3];

export const PHASES = [
  "open",
  "open-jury",
  "open-chair",
  "closed",
  "finalists",
  "top3",
  "winner",
] as const;
export type Phase = (typeof PHASES)[number];

export type SiteState = {
  phase: Phase;
  /** Index into MILESTONES of the last milestone reached. */
  step: number;
  isOpen: boolean;
  juryPublished: boolean;
  chairPublished: boolean;
  finalistsPublished: boolean;
  top3Published: boolean;
  winnerPublished: boolean;
  daysToDeadline: number;
};

function stateFor(step: number, now: number): SiteState {
  const phase = PHASES[step];
  return {
    phase,
    step,
    isOpen: step <= 2,
    juryPublished: step >= 1,
    chairPublished: step >= 2,
    finalistsPublished: step >= 4,
    top3Published: step >= 5,
    winnerPublished: step >= 6,
    daysToDeadline: Math.max(0, Math.ceil((Date.parse(DEADLINE.at) - now) / 864e5)),
  };
}

/**
 * Current site state. Cached for an hour so pages stay static between
 * refreshes. Set SITE_PHASE (open, open-jury, open-chair, closed, finalists,
 * top3, winner) to preview a state.
 *
 * Before 15 January 2027 the site shows the open state; a pre-launch state
 * has not been specified.
 */
export async function getSiteState(): Promise<SiteState> {
  "use cache";
  cacheLife("hours");
  const now = Date.now();
  const override = process.env.SITE_PHASE as Phase | undefined;
  if (override && PHASES.includes(override)) return stateFor(PHASES.indexOf(override), now);
  let step = 0;
  MILESTONES.forEach((m, i) => {
    if (Date.parse(m.at) <= now) step = i;
  });
  return stateFor(step, now);
}

/** Primary call to action for each phase. */
export function ctaFor(state: SiteState): { label: string; href: string; tbc?: boolean } {
  if (state.isOpen) return { label: "Submit your idea", href: "/submit" };
  if (state.phase === "closed") return { label: "See key dates", href: "/dates", tbc: true };
  if (state.winnerPublished) return { label: "See the winner", href: "/winner" };
  return { label: "See the finalists", href: "/finalists" };
}
