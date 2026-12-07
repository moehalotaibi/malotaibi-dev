// Single source of truth for page content.
// Copy is taken VERBATIM from the previous portfolio (malotaibi.dev /
// github.com/moehalotaibi/malotaibi-dev) — do not reword without asking Moe.

export type Accent =
  | "violet"
  | "amber"
  | "cyan"
  | "green"
  | "pink"
  | "blue"
  | "cream";

/** A run of text, optionally accent-colored. Used for multi-color sentences. */
export type Segment = {
  text: string;
  accent?: Accent;
  /** Hero tagline only: a one-line brief that pops up when the word is clicked. */
  brief?: string;
};

export const site = {
  name: "moe.",
  fullName: "Mohammed Al-Otaibi",
  role: "UX Designer/Front-End Dev",
  location: "Riyadh, Saudi Arabia",
  email: "moe.halotaibi@gmail.com",
  phone: "+966 553 012 825",
  url: "https://www.malotaibi.dev",
  bio: "Creating with code. Small details matter.",
  cv: "https://drive.google.com/file/d/1di3SlRDPiwd1zbMFIFk85PaMRh0UmmZ1/view?usp=sharing",
} as const;

// ---------------------------------------------------------------- hero

export type HeroLine = {
  text: string;
  accent: Accent;
  gradient?: boolean;
};

export type Annotation = {
  /**
   * comment — sans "//" note, wraps to two lines;
   * status  — bordered pill with a colored dot;
   * cursor  — Figma-style cursor with a colored name tag, drifts in a circle.
   */
  kind: "comment" | "status" | "cursor";
  text: string;
  accent?: Accent;
  /** Absolute positioning classes, applied on lg+ screens only. */
  className: string;
};

export const hero = {
  greeting: "Hello, I'm Mohammed",
  // Job title verbatim: "UX Designer/Front-End Dev"
  lines: [
    { text: "UX", accent: "violet", gradient: true },
    { text: "Designer", accent: "amber", gradient: true },
    { text: "& Front-End", accent: "cream" },
    { text: "Dev", accent: "cyan" },
  ] as HeroLine[],
  // The old site's flip sentences, joined: ui/ux designer · visual design · ux research
  // Each accent word is a button: click it and a Figma comment tag pops up
  // with the brief (same chrome as the "click me" toy). Briefs name real
  // work only.
  tagline: [
    {
      text: "ui/ux designer",
      accent: "violet",
      brief:
        "Flows, wireframes, prototypes and design systems, from the first interview to the handoff file. Birr and Sadu, end to end.",
    },
    { text: ", " },
    {
      text: "visual design",
      accent: "amber",
      brief:
        "Brand identity, motion and visual storytelling across the Adobe suite. Grid Nova and Agile Advice carry it.",
    },
    { text: " and " },
    {
      text: "ux research",
      accent: "cyan",
      brief:
        "Interviews, usability tests, competitive audits and SUS scores. Birr was built on two households and five testers.",
    },
    { text: ". Designing and building user-centered digital interfaces." },
  ] as Segment[],
  // Layout copied from the reference hero: cursor cluster hanging off the
  // greeting chip, comment at the top-right edge, status chip beside line 3,
  // name tag overlapping line 4, comment + cursor stacked at bottom-left.
  annotations: [
    {
      kind: "cursor",
      text: "Design",
      accent: "pink",
      // Moe's placement (2026-11-18): right of "UX", its cursor pointing at
      // the end of the Riyadh note, the pill hanging in the gap above
      // "Designer". Anchored to the note (64% / 2%) plus a fixed offset,
      // because the note keeps its size while the headline scales.
      className: "left-[calc(64%+4.4rem)] top-[calc(2%+1.75rem)]",
    },
    {
      kind: "comment",
      text: "// Based in Riyadh, Saudi Arabia",
      className: "left-[64%] top-[2%] w-[16ch] text-left",
    },
    {
      kind: "status",
      text: "Let's Connect",
      accent: "green",
      className: "-right-8 top-[88%] xl:-right-12",
    },
    {
      kind: "cursor",
      text: "Code",
      accent: "blue",
      // Pill overlaps the bottom-left of Dev's "D" (Figma cursors sit ON
      // the canvas): ~8px vertical overlap at 1024, ~13px from xl up,
      // measured against the glyph ink (cap top/baseline) — never more
      // than a third of the glyph height, clear of tagline and type-test.
      className: "left-[26%] top-[85%] xl:top-[86%]",
    },
    {
      kind: "cursor",
      text: "moe.",
      accent: "violet",
      className: "-right-2 top-[71%]",
    },
  ] as Annotation[],
} as const;

// ------------------------------------------------------- divider band

export const divider = {
  label: "// Design, Code, Ship",
} as const;

