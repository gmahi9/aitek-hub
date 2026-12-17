import type { HubApp } from "../core/types";

/**
 * Hub catalog. Append an entry to publish a tool.
 * `icon` is a key from the icon set; an unknown key uses a generic mark.
 * `status: "coming-soon"` keeps the tool on the shelf without launch actions.
 */
export const apps: readonly HubApp[] = [
  {
    name: "Office",
    slug: "office",
    url: "https://office-69p.pages.dev",
    description: "Sheets and docs for daily work.",
    category: "Productivity",
    icon: "sheets",
    status: "live",
  },
  {
    name: "Clean Paste",
    slug: "clean-paste",
    url: "",
    description: "Paste text without hidden formatting.",
    category: "Productivity",
    icon: "clipboard",
    status: "coming-soon",
  },
  {
    name: "Sunny Steps",
    slug: "sunny-steps",
    url: "https://aitek-elementary.pages.dev",
    description: "Elementary prep, one step at a time.",
    category: "Learning",
    icon: "steps",
    status: "live",
  },
  {
    name: "Career Finder",
    slug: "career-finder",
    url: "https://aitek-career.pages.dev",
    description: "Roles that fit your skills.",
    category: "Careers",
    icon: "compass",
    status: "live",
  },
  {
    name: "Resume Match",
    slug: "resume-match",
    url: "https://aitek-resume.pages.dev",
    description: "Compare a resume with a role.",
    category: "Careers",
    icon: "resume",
    status: "live",
  },
  {
    name: "Interview Room",
    slug: "interview-room",
    url: "https://aitek-interview.pages.dev",
    description: "Practice interviews out loud.",
    category: "Careers",
    icon: "interview",
    status: "live",
  },
  {
    name: "Dev Toolbox",
    slug: "dev-toolbox",
    url: "https://aitek-dev-toolbox.pages.dev",
    description: "Small utilities for builders.",
    category: "Developer",
    icon: "toolbox",
    status: "live",
  },
  {
    name: "EvalLab",
    slug: "evallab",
    url: "https://aitek-evallab.pages.dev",
    description: "Compare LLM models and prompts on quality, latency, and cost.",
    category: "Developer",
    icon: "toolbox",
    status: "live",
  },
  {
    name: "AI TEK Immigration Tracker",
    slug: "immigration-tracker",
    url: "https://immitrack.aiteksolutions.net",
    description:
      "Track USCIS case status, 10-year Visa Bulletin trends, processing times and your immigration journey. Guest mode and hourly alerts.",
    category: "Other",
    icon: "compass",
    status: "live",
  },
];
