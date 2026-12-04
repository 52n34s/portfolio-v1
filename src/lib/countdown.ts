export const TARGET_DATE = "2026-12-31T23:59:59+01:00";

const MS_DAY = 86_400_000;

/** Whole days remaining until the target date. Used by both the live client
 * countdown and the server-rendered giant background number, so they always agree. */
export function daysUntilTarget(from: Date = new Date()) {
  const diff = Math.max(0, new Date(TARGET_DATE).getTime() - from.getTime());
  return Math.floor(diff / MS_DAY);
}

export const INSTAGRAM_URL = "https://www.instagram.com/steffendoesthings";
export const PITCH_URL = "/#pitch";

export type ChallengeApp = {
  id: string;
  name: string;
  /** One sentence — the card shows exactly this, never more. */
  description: string;
  /** Small mono platform tag, e.g. "IOS", "WEB", "IOS · ANDROID". */
  platform: string;
  logo: string;
  href: string | null;
  /** Sampled from the app icon — the page's only source of colour, no shared theme accent. */
  color: string;
  /** Button text for non-App-Store links. Defaults to "Open". */
  cta?: string;
  /** "closed" apps are archived and no longer linked. Defaults to "live". */
  status?: "live" | "closed";
};

export const CHALLENGE_APPS: ChallengeApp[] = [
  {
    id: "kolibi",
    name: "Kolibi",
    description:
      "Your bodyweight training plan, with food that adjusts to every session.",
    platform: "IOS",
    logo: "/brand-2026/app-logo-kolibi-2026.png",
    href: "https://apps.apple.com/us/app/kolibi-calories-workouts/id6790129149",
    color: "#4F52D9",
  },
  {
    id: "erdi",
    name: "Erdi",
    description:
      "Every morning in three minutes: what moved, why, and the one thing that needs you today.",
    platform: "WEB · IOS",
    logo: "/erdi-icon.svg",
    href: "https://erdiknows.com",
    color: "#FC2E70",
    cta: "Start free trial",
  },
  {
    id: "carpincho",
    name: "Carpincho",
    description:
      "Real Spanish while you scroll, and you hear right away if what you say lands.",
    platform: "IOS",
    logo: "/brand-2026/app-logo-carpincho-2026.png",
    href: "https://apps.apple.com/us/app/carpi-speak-learn-spanish/id6795982399",
    color: "#EC1E7E",
  },
  {
    id: "orivela",
    name: "Orivela",
    description:
      "Notes and records in one place, back in seconds when you ask.",
    platform: "IOS",
    logo: "/app-logo-orivela.jpg",
    href: "https://apps.apple.com/app/orivela-life-admin-vault/id6785050823",
    color: "#3A1050",
  },
  {
    id: "peeranimo",
    name: "Peeranimo",
    description:
      "Peers in the exact same chapter of life, matched to you.",
    platform: "WEB",
    logo: "/app-logo-peeranimo.webp",
    href: null,
    status: "closed",
    color: "#7C6FE5",
  },
  {
    id: "getabite",
    name: "GetaBite 2.0",
    description: "Know what you'll order before you leave the house.",
    platform: "WEB · IOS",
    logo: "/icon-getabite.png",
    href: null,
    status: "closed",
    color: "#F04E3E",
  },
  // Shown on /apps only — /countdown picks its six apps by id in APP_PAIRS.
  {
    id: "findmystack",
    name: "Find My Stack",
    description:
      "Answer a few questions about your idea and get one clear, honest recommendation.",
    platform: "WEB",
    logo: "/brand-2026/app-logo-findmystack-2026.png?v=2",
    href: "https://findmystack.app",
    color: "#3D6FE0",
    cta: "Take the assessment",
  },
  {
    id: "erdibuilds",
    name: "ErdiBuilds",
    description:
      "Verified developers who have built something like your idea, paid one approved milestone at a time.",
    platform: "WEB · IOS",
    logo: "/brand-2026/app-logo-erdibuilds-2026.png",
    href: "https://erdibuilds.app",
    color: "#5B4CF0",
    cta: "Start your project",
  },
  {
    id: "spicecut",
    name: "SpiceCut",
    description:
      "Upload a video and get a finished reel back, ready for Instagram and TikTok.",
    platform: "WEB · IOS",
    logo: "/brand-2026/app-logo-spicecut-2026.png?v=2",
    href: "https://spicecut.app",
    color: "#FF2E93",
  },
  {
    id: "applento",
    name: "Applento",
    description:
      "Complete rental applications, compared side by side, answered in one click.",
    platform: "WEB",
    logo: "/logos/applento.png",
    href: null,
    color: "#6D28D9",
    status: "closed",
  },
  {
    id: "getabite1",
    name: "GetaBite 1.0",
    description:
      "Restaurant websites with menu, ordering and reservations, run from one dashboard.",
    platform: "WEB",
    logo: "/logos/getabite-1.png",
    href: null,
    color: "#1A1A1A",
    status: "closed",
  },
  {
    id: "the",
    name: "THE",
    description:
      "Verified reviews scored across seven questions, with proof for every one.",
    platform: "WEB",
    logo: "/logos/the.png",
    href: null,
    color: "#FF403F",
    status: "closed",
  },
];