export type Social = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "figma";
};

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/moehalotaibi", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammed--alotaibi/",
    icon: "linkedin",
  },
];

// --------------------------------------------------------------- intro
// Verbatim from the old site's About section.

export const intro = {
  lead: "UX Designer with hands-on experience in designing and building user-centered digital interfaces.",
  accentTitle: ["UX Designer", "Front-End Dev"],
  body: "Strong ability to translate UX research, wireframes, and prototypes into responsive and accessible front-end experiences. Experienced in working on enterprise and government digital platforms, with a solid foundation in design thinking, usability, and modern UI development.",
  aside:
    "Combined my UX design background with front-end engineering for a fast, minimalist experience.",
  // Shown as a quick fact on the profile card, beside the current role,
  // the location and the NN/g certificate (those three are read from
  // roles, site and about). Keep it true today.
  languages: "Arabic · English",
  // Certificates named on the profile card, in Moe's order (2026-11-18),
  // each with a small logo. `issuer` must match an entry in
  // `certifications` below: the link and full title come from there.
  // NN/g uses his own badge image; the others use simple-icons glyphs.
  certified: [
    {
      issuer: "Nielsen Norman Group",
      label: "NN/g",
      image: "/work/logos/nng-ux-certified.png",
    },
    { issuer: "Google", label: "Google", brand: "google" },
    { issuer: "Udacity", label: "Udacity", brand: "udacity" },
    { issuer: "Meta", label: "Meta", brand: "meta" },
  ],
} as const;

// -------------------------------------------------------- capabilities
// About page "I can help you with" — bodies verbatim from experience bullets.

export type Capability = {
  index: string;
  title: string;
  body: string;
  accent: Accent;
};

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "UI/UX Design",
    accent: "violet",
    body: "Leading the end-to-end UX design process for digital products and client-facing platforms.",
  },
  {
    index: "02",
    title: "Prototyping",
    accent: "cyan",
    body: "Creating wireframes, prototypes, and high-fidelity designs to deliver seamless user experiences.",
  },
  {
    index: "03",
    title: "User Research",
    accent: "amber",
    body: "Conducting user research and usability testing to continuously improve product design.",
  },
  {
    index: "04",
    title: "Front-End Dev",
    accent: "green",
    body: "Developing reusable, accessible UI components with TypeScript and Tailwind CSS.",
  },
];

// ------------------------------------------------------------ services
// Home "What you get" cards — same real capabilities, outcome-framed order.

export type Service = {
  title: string;
  body: string;
  accent: Accent;
  icon: "pen" | "stack" | "code" | "globe" | "user";
};

export const services: Service[] = [
  {
    title: "UI/UX Design",
    body: "Leading the end-to-end UX design process for digital products and client-facing platforms.",
    accent: "violet",
    icon: "pen",
  },
  {
    title: "Prototyping",
    body: "Creating wireframes, prototypes, and high-fidelity designs to deliver seamless user experiences.",
    accent: "cyan",
    icon: "stack",
  },
  {
    title: "User Research",
    body: "Conducting user research and usability testing to continuously improve product design.",
    accent: "amber",
    icon: "user",
  },
  {
    title: "Front-End Dev",
    body: "Developing reusable, accessible UI components with TypeScript and Tailwind CSS.",
    accent: "green",
    icon: "code",
  },
];

// -------------------------------------------------- experience & skills

export type SkillRow = {
  index: string;
  word: string;
  accent: Accent;
  body: string;
  tags: string[];
};

