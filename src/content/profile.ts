export const profile = {
  name: "Emmanuel Boakye",
  firstName: "Emmanuel",
  role: "Data Analyst",
  headshot: "/headshot.jpg",
  /** Floating pill on the hero photo. */
  status: "Security Data Analyst at Constellation Brands",
  /** Small mono label above the hero heading. */
  eyebrow: "Data · Product · Storytelling",
  /** Two-tone hero heading: first line dark, second line grey. */
  headline: ["Emmanuel Boakye.", "I turn data into decisions."] as const,
  intro:
    "I’m a data analyst at Constellation Brands. I build dashboards, data models, and AI tools that help teams make better calls — and along the way I’ve shipped products, won awards, and acted in a short film.",
  metaDescription:
    "Emmanuel Boakye — data analyst, builder, and storyteller. Experience, projects, awards, film, and everything in between.",
  location: "Open to relocation",
  /** The entry spotlighted under the hero, with a grey second line for its heading. */
  featured: { slug: "planogramiq", tagline: "An AI agent for retail." },
  /** Printable résumé generated from the content in this folder. */
  resumeUrl: "/resume",
  /** Summary paragraph at the top of the résumé. */
  summary:
    "Data Analyst with experience building BI, reporting, automation, and operational tracking solutions across enterprise environments. Skilled in SQL, Power BI, Python, Excel, and Microsoft Fabric, with experience translating business requirements into scalable dashboards, data models, KPIs, and decision-support tools.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gyamfiboakye/" },
    { label: "GitHub", href: "https://github.com/ceogyamfi" },
  ],
  about: [
    "I’m a data analyst who loves the intersection of technology, business, and people. I care about turning messy data into clear decisions, and turning ideas into working products.",
    "Most of my work lives in SQL, Power BI, Python, and Excel — building KPI frameworks, semantic models, and tools that teams actually use. At Constellation Brands I migrated executive dashboards to Power BI and built PlanogramIQ, an AI agent that won the Greatest Business Impact Award.",
    "I wouldn’t call myself a traditional software engineer. I build because it’s the fastest way to bring an idea to life — the code is a means to an end, and that end is usually something meaningful. Outside of data, I’ve acted in a short film, played club rugby, and spent years supporting students across RIT’s campus.",
  ],
  education: {
    school: "Rochester Institute of Technology",
    degree: "B.S. Management Information Systems",
    detail: "Psychology Immersion",
    graduated: "May 2026",
    location: "Rochester, NY",
    coursework: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Web Engineering",
      "Applied Entrepreneurship",
      "Statistics",
    ],
  },
  skills: [
    {
      label: "Analytics & BI",
      items: [
        "SQL",
        "Power BI",
        "Excel",
        "DAX",
        "Microsoft Fabric",
        "Snowflake",
        "Looker",
        "Data Modeling",
        "Semantic Modeling",
        "KPI Development",
        "Dashboarding",
      ],
    },
    {
      label: "Programming & Automation",
      items: [
        "Python",
        "JavaScript",
        "Node.js",
        "Power Automate",
        "Office Scripts",
        "Copilot Studio",
        "Git / GitHub",
      ],
    },
    {
      label: "Security & Operations",
      items: [
        "Security Analytics",
        "Physical Access Management",
        "Envoy Visitor Management",
        "Security Metrics",
        "SOP Development",
        "Project Tracking",
      ],
    },
  ],
  interests: [
    "Data Analytics",
    "Healthcare Technology",
    "Entrepreneurship",
    "Product Development",
    "AI & Automation",
    "Film & Acting",
  ],
};
