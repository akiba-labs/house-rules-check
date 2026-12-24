import { POLICY_START, policyHasStarted, todayJst } from "./rules";

const CHECKER_EXPLANATION =
  "This free tool checks whether your Airbnb house rules are still allowed for reservations booked from that date. From then Airbnb only accepts 7 standard rules plus reasonable requests written in the listing before booking. Checkout chores, fines, on-site fees, amenity limits, ID and contracts are out, except where the law requires them. Paste your rules to see which ones to fix, with a rewrite for each.";

const DESCRIPTION_TAIL =
  "paste your Airbnb house rules and checkout list to see which are likely not allowed for reservations booked from that date (washing dishes, stripping beds, taking out trash, fines, late-checkout fees, AC limits, contracts, ID, off-platform check-in, rules added after booking), with compliant rewrites, the 7 standard rules to set, and Japan 民泊 guest-register (宿泊者名簿・パスポート写し) notes. Free JSON API. Not affiliated with Airbnb.";

export type HomePageCopy = {
  started: boolean;
  daysUntilPolicy: number;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  faqQuestion: string;
  faqAnswer: string;
  japanChecklistHeading: string;
};

/** Days until the JST policy start, clamped at 0 on and after 2026-11-20. */
export function daysUntilPolicy(today: string): number {
  return Math.max(0, Math.round((Date.parse(`${POLICY_START}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000));
}

/** Visitor-facing home-page copy for a JST calendar date (YYYY-MM-DD). */
export function homePageCopy(today = todayJst()): HomePageCopy {
  const days = daysUntilPolicy(today);
  if (policyHasStarted(today)) {
    return {
      started: true,
      daysUntilPolicy: days,
      title: "Airbnb house rules checker — policy in effect since Nov 20, 2026 (EN/日本語) · free",
      description: `Policy in effect since Nov 20, 2026: ${DESCRIPTION_TAIL}`,
      eyebrow: "Free · Airbnb hosts · EN / 日本語 · policy in effect since Nov 20, 2026",
      intro: `Yes — Airbnb's house rules policy already applies to reservations booked on or after November 20, 2026. ${CHECKER_EXPLANATION}`,
      faqQuestion: "Has Airbnb's Nov 20, 2026 house rules policy started?",
      faqAnswer:
        "Yes. It already applies to reservations booked on or after 2026-11-20. Use the checker below to see which of your current house rules and checkout tasks are likely not allowed, with a rewrite for each. Not affiliated with Airbnb.",
      japanChecklistHeading: "Japan checklist",
    };
  }
  return {
    started: false,
    daysUntilPolicy: days,
    title: `Airbnb house rules checker — ${days} days until Nov 20, 2026 (EN/日本語) · free`,
    description: `${days} days until Nov 20, 2026: ${DESCRIPTION_TAIL}`,
    eyebrow: `Free · Airbnb hosts · EN / 日本語 · ${days} days until Nov 20, 2026`,
    intro: `Yes — and you have ${days} days until November 20, 2026. ${CHECKER_EXPLANATION}`,
    faqQuestion: "How many days until Airbnb's Nov 20, 2026 house rules policy starts?",
    faqAnswer: `${days} days as of this page's last refresh (policy applies to reservations booked on or after 2026-11-20). Use the checker below to see which of your current house rules and checkout tasks are likely not allowed, with a rewrite for each. Not affiliated with Airbnb.`,
    japanChecklistHeading: "Japan checklist before Nov 20",
  };
}