export const skills: SkillRow[] = [
  {
    index: "01",
    word: "UI/UX Design",
    accent: "violet",
    body: "Strong ability to translate UX research, wireframes, and prototypes into responsive and accessible front-end experiences.",
    tags: ["Figma", "Framer", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    index: "02",
    word: "Visual Design",
    accent: "amber",
    body: "Brand identity, motion graphics, and visual storytelling across the Adobe suite.",
    tags: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro", "InDesign"],
  },
  {
    index: "03",
    word: "UX Research",
    accent: "cyan",
    body: "Conducted user research, competitive analysis, and created user personas to guide design decisions.",
    tags: ["UX Research", "User Personas", "Usability Testing", "Information Architecture", "Design Thinking"],
  },
  {
    index: "04",
    word: "Front-End Dev",
    accent: "green",
    body: "Developed reusable, accessible UI components with TypeScript and Tailwind CSS.",
    tags: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
];

// -------------------------------------------------------- case studies
// The old site's featured UX projects — descriptions verbatim.

export type Stat = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  /** Pill tag, top-left of the card. */
  tag: string;
  title: string;
  /** 1–2 line description under the title — verbatim from the old site. */
  description: string;
  /** Big accent metric, top-right of the card. */
  heroStat: Stat;
  /** Three small stats in the card body. */
  stats: Stat[];
  meta: { role: string; platform: string; duration: string };
  accent: Accent;
  /** External link, when the project is live. */
  link?: string;
  /**
   * Picture for the study's card (home page and /case-studies). A 16:9
   * cover fills the card's frame without cropping. Diwan, Sadu and Birr use
   * their covers on Moe's word (2026-12-08): screens from inside the study
   * were cut off by the frame. `fit: "contain"` centres a logo on `bg`.
   */
  cover?: { src: string; alt: string; fit?: "contain"; bg?: string };
};

// Real work only: Moe's Udacity capstone + nanodegree portfolio projects.
export const caseStudies: CaseStudy[] = [
  {
    // Real work: the internal app Moe designed and built for Agile Advice.
    // Copy is verbatim from his own case-study page (Desktop/Diwan-case-study,
    // 2026-11-18); the long form lives in lib/case-study-diwan.ts. Newest
    // work leads the list. The five numbers are the page's own.
    slug: "diwan",
    tag: "Case Study · Product Design · 2026",
    title: "Diwan",
    description:
      "An internal app I designed for Agile Advice to manage projects, clients, payments, leave and HR. It runs on the Mac and the iPhone, in English and Arabic.",
    heroStat: { value: "72", label: "Desktop screens" },
    stats: [
      { value: "76", label: "iPhone screens" },
      { value: "6", label: "Roles, plus a view for clients" },
      { value: "2", label: "Languages, English and Arabic" },
      { value: "2", label: "Working apps, Mac and iPhone" },
    ],
    // Short forms for the index card; the detail page shows the full
    // five-field strip from lib/case-study-diwan.ts.
    meta: {
      role: "Product designer",
      platform: "macOS and iOS, plus a client portal",
      duration: "October to November 2026",
    },
    accent: "blue",
    link: "https://www.figma.com/design/k7VaZFKuYogds7pgZqx1j6/Agile-Advice-%E2%80%94-Company-Dashboard?node-id=9-643&t=efmu6scq9z5ymXhC-1",
    cover: {
      src: "/work/diwan/cover.jpg",
      alt: "Diwan cover: the Home screen on a Mac next to the iPhone app",
    },
  },
  {
    // Self-initiated concept — content verbatim from Moe's brief
    // (Desktop/SNB, reimagined.md, now titled "Meet Sadu"). Second, under
    // Diwan. Sadu is an e-wallet concept, not affiliated with any bank.
    slug: "sadu",
    tag: "UX Case Study · E-wallet Concept",
    title: "Meet Sadu",
    description:
      "Sadu is an e-wallet concept for Saudi Arabia, designed around Nafath, sarie and SADAD: 59 screens in English and Arabic, a design system, and a clickable prototype.",
    heroStat: { value: "59", label: "Screens, English and Arabic" },
    stats: [
      { value: "12", label: "Flows" },
      { value: "199", label: "Prototype links" },
      { value: "10", label: "Arabic screens" },
    ],
    meta: {
      role: "Product designer, solo concept",
      platform: "iOS · English and Arabic",
      duration: "September 2026",
    },
    accent: "amber",
    link: "https://www.figma.com/design/HD1IveeApm8xkEzwEN0qbo/Sadu?node-id=21-837&t=WjLZXEQcpNqHzDBX-1",
    cover: {
      src: "/work/sadu/hero-mockup.jpg",
      alt: "Meet Sadu: the study's cover, with three screens of the wallet",
    },
  },
  {
    // Self-initiated concept project — content verbatim from Moe's own
    // case study (birr-case-study.md).
    slug: "birr",
    tag: "UX Case Study · Family Health",
    title: "Birr: Medication Companion",
    description:
      "Adult children in Saudi Arabia manage a parent's chronic medications, often four to eight drugs from several doctors, with a WhatsApp group and memory.",
    heroStat: { value: "84", label: "System Usability Scale (n = 5)" },
    stats: [
      { value: "2", label: "Households, both sides" },
      { value: "21", label: "Screens per language" },
      { value: "2", label: "Modes, one source of truth" },
    ],
    meta: {
      role: "Product design · Research · Design system · Solo",
      platform: "iOS · Figma",
      duration: "September 2026 · Concept",
    },
    accent: "green",
    link: "https://www.figma.com/design/qMB0T3uEgax2PXYJuZ3BGy/Birr-app-project?node-id=25-152&t=PL5gHRs6OOKjQHzx-1",
    cover: {
      src: "/work/birr-cover.jpg",
      alt: "Birr cover: three screens of the app beside its Arabic name",
    },
  },
  {
    // Real project — Udacity research project, content from his research
    // plan, UX research report, and design-iteration documents.
    slug: "learning-app-onboarding",
    tag: "UX Case Study · Research & Iteration",
    title: "Mobile Learning App: Onboarding Redesign",
    description:
      "Understanding why users drop off during the onboarding of a mobile learning app, then redesigning the flow around the findings, from five steps to two.",
    heroStat: { value: "5 → 2", label: "Onboarding steps" },
    stats: [
      { value: "6", label: "User interviews" },
      { value: "42", label: "Survey responses" },
      { value: "67%", label: "Cited “too many steps”" },
    ],
    meta: { role: "UX Researcher & Designer", platform: "Mobile · Figma, Miro", duration: "2026" },
    accent: "violet",
    cover: {
      src: "/work/udacity/onboarding-iteration.png",
      alt: "Before and after: the onboarding redesign",
    },
  },
  {
    slug: "ux-nanodegree",
    tag: "UX Case Study · Udacity Nanodegree",
    title: "UX Nanodegree: Capstone & Portfolio Projects",
    description:
      "End-to-end UX case studies completed as part of the Udacity User Experience Nanodegree Program.",
    heroStat: { value: "E2E", label: "UX case studies" },
    stats: [
      { value: "Research", label: "Personas & competitive analysis" },
      { value: "Flows", label: "Wireframes & prototypes" },
      { value: "Testing", label: "Usability iterations" },
    ],
    meta: { role: "UX Research & Design", platform: "Figma", duration: "2026" },
    accent: "amber",
    cover: {
      src: "/work/udacity-logo.png",
      alt: "Udacity logo",
      fit: "contain",
      // The logo file's own blue, so the square mark sits on a full tile.
      bg: "rgb(32 21 255)",
    },
    link: "https://drive.google.com/drive/folders/1kP5qEUUyCiyBTZKctVDlDMYdwTLuYzzu?usp=sharing",
  },
];

// ------------------------------------------------------------ projects
// The old site's dev/other projects — descriptions verbatim, bullets intact.

export type Project = {
  title: string;
  year: string;
  category: string;
  stack: string;
  accent: Accent;
  bullets: string[];
  href?: string;
  /** Internal detail page — makes the row's title and shot link through. */
  detailHref?: string;
  /**
   * Gives the project its own page at /projects/[slug] (overview plus the
   * screens in lib/project-shots.ts). Set `detailHref` to the same path.
   */
  slug?: string;
  image?: string;
  imageAlt?: string;
};

export const workIntro =
  "End-to-end UX and product design work, from research to shipped product.";

export const projectsIntro =
  "Featured UX design work: brand identity, product design, and live platforms.";

// UX Projects — the old site's featured work, descriptions verbatim.
// `year` carries the project status word from the old site.
export const projects: Project[] = [
  {
    // Diwan is the product this row used to call "Agile Advice Company OS"
    // (added 2026-10-26 from his Figma file). Renamed when his case study
    // arrived, 2026-11-18: title, cover and the one-line description are his
    // spec (Diwan-case-study/README.md).
    // Status is "Completed" on Moe's word (2026-11-18), like Sadu and Birr.
    // Leads the list (Moe's call).
    title: "Diwan",
    year: "Completed",
    category: "Product Design",
    stack: "Figma, SwiftUI, Xcode, Claude Code",
    accent: "blue",
    bullets: [
      "An internal app I designed and built for Agile Advice, on the Mac and the iPhone, in English and Arabic.",
    ],
    href: "https://www.figma.com/design/k7VaZFKuYogds7pgZqx1j6/Agile-Advice-%E2%80%94-Company-Dashboard?node-id=9-643&t=efmu6scq9z5ymXhC-1",
    detailHref: "/case-studies/diwan",
    image: "/work/diwan/cover.jpg",
    imageAlt: "Diwan cover: the Home screen on a Mac next to the iPhone app",
  },
  {
    // The live company website. Sits right under Diwan (Moe's call,
    // 2026-11-10) so the two Agile Advice rows read together.
    title: "Agile Advice",
    year: "Live",
    category: "Brand Identity",
    stack: "Figma, Logo Design, Web Design",
    accent: "green",
    bullets: [
      "Complete brand identity and website design for Agile Advice, a business services company. Created a cohesive visual language and user-friendly digital experience.",
    ],
    href: "https://www.agileadvice.sa/",
    slug: "agile-advice",
    detailHref: "/projects/agile-advice",
    image: "/work/agile-advice-site.jpg",
    imageAlt:
      "Agile Advice homepage in Arabic: the headline in dark and blue, a world map linking Riyadh to the US, Europe, China, India and Japan, and the blue band that follows",
  },
  {
    // Concept project — also a case study. Replaced the old site's
    // "SNB Mobile · Building" placeholder row; bullets are drawn from Moe's
    // brief (now "Meet Sadu"). Third, under Diwan and Agile Advice.
    title: "Meet Sadu",
    year: "Completed",
    category: "E-wallet Design",
    stack: "Figma, Design Systems, Prototyping, Arabic RTL",
    accent: "amber",
    bullets: [
      "Local rails first: Nafath sign-in, IBAN-first sarie transfers and SADAD bills are the core of the experience, not add-ons.",
      "Money never moves on one tap: review, then slide or tap the handle, then Face ID. Every error says what happened, that no money moved, and what to do next.",
      "Arabic from day one: ten mirrored right-to-left screens built from the same components, with numbers kept left to right and the currency on the left.",
      "One system drives all 59 screens: 16 colour variables named by role, Readex Pro for Latin and Arabic, and components with Direction = RTL variants.",
    ],
    href: "https://www.figma.com/design/HD1IveeApm8xkEzwEN0qbo/Sadu?node-id=21-837&t=WjLZXEQcpNqHzDBX-1",
    detailHref: "/case-studies/sadu",
    image: "/work/sadu-cover.jpg",
    imageAlt:
      "Meet Sadu cover: the title on a Sadu-textured green panel beside the Home, Send money and Transfer sent screens on three phones",
  },
  {
    // Real client work (Moe: "its a real company"). Bullets describe what is
    // in his Figma file (page list, EN/AR heroes, design system, sections).
    // Sits under Meet Sadu by Moe's call. No case study yet.
    title: "Grid Nova",
    year: "Completed",
    category: "Website Design",
    stack: "Figma, Web Design, Design Systems, Arabic RTL",
    accent: "blue",
    bullets: [
      "Website design for Grid Nova Energy, a Saudi company in energy infrastructure, power generation and equipment manufacturing: 13 pages from Home and Services to Projects, Careers and FAQ, plus an Arabic home.",
      "English and Arabic from the same system. The hero, navigation and sections mirror right to left instead of being translated after the fact.",
      "A small design system holds it together: colour tokens, a type ramp, buttons and nav states, and reusable sections like the CEO message, vision band, featured project card and partner marquee.",
    ],
    href: "https://www.figma.com/design/6DTvt2eIU5AQaFlVIl6jGC/grid-nova-website-design-project?node-id=72-1396&t=DCSKQPBL4vFjrqWN-1",
    slug: "grid-nova",
    detailHref: "/projects/grid-nova",
    image: "/work/grid-nova-cover.jpg",
    imageAlt:
      "Grid Nova cover: the Grid Nova Energy wordmark and title beside the website hero in a browser frame, on a deep blue backdrop",
  },
  {
    // Concept project — also a case study. Bullets are drawn from Moe's
    // own case study (birr-case-study.md). Sits under Grid Nova.
    title: "Birr",
    year: "Completed",
    category: "Mobile Design",
    stack: "Figma, UX Research, Design Systems, Arabic RTL",
    accent: "green",
    bullets: [
      "Reminders anchored to prayer times, not the clock. The schedule stores the prayer slot and an offset, and each slot resolves to a real time every day from the device's location.",
      "Parent mode opens from a text-message link, no account needed: one card on screen, 30pt Arabic titles, a 60pt button that says I took it, and it works without internet.",
      "A family circle with attribution. Every dose carries a name, confirmed by herself or confirmed by Mohammed, so the shared status answers “did anyone do it?” and nobody double-doses.",
      "Arabic-first and bilingual (RTL/LTR). Arabic is the design source and the English layout is derived from it: 21 screens per language, explicit mirroring rules, and direction-isolated drug names.",
    ],
    href: "https://www.figma.com/design/qMB0T3uEgax2PXYJuZ3BGy/Birr-app-project?node-id=25-152&t=PL5gHRs6OOKjQHzx-1",
    detailHref: "/case-studies/birr",
    image: "/work/birr-cover.jpg",
    imageAlt:
      "Birr cover: the Parent-mode dose card, the Caregiver Today screen and onboarding on three phones, with the بِرّ wordmark, Arabic UI",
  },
  {
    title: "LABvision Academy",
    year: "Live",
    category: "UI/UX Design",
    stack: "Web Development, EdTech, Arabic RTL",
    accent: "violet",
    bullets: [
      "Arabic e-learning platform for medical laboratory sciences, helping students and professionals prepare for the Saudi laboratory licensing exam (SLLE) with specialized courses, a 200+ question bank, mock exams, and a dedicated lab job board.",
    ],
    href: "https://labvision-academy.vercel.app/",
    slug: "labvision",
    detailHref: "/projects/labvision",
    image: "/work/labvision.jpg",
    imageAlt: "LABvision Academy homepage",
  },
  {
    title: "OSTOUL ELM Product Design",
    year: "Completed",
    category: "Product Design",
    // Moe, 2026-11-18: he did NOT do research or wireframes on OSTOUL.
    // The old site's line claimed both; do not bring them back.
    stack: "Figma, Prototyping, Design Thinking",
    accent: "amber",
    bullets: [
      "Full UI/UX design of Elm's product 'OSTOUL', including interactive prototypes, emphasizing user-centric design.",
    ],
    href: "https://www.figma.com/design/KrMgwhqKHqUAdwn9NqS1ly/Untitled?node-id=0-21311&t=6xInwYovn7QhM64e-1",
    slug: "ostoul",
    detailHref: "/projects/ostoul",
    // Cover is the top of the landing page, exported from his Figma file
    // (2026-11-18). It replaced the dark Figma thumbnail, on his word.
    image: "/work/ostoul-cover.jpg",
    imageAlt:
      "OSTOUL landing page in Arabic: the navigation and the hero, with its headline beside a city traffic illustration",
  },
];

// --------------------------------------------------------- side project
// NYX — personal macOS build, runs locally. No external link exists.
// Bullets are Moe-approved wording — do not reword.

export const sideProjects: Project[] = [
  {
    title: "NYX",
    year: "Daily Driver",
    category: "AI Voice Assistant",
    stack: "Tauri, React, TypeScript, Python, Claude Agent SDK",
    accent: "amber",
    detailHref: "/projects/nyx",
    bullets: [
      "A voice-first personal AI assistant for macOS: wake word, streaming replies, barge-in interruption, and speech recognition that runs fully on-device.",
      "The orb is the status: rest, listening, thinking, and speaking states driven by live audio data, not canned animation.",
      "One tokens file holds every color, font, and radius. The interface's entire personality reskins by editing CSS variables.",
      "Safety as architecture: messages are drafted, never auto-sent, and destructive actions require spoken confirmation.",
    ],
    image: "/work/nyx-canvas.png",
    imageAlt: "NYX HUD: paper theme with the status orb and conversation panel",
  },
];

// --------------------------------------------------------- testimonials
// Verbatim from the old site.

export type Testimonial = {
  quote: string;
  authorName: string;
  authorTagline: string;
  href?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Certificate of Appreciation for Mohammed Mutlaq Al-Otaibi in recognition of his outstanding contributions and efforts during the cooperative training program.",
    authorName: "Fayez Abdullah Al-Harbi",
    authorTagline: "GM of HR Operations @Elm",
    href: "https://www.elm.sa",
  },
];

