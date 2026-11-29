import type { Entry } from "./types";

/**
 * Everything Emmanuel has done, in one list.
 * Order doesn't matter — pages sort by date. See ./types.ts for the fields.
 */
export const entries: Entry[] = [
  // ───────────────────────────── Work ─────────────────────────────
  {
    slug: "constellation-brands-security-data-analyst",
    kind: "work",
    title: "Security Data Analyst",
    org: "Constellation Brands",
    location: "Hybrid",
    start: "2026-08",
    end: "present",
    summary:
      "Building the KPI frameworks, trackers, and rollout plans behind Global Security’s reporting and operations.",
    highlights: [
      "Built a Global Security KPI and reporting framework in Excel covering investigations, GSOC activity, training, and security operations, standardizing FY27 performance metrics for departmental reporting.",
      "Built an Excel-based security operations tracker spanning camera, access-control, intrusion, and service issues, standardizing ticket, ownership, status, and resolution data for operational monitoring and reporting.",
      "Co-developed an inventory management system tracking 1,100+ equipment units across 50+ storage locations, with checkout/return workflows, reorder thresholds, stock alerts, and automated data-quality checks.",
      "Created a rollout plan and readiness tracker for a planned 10-location Envoy Visitor Management deployment, covering site readiness, training, communications, risks, and pilot success measures.",
    ],
    metrics: [
      { value: "1,100+", label: "equipment units tracked" },
      { value: "50+", label: "storage locations" },
      { value: "10", label: "sites in Envoy rollout" },
    ],
    tags: ["Excel", "KPI Development", "Security Analytics", "Envoy"],
  },
  {
    slug: "kenwood-project-manager",
    kind: "work",
    title: "Project Manager",
    org: "Kenwood University of New York Campus Association, Inc.",
    location: "Remote",
    start: "2026-08",
    end: "present",
    summary:
      "Leading outreach and operations for the 3rd Annual CNY Real Estate Conference.",
    highlights: [
      "Lead student and university outreach for the 3rd Annual CNY Real Estate Conference, meeting the 45-student high school attendance target through targeted recruitment across Upstate New York.",
      "Manage registration and outreach operations using Zeffy and Notion, coordinating participant data, logistics requirements, sponsorship outreach, and weekly project status reporting.",
    ],
    metrics: [{ value: "45", label: "student attendance target met" }],
    tags: ["Project Management", "Notion", "Zeffy", "Outreach"],
  },
  {
    slug: "constellation-brands-data-analyst-intern",
    kind: "work",
    title: "Data Analyst Intern",
    org: "Constellation Brands",
    location: "Rochester, NY",
    start: "2026-05",
    end: "2026-08",
    summary:
      "Moved executive reporting from Looker to Power BI, saving $140k a year, and built an award-winning AI agent.",
    highlights: [
      "Migrated 5 executive dashboards from Looker to Power BI on the Microsoft Fabric pipeline in 6 weeks with live Snowflake connections; handed off to the Direct-to-Consumer (DTC) team for production use, eliminating $140k/year in Looker licensing costs.",
      "Reverse-engineered Looker Explores and LookML into DAX, building a reusable Power BI semantic model that standardizes shared metrics across all migrated reports.",
      "Authored a capability matrix comparing Power BI, Looker, Tableau, and other enterprise BI platforms across AI, governance, integration, and cost criteria to support platform consolidation strategy; adopted by D&A leadership.",
      "Won the Greatest Business Impact Award for PlanogramIQ, an AI agent in Microsoft Copilot Studio that turns the weekly 7-Eleven report into ranked SKU-gap actions.",
    ],
    metrics: [
      { value: "$140k/yr", label: "licensing costs eliminated" },
      { value: "5", label: "executive dashboards migrated" },
      { value: "6 weeks", label: "end-to-end migration" },
    ],
    tags: ["Power BI", "DAX", "Microsoft Fabric", "Snowflake", "Looker", "Copilot Studio"],
    links: [{ label: "PlanogramIQ", href: "/archive/planogramiq" }],
  },
  {
    slug: "jackal-tech-software-engineer-intern",
    kind: "work",
    title: "Software Engineer Intern",
    org: "Jackal Tech Ltd",
    location: "Remote",
    start: "2025-05",
    end: "2025-08",
    summary:
      "Contributed to a full-stack product using agile methods, from code reviews to backend infrastructure.",
    highlights: [
      "Contributed to a full-stack development project using agile methodologies.",
      "Participated in code reviews and collaborated with senior engineers on scalable product development and API design.",
      "Supported CI/CD setup and version control workflows, and assisted in building core backend infrastructure including authentication and middleware.",
    ],
    tags: ["Full-stack", "APIs", "CI/CD", "Agile"],
  },
  {
    slug: "revresearch-data-collection-specialist",
    kind: "work",
    title: "Data Collection Specialist",
    org: "RevResearch",
    location: "Fort Lauderdale, FL",
    start: "2025-01",
    summary:
      "Captured HRV and EEG data at a live event and delivered cleaned datasets to UCSD researchers.",
    highlights: [
      "Deployed and managed physiological data collection devices (CGX Patch, HeartMath Emwave2) to capture HRV and EEG data across multiple subjects at a live event.",
      "Cataloged and organized datasets in Excel, partnering with UCSD researchers to deliver cleaned datasets.",
    ],
    tags: ["Research", "Data Collection", "Excel"],
  },
  {
    slug: "oncall-front-end-engineer",
    kind: "work",
    title: "Front-End Engineer",
    org: "OnCall",
    location: "Rochester, NY",
    start: "2024-05",
    end: "2024-08",
    summary:
      "Built the landing page and validated the product for a healthcare staffing startup that won the Ramsey Family Innovation Award.",
    highlights: [
      "Conducted market research to validate solutions for nursing shortages.",
      "Led development of the landing page using React and Tailwind CSS.",
      "Proposed and implemented enhancements based on user feedback.",
    ],
    tags: ["React", "Tailwind CSS", "Startup", "Healthcare"],
    links: [{ label: "The OnCall story", href: "/archive/oncall" }],
  },

  // ─────────────────────────── Projects ───────────────────────────
  {
    slug: "charter",
    kind: "project",
    title: "Charter",
    org: "Solo project",
    role: "Builder",
    start: "2026-04",
    end: "present",
    summary:
      "A scenario-based project management training platform with branching simulations and interactive tool labs.",
    highlights: [
      "Solo-built and deployed a scenario-based training platform (Next.js 15, TypeScript, Postgres/Neon) serving 67 sourced lessons, 13 branching simulator chapters across 5 industries, and 8 interactive tool labs.",
      "Engineered a parametric content-generation system expanding 13 seed scenarios into about 5,000 reproducible variants, with multi-provider LLM routing, caching, and rate limiting.",
    ],
    metrics: [
      { value: "67", label: "sourced lessons" },
      { value: "13", label: "branching simulator chapters" },
      { value: "~5,000", label: "scenario variants" },
    ],
    tags: ["Next.js", "TypeScript", "Postgres", "LLMs"],
    links: [{ label: "chartersim.com", href: "https://chartersim.com" }],
    featured: true,
  },
  {
    slug: "planogramiq",
    kind: "project",
    title: "PlanogramIQ",
    org: "Constellation Brands",
    role: "Builder",
    start: "2026-08",
    summary:
      "An AI agent that reads the weekly 7-Eleven report across 9 states and returns ranked SKU-gap actions in seconds.",
    highlights: [
      "Built in Microsoft Copilot Studio during my Data Analyst internship.",
      "Reads the weekly 7-Eleven report across 9 states and returns ranked SKU-gap actions in seconds.",
      "Zero hallucinations in testing.",
      "Business case projected $50M–$100M in first-year net sales.",
      "Won the Greatest Business Impact Award.",
    ],
    metrics: [
      { value: "$50M–$100M", label: "projected first-year net sales" },
      { value: "9", label: "states covered" },
      { value: "0", label: "hallucinations in testing" },
    ],
    tags: ["Copilot Studio", "AI Agents", "Retail Analytics"],
    featured: true,
  },
  {
    slug: "briefd",
    kind: "project",
    title: "brief’d",
    role: "Builder",
    start: "2026-01",
    summary:
      "An AI-powered company research hub that turns news, culture signals, and leadership profiles into interview prep.",
    body: `## Overview

brief'd is a company research tool built for job seekers who want to walk into interviews prepared. Instead of spending hours across LinkedIn, Glassdoor, Reddit, and Google News, brief'd pulls it all together in one place and uses Claude to synthesize it into clear, actionable intelligence.

## What it does

- Aggregates real-time data from RSS feeds, Reddit, LinkedIn, and Glassdoor
- Synthesizes everything via the Anthropic API into a readable brief
- In-dashboard AI chat with full company context loaded
- PDF export via Puppeteer
- Rate limiting middleware to prevent abuse

## Stack

React · Node.js · Express · Anthropic API · Tailwind CSS · Railway · Vercel
`,
    tags: ["React", "Node.js", "Express", "AI", "Tailwind CSS"],
    links: [{ label: "Source code", href: "https://github.com/ceogyamfi/briefd" }],
    image: "/briefd.png",
  },
  {
    slug: "aurae",
    kind: "project",
    title: "Aurae",
    role: "Builder",
    start: "2025-06",
    summary:
      "A full-stack e-commerce app with product browsing, cart management, and end-to-end Stripe checkout.",
    body: `## Overview

Aurae is a modern e-commerce experience built from scratch. The focus was on crafting a polished, animated storefront with a real payment flow and a solid backend.

## Features

- Product browsing with real-time inventory via Supabase
- Cart management with Zustand for global state
- End-to-end Stripe checkout with order confirmation
- Animated UI with Framer Motion and a particle background hero section
- Protected routes and an admin panel
- Supabase for database, auth, and real-time data

## Stack

React (TypeScript) · Supabase · Stripe · Tailwind CSS · Framer Motion · Zustand
`,
    tags: ["React", "TypeScript", "Supabase", "Stripe"],
    links: [{ label: "Source code", href: "https://github.com/ceogyamfi/aurae" }],
    image: "/aurae.png",
  },
  {
    slug: "alin",
    kind: "project",
    title: "ALIN",
    role: "Builder",
    start: "2025-01",
    summary:
      "A Flutter mobile app powered by the Gemini API — an AI conversational assistant with a clean, minimal interface.",
    body: `## Overview

ALIN is a Flutter-based mobile AI assistant that integrates Google's Gemini API for natural language conversations. Built as an exploration of cross-platform mobile development and AI integration.

## Features

- Real-time AI chat powered by the Gemini API
- Clean, minimal Flutter UI
- Cross-platform (iOS & Android)
- Stateful conversation management

## Stack

Flutter · Dart · Google Gemini API
`,
    tags: ["Flutter", "Dart", "Gemini", "Mobile"],
    links: [{ label: "Source code", href: "https://github.com/ceogyamfi/ALIN" }],
  },
  {
    slug: "oncall",
    kind: "project",
    title: "OnCall",
    role: "Front-End Engineer & market research",
    start: "2024-05",
    summary:
      "A healthcare staffing platform tackling nursing shortages — first-ever winners of the RIT Ramsey Family Innovation Award.",
    body: `## Overview

OnCall was built during the RIT Business Accelerator Program to tackle a real problem: nursing shortages and the inefficiency of healthcare staffing. The platform connects healthcare facilities with available nursing staff in real time.

## Awards

Our team were the **first-ever winners** of the [RIT – Ramsey Family Innovation Award](https://sarahramseystrong.org/rit-ramsey-family-innovation-award/) — given to the team with the most promising and innovative venture in the cohort.

## Press

This project was featured in [RIT News](https://www.rit.edu/news/rit-students-build-platform-revolutionize-healthcare-staffing) for its potential impact on healthcare staffing.

## Cohort Demo Day

The demo above is our pitch at the cohort showcase (our segment starts at 1:04:20).

## My role

- Conducted market research to validate solutions for nursing shortages
- Led development of the landing page using React and Tailwind CSS
- Proposed and implemented enhancements based on user feedback
`,
    tags: ["React", "Tailwind CSS", "Healthcare", "Startup"],
    links: [{ label: "Live site", href: "https://oncall.health/OnCall" }],
    image: "/oncalllanding.png",
    video: "https://www.youtube.com/watch?v=LbvdiUrGbg0&t=3860",
  },

  // ──────────────────────── Film & creative ───────────────────────
  {
    slug: "short-film",
    kind: "film",
    title: "Short film",
    role: "Actor",
    summary:
      "Stepped in front of the camera as an actor in a short film. Title, trailer, and stills coming soon.",
    status: "Details coming soon",
    tags: ["Acting", "Film"],
    featured: true,
  },

  // ───────────────────── Awards & recognition ─────────────────────
  {
    slug: "greatest-business-impact-award",
    kind: "award",
    title: "Greatest Business Impact Award",
    org: "Constellation Brands",
    start: "2026-08",
    summary:
      "Awarded for PlanogramIQ, an AI agent projected to drive $50M–$100M in first-year net sales.",
    links: [{ label: "PlanogramIQ", href: "/archive/planogramiq" }],
    featured: true,
  },
  {
    slug: "deans-list-fall-2025",
    kind: "award",
    title: "Dean’s List — Fall 2025",
    org: "Rochester Institute of Technology",
    start: "2025-12",
    summary: "Recognized for academic excellence.",
  },
  {
    slug: "ramsey-family-innovation-award",
    kind: "award",
    title: "RIT – Ramsey Family Innovation Award",
    org: "RIT Business Accelerator Program",
    start: "2024",
    summary:
      "First-ever winners, awarded to the most promising and innovative venture in the cohort — for OnCall.",
    links: [
      {
        label: "About the award",
        href: "https://sarahramseystrong.org/rit-ramsey-family-innovation-award/",
      },
      { label: "OnCall", href: "/archive/oncall" },
    ],
    featured: true,
  },
  {
    slug: "mcnair-scholars",
    kind: "award",
    title: "McNair Scholars",
    org: "Rochester Institute of Technology",
    summary: "Selected for the McNair Scholars Program.",
  },
  {
    slug: "last-mile-education-fund",
    kind: "award",
    title: "The Last Mile Education Fund",
    org: "Last Mile Education Fund",
    summary: "Awarded support from The Last Mile Education Fund.",
  },
  {
    slug: "bernard-kozel-startup-program",
    kind: "award",
    title: "Bernard Kozel StartUp Program",
    org: "Rochester Institute of Technology",
    summary: "Selected for the Bernard Kozel StartUp Program.",
  },
  {
    slug: "rit-presidential-scholarship",
    kind: "award",
    title: "RIT Presidential Scholarship",
    org: "Rochester Institute of Technology",
    start: "2022",
    summary: "Merit scholarship awarded by RIT.",
  },
  {
    slug: "davis-scholarship",
    kind: "award",
    title: "Davis Scholarship",
    org: "Rochester Institute of Technology",
    start: "2022",
    summary: "Scholarship awarded at RIT.",
  },
  {
    slug: "bridge-foundation-scholarship",
    kind: "award",
    title: "Bridge Foundation Scholarship",
    org: "Rochester Institute of Technology",
    start: "2022",
    summary: "Scholarship awarded at RIT.",
  },

  // ───────────────────────────── Press ────────────────────────────
  {
    slug: "rit-news-oncall",
    kind: "press",
    title: "RIT students build platform to revolutionize healthcare staffing",
    org: "RIT News",
    start: "2024",
    summary: "Feature on OnCall and its potential impact on healthcare staffing.",
    links: [
      {
        label: "Read the article",
        href: "https://www.rit.edu/news/rit-students-build-platform-revolutionize-healthcare-staffing",
      },
    ],
  },
  {
    slug: "aes-summer-experience-2025",
    kind: "press",
    title: "AES Summer Experience 2025",
    org: "RIT AES Newsletter",
    start: "2025-09",
    summary: "Featured in coverage of RIT’s AES Summer Experience program.",
    links: [
      {
        label: "Read the newsletter",
        href: "https://www.rit.edu/aes/newsletter/september-2025/story/aes-summer-experience-2025",
      },
    ],
  },

  // ───────────────────────── Certifications ───────────────────────
  {
    slug: "microsoft-power-bi-data-analyst-associate",
    kind: "certification",
    title: "Power BI Data Analyst Associate",
    org: "Microsoft",
    status: "In progress",
    summary: "Microsoft Certified: Power BI Data Analyst Associate (PL-300).",
  },
  {
    slug: "dale-carnegie",
    kind: "certification",
    title: "Dale Carnegie Training",
    org: "Dale Carnegie",
    summary: "Completed Dale Carnegie training.",
  },

  // ─────────────────────────── Involvement ────────────────────────
  {
    slug: "resident-advisor",
    kind: "involvement",
    group: "campus",
    title: "Resident Advisor",
    org: "Rochester Institute of Technology",
    start: "2026-01",
    end: "2026-05",
    summary:
      "Managed 30 residents, ran monthly check-ins, and partnered with other RAs on community events.",
  },
  {
    slug: "ddi-summer-experience-peer-advisor",
    kind: "involvement",
    group: "campus",
    title: "DDI Summer Experience Peer Advisor",
    org: "Rochester Institute of Technology",
    start: "2025-06",
    end: "2025-08",
    summary:
      "Selected to support RIT’s AES Summer Experience, a readiness program for incoming first-year students.",
  },
  {
    slug: "global-office-assistant",
    kind: "involvement",
    group: "campus",
    title: "Global Office Assistant",
    org: "Rochester Institute of Technology",
    start: "2024-08",
    end: "2026-05",
    summary:
      "First point of contact for international students and visitors — customer service, phone, and email.",
  },
  {
    slug: "foodshare-assistant",
    kind: "involvement",
    group: "campus",
    title: "FoodShare Assistant",
    org: "Rochester Institute of Technology",
    start: "2024-05",
    end: "2026-05",
    summary:
      "Welcomed and assisted students at RIT FoodShare, liaising between students and staff.",
  },
  {
    slug: "rit-365-facilitator",
    kind: "involvement",
    group: "campus",
    title: "RIT 365 Facilitator",
    org: "Rochester Institute of Technology",
    start: "2023-08",
    end: "2025-12",
    summary:
      "Supported RIT’s first-year experience course on transition, personal development, and academic success for 2.5 years.",
  },
  {
    slug: "student-notetaker",
    kind: "involvement",
    group: "campus",
    title: "Student Notetaker",
    org: "Rochester Institute of Technology",
    start: "2022-12",
    end: "2024-12",
    summary: "Provided accurate notes to support classmates across multiple semesters and courses.",
  },
  {
    slug: "rit-ai-club-director-of-marketing",
    kind: "involvement",
    group: "leadership",
    title: "Director of Marketing",
    org: "RIT AI Club",
    start: "2025-04",
    end: "2025-06",
    summary:
      "Ran marketing for club events and workshops, designed promotional materials, and built partnerships with other clubs.",
  },
  {
    slug: "sois-advisory-board",
    kind: "involvement",
    group: "leadership",
    title: "Student Advisory Board",
    org: "RIT School of Individualized Studies",
    summary: "Member of the SOIS Student Advisory Board.",
  },
  {
    slug: "nsbe",
    kind: "involvement",
    group: "organization",
    title: "National Society of Black Engineers",
    org: "NSBE",
    summary: "Member of the National Society of Black Engineers.",
  },
  {
    slug: "colorstack",
    kind: "involvement",
    group: "organization",
    title: "ColorStack",
    org: "ColorStack",
    summary: "Member of ColorStack, a community for Black and Latinx computing students.",
  },
  {
    slug: "codepath",
    kind: "involvement",
    group: "organization",
    title: "CodePath",
    org: "CodePath",
    summary: "Member of CodePath.",
  },
  {
    slug: "rit-club-rugby",
    kind: "involvement",
    group: "organization",
    title: "RIT Club Rugby",
    org: "Rochester Institute of Technology",
    summary: "Played for RIT Club Rugby.",
  },
];