// ----------------------------------------------------------- tech stack
// The old site's Stack section. Adobe apps have no brand icons available,
// so they live in the About toolkit as text chips instead.

export type BrandSlug =
  | "figma"
  | "framer"
  | "cursor"
  | "claude"
  | "github"
  | "linkedin"
  | "react"
  | "nextdotjs"
  | "typescript"
  | "tailwindcss"
  | "javascript"
  | "html5"
  | "css"
  | "git"
  | "vercel"
  | "blender"
  | "miro"
  // Tool chips on the study pages and work cards.
  | "swift"
  | "xcode"
  | "tauri"
  | "python"
  // Certificate issuers (profile card).
  | "google"
  | "meta"
  | "udacity";

export type TechIcon = {
  title: string;
  /** Official colored logo in public/tech (devicon). */
  img?: string;
  /** Fallback simple-icons glyph — for pure-black brands, rendered cream. */
  brand?: BrandSlug;
};

export const techStack = {
  blurb: [
    { text: "Figma", accent: "violet" },
    { text: ", " },
    { text: "Framer", accent: "amber" },
    { text: " and the Adobe suite on the design side. " },
    { text: "HTML, CSS, JavaScript and TypeScript", accent: "cyan" },
    { text: " on the build side." },
  ] as Segment[],
  icons: [
    { title: "Figma", img: "/tech/figma.svg" },
    { title: "Photoshop", img: "/tech/photoshop.svg" },
    { title: "Illustrator", img: "/tech/illustrator.svg" },
    { title: "After Effects", img: "/tech/aftereffects.svg" },
    { title: "Premiere Pro", img: "/tech/premierepro.svg" },
    { title: "Framer", brand: "framer" },
    { title: "HTML", img: "/tech/html5.svg" },
    { title: "CSS", img: "/tech/css3.svg" },
    { title: "JavaScript", img: "/tech/javascript.svg" },
    { title: "TypeScript", img: "/tech/typescript.svg" },
    { title: "React", img: "/tech/react.svg" },
    { title: "Next.js", brand: "nextdotjs" },
    { title: "Tailwind CSS", img: "/tech/tailwindcss.svg" },
    { title: "Git", img: "/tech/git.svg" },
    { title: "Vercel", brand: "vercel" },
    { title: "Claude", brand: "claude" },
  ] as TechIcon[],
} as const;

// --------------------------------------------------------------- about

export const about = {
  hello: "Hello! I'm Mohammed",
  subline: "UX Designer",
  roleTag: "UX Designer",
  // Chip under the hero title — links to the certificate PDF on Drive.
  certified: {
    label: "NN/g UX Certified",
    detail: "UXC# 2007111",
    href: "https://drive.google.com/file/d/1WbbPWL0SyQ9Mf1R_eG8bOGH3a6oF4nyz/view?usp=sharing",
  },
  headline: [
    { text: "UX Designer with hands-on experience in designing and building " },
    { text: "user-centered digital interfaces", accent: "violet" },
    { text: "." },
  ] as Segment[],
  note: "Strong ability to translate UX research, wireframes, and prototypes into responsive and accessible front-end experiences. Experienced in working on enterprise and government digital platforms, with a solid foundation in design thinking, usability, and modern UI development.",
} as const;

// --------------------------------------------------------------- roles
// Verbatim from the old site's Experience section, bullets intact.

export type Role = {
  period: string;
  title: string;
  /** Company / issuer. Empty string hides the suffix (education entries). */
  org: string;
  /** Where it was: the second grey line on the right of an About row. */
  place?: string;
  accent: Accent;
  details: string[];
  tags: string[];
  /** Optional preview image for the entry's frame. */
  image?: string;
  imageAlt?: string;
  /** "contain" centers a logo on a white ground instead of cover-cropping. */
  imageFit?: "cover" | "contain";
};

export const roles: Role[] = [
  {
    period: "03.2026 – Now",
    title: "UX Designer",
    org: "Agile Advice",
    // The Diwan case study, in his words: "a consulting firm in Riyadh".
    place: "Riyadh, Saudi Arabia",
    accent: "green",
    details: [
      "Leading the end-to-end UX design process for Agile Advice's digital products and client-facing platforms.",
      "Creating wireframes, prototypes, and high-fidelity designs to deliver seamless user experiences.",
      "Collaborating with stakeholders to translate business requirements into intuitive, user-centered interfaces.",
      "Conducting user research and usability testing to continuously improve product design.",
    ],
    tags: ["UI/UX Design", "Figma", "User Research", "Wireframing", "Prototyping", "Design Systems"],
    image: "/work/agile-advice-wordmark.png",
    imageAlt: "Agile Advice",
    imageFit: "contain",
  },
  {
    period: "08.2024 – 04.2025",
    title: "COOP Trainee, Internship",
    org: "Elm Company",
    // Elm's head office. Not from Moe's own text: confirm with him.
    place: "Riyadh, Saudi Arabia",
    accent: "cyan",
    details: [
      "Redesigned Elm Company's UI/UX using Figma and Spline, creating a modern, interactive interface with improved navigation and usability.",
      "Designed a landing page for the Ministry of Human Resources and Social Development, focusing on accessibility, clarity, and user-friendly layouts.",
      "Produced a motion graphic video for Elm Company, showcasing products, work culture, and challenges through engaging storytelling and animation.",
      "Led the full UI/UX design of Elm's product \"OSTOUL\", including interactive prototypes, emphasizing user-centric design.",
      "Designed an AI application, simplifying human-AI interaction with intuitive flows and clean interface design.",
    ],
    // "Microsoft Office" added on Moe's word (2026-12-08).
    tags: ["UI/UX Design", "Figma", "Spline", "Microsoft Office", "Wireframing", "Prototyping", "User Research", "Motion Graphics", "Design Thinking"],
    image: "/work/elm.jpg",
    imageAlt: "Elm Company",
    imageFit: "contain",
  },
];

// ----------------------------------------------------------- education
// Own section on the About page, separate from work experience.

export const education: Role[] = [
  {
    period: "08.2021 – 11.2024",
    title: "Imam Mohammed Ibn Saud University",
    org: "",
    place: "Riyadh, Saudi Arabia",
    accent: "violet",
    details: ["Bachelor of Marketing and Communication"],
    tags: ["Marketing", "Communication", "Business", "Strategy"],
    image: "/work/imam-university-logo.png",
    imageAlt: "Imam Mohammed Ibn Saud University",
    imageFit: "contain",
  },
  {
    period: "2026",
    title: "Udacity · User Experience Nanodegree Program",
    org: "",
    place: "Online",
    accent: "amber",
    details: [
      "Completed end-to-end UX case studies including research, wireframing, prototyping, and usability testing.",
      "Built a comprehensive UX portfolio with real-world product design projects.",
    ],
    tags: ["UX Research", "User Personas", "Wireframing", "Prototyping", "Usability Testing", "Information Architecture"],
    image: "/work/udacity-logo.png",
    imageAlt: "Udacity",
    imageFit: "contain",
  },
];

// ------------------------------------------------------ certifications
// Verbatim from the old site.

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  href?: string;
  /** Entries sharing a group fold into ONE collapsed row (the group name)
   *  that expands on click — placed where the first member sits. */
  group?: string;
};

export const certifications: Certification[] = [
  {
    // Certificate in User Experience, UXC# 2007111, awarded Sept 25 2026.
    // Links to the certificate PDF on Moe's Drive (his hosting choice).
    title: "NN/G UX Certification (UXC)",
    issuer: "Nielsen Norman Group",
    year: "2026",
    href: "https://drive.google.com/file/d/1WbbPWL0SyQ9Mf1R_eG8bOGH3a6oF4nyz/view?usp=sharing",
  },
  {
    title: "User Experience Nanodegree Program",
    issuer: "Udacity",
    year: "2026",
    href: "https://www.udacity.com/certificate/e/9b904088-11bb-11f1-81cc-8b75fe8fc5a9",
  },
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google",
    year: "2026",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/SUYWKSU26FFQ",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    year: "2025",
    href: "https://www.coursera.org/account/accomplishments/verify/250PTQ3MFU7Z",
  },
  {
    // Earned 2026-10-04, top 10% of the class. The row label reads
    // "issuer · year", so the standing goes in the issuer slot.
    title: "AI for Designers",
    issuer: "IxDF · Top 10% in class",
    year: "2026",
    href: "https://ixdf.org/members/mohammed-alotaibi/certificate/course/dd9cd505-affe-49c4-bb5d-2a800798129a",
  },
  {
    title: "Full Stack Web Development Bootcamp",
    issuer: "Udemy",
    year: "2025",
  },
  {
    title: "UX/UI",
    issuer: "SATR - Tuwaiq Academy",
    year: "2026",
    group: "Tuwaiq",
  },
  {
    title: "UX Research and Planning",
    issuer: "SATR - Tuwaiq Academy",
    year: "2026",
    group: "Tuwaiq",
  },
  {
    title: "Applied UX/UI Project",
    issuer: "SATR - Tuwaiq Academy",
    year: "2026",
    group: "Tuwaiq",
  },
  {
    title: "UI Prototyping",
    issuer: "SATR - Tuwaiq Academy",
    year: "2026",
    group: "Tuwaiq",
  },
  { title: "Graphic Design Diploma", issuer: "gd-workshop", year: "2023", group: "Other" },
  { title: "Adobe Creative Cloud", issuer: "gd-workshop", year: "2023", group: "Other" },
  { title: "UI/UX MasterClass", issuer: "gd-workshop", year: "2023", group: "Other" },
  { title: "Introduction to Blender", issuer: "gd-workshop", year: "2023", group: "Other" },
];

// -------------------------------------------------------------- toolkit
// The old site's stack, grouped.

export type ToolkitGroup = {
  group: string;
  accent: Accent;
  items: string[];
};

export const toolkit: ToolkitGroup[] = [
  {
    group: "Design",
    accent: "violet",
    items: ["Figma", "Framer", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "InDesign"],
  },
  {
    group: "Build",
    accent: "green",
    items: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    group: "Practice",
    accent: "cyan",
    items: ["UX Research", "Wireframing", "Prototyping", "Usability Testing", "Design Systems"],
  },
];

// -------------------------------------------------------------- footer

export const footerContent = {
  exploreHeading: { text: "Explore", accent: "amber" as Accent },
  followHeading: { text: "Follow Me", accent: "cyan" as Accent },
  ctas: [
    { label: "Contact Me", sub: "Say hello!", href: "/contact" },
    { label: "Case Studies", sub: "Explore the work", href: "/case-studies" },
  ],
} as const;

// ------------------------------------------------------------- contact
// Page chrome strings only — the address, phone, and location themselves
// come from `site` above.

export const contact = {
  eyebrow: "// Say hello",
  methods: {
    email: "Email",
    phone: "Phone",
    location: "Location",
  },
  elsewhereLabel: "// Elsewhere",
  form: {
    label: "// Write a message",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Phone",
    phoneHint: "// optional",
    phonePlaceholder: "+966 5xx xxx xxx",
    messageLabel: "Message",
    messagePlaceholder: "What are we making?",
    submit: "Send Message",
    sending: "Sending…",
    note: "// goes straight to my inbox",
    errors: {
      name: "Please add your name.",
      email: "Please add a valid email.",
      phone: "That phone number looks too long.",
      message: "Please write a message.",
    },
    success: {
      chip: "Message sent",
      body: "Thanks for reaching out. I'll get back to you soon.",
      again: "Send another",
    },
    error: {
      line: "Something went wrong and the message didn't send.",
      mailto: "Email me instead",
    },
  },
} as const;

// ----------------------------------------------------------------- nav

export type NavItem = {
  label: string;
  href: string;
  icon: "home" | "grid" | "briefcase" | "user";
};

// Case Studies and UX Projects are separate pages.
export const nav: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Case Studies", href: "/case-studies", icon: "grid" },
  { label: "UX Projects", href: "/projects", icon: "briefcase" },
  { label: "About Me", href: "/about", icon: "user" },
];
