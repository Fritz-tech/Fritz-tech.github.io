// =============================================================================
// SINGLE SOURCE OF TRUTH FOR THE ENTIRE PORTFOLIO
// Edit text, links, images, videos, and booking hours here.
// Wrap one word in *asterisks* in section headings to make it italic & orange.
// =============================================================================

export const SITE = {
  owner: {
    name: "Matute Molua Fritz",
    shortName: "Matute",
    roles: [
      "Software Engineer",
      "AI Filmmaker",
      "AI UGC Maker",
      "AI Ebook Creator",
    ],
    location: "Cameroon",
    photo: "/media/profile/me.jpg", // ID badge
    aboutPhoto: "/media/profile/me-about.jpg", // About section
    email: null,
  },

  loader: {
    text: "Hang tight, I'm on my way…",
  },

  nav: [
    { label: "Works", target: "#works" },
    { label: "About", target: "#about" },
    { label: "Process", target: "#process" },
    { label: "Reviews", target: "#reviews" },
    { label: "Contact", target: "#footer" },
    { label: "Book", target: "#booking" },
  ],

  socials: [
    { label: "Instagram", url: "https://www.instagram.com/matute.fritz/", icon: "instagram" },
    { label: "X", url: "https://x.com/FritzMatutcreat", icon: "x" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/matute-fritz-dev/", icon: "linkedin" },
  ],

  whatsapp: {
    number: "680550570",
    countryCode: "237",
    display: "680 550 570",
    defaultMessage:
      "Hi Matute, I saw your portfolio and I'd like to work with you.",
  },

  hero: {
    badgeBand: "OFFICIAL CREATOR",
    drop: "DROP:2026",
    subtitle: "ENGINEER - AI FILMMAKER",
    scriptNote: "hello!",
    stamp: "APPROVED",
    backTitle: "HIRE ME.",
    backBookLabel: "Book a call",
    scrollHint: "SCROLL ↓",
    availability: "Available for new projects",
    statusSteps: ["Project started", "Building", "Review", "Delivered!"],
    typingLines: [
      "Building apps that work",
      "Making AI films people watch",
      "Creating UGC that sells",
      "Writing ebooks with AI",
    ],
    sideWords: ["ENGINEER", "FILMMAKER", "CREATOR", "AUTHOR"],
  },

  ticker: [
    "SOFTWARE",
    "AI FILMS",
    "AI UGC",
    "AI EBOOKS",
    "WEBSITES",
    "APPS",
  ],

  worksSection: {
    label: "SELECTED ARCHIVE",
    title: "My *Works*",
    subtitle: "Tap a card to open it",
    emptyMessage: "Coming soon — new work is on the way.",
  },

  categories: [
    {
      id: "software",
      title: "Software & Websites",
      blurb: "Apps and sites I built.",
      cover: "/media/covers/software.jpg",
      type: "projects",
      items: [
        {
          id: "textlio",
          title: "Textlio",
          description:
            "A full-stack, cross-platform messaging app: real-time chat, voice and video calls, 24-hour status stories, group chats, and Texalo, a built-in AI assistant that also solves maths. Built with Expo and React Native on the front end, and an Express 5 backend with Better Auth, Neon PostgreSQL (Drizzle ORM), Stream Chat & Video, and Cloudflare R2 for media.",
          cover: "/media/software/textlio/cover.svg",
          tags: ["Mobile App", "React Native", "Expo", "Node.js", "AI"],
          liveUrl: "https://textlio.expo.app",
          repoUrl: "https://github.com/Fritz-tech/INTERNSHIP-PROJECT-TEXALIO",
          gallery: [
            "/media/software/textlio/cover.svg",
            "/media/software/textlio/icon.png",
          ],
        },
        {
          id: "oto-audio",
          title: "OTO Audio",
          description:
            "A concept online store for an earbuds and headphones brand. Visitors can switch product colours live, open full specs for each product, save favourites and add items to a bag. Designed for desktop and phone, and built with HTML, CSS and JavaScript using Antigravity.",
          cover: "/media/software/oto/cover.jpg",
          tags: ["Website", "Online Store", "JavaScript", "UI Design"],
          liveUrl: "https://fritz-tech.github.io/oto-audio/",
          repoUrl: "https://github.com/Fritz-tech/oto-audio",
          gallery: [
            "/media/software/oto/cover.jpg",
            "/media/software/oto/products.jpg",
            "/media/software/oto/buds.jpg",
            "/media/software/oto/how-its-made.jpg",
          ],
        },
      ],
    },
    {
      id: "ebooks",
      title: "AI Guides & Ebooks",
      blurb: "Guides and books I made with AI.",
      cover: "/media/covers/guides.jpg",
      type: "ebooks",
      items: [
        {
          id: "hook-guide",
          title: "The HOOK Guide",
          description:
            "The prompt structure for a 60-second AI microdrama. Five steps, with prompts you can copy. No camera, no actors.",
          cover: "/media/ebooks/hook-guide.jpg",
          pages: 6,
          price: "Free",
          buyUrl: null,
          previewPdf: "/media/ebooks/HOOK-guide.pdf",
          previewLabel: "Read the guide",
        },
        {
          id: "belly-fat-truth",
          title: "Belly Fat Truth",
          description:
            "A simple, honest guide: what works, what wastes your money, and how to do it with local foods.",
          cover: "/media/ebooks/belly-fat-truth.jpg",
          pages: 55,
          price: "3,420 FCFA",
          buyUrl: "https://matutefritz237.serlzo.me/belly-fat-truth-a-simple-honest-guide",
          previewPdf: null,
        },
      ],
    },
    {
      id: "ugc",
      title: "AI UGC",
      blurb: "Ads and creator-style videos.",
      cover: "/media/covers/ugc.jpg",
      type: "videos",
      items: [
        {
          id: "ugc-chezkate-christmas",
          title: "Christmas Fashion Collection",
          brand: "ChezKate Design, Limbe",
          thumbnail: "/media/ugc/chezkate-christmas-thumb.jpg",
          video: "/media/ugc/chezkate-christmas.mp4",
          youtubeUrl: null,
          duration: "0:54",
          aspect: "vertical",
        },
      ],
    },
    {
      id: "films",
      title: "AI Films",
      blurb: "Short films and scenes.",
      cover: "/media/covers/films.jpg",
      type: "videos",
      items: [],
    },
  ],

  about: {
    label: "ONE ME, EVERYTHING",
    heading: "About *Me*",
    bio: "I build fast software, direct AI films, craft high-converting AI UGC ads, and publish AI-powered ebooks from Cameroon. Simple tools, sharp craft, real results.",
    stats: [], // add real numbers here, e.g. { value: 3, suffix: "", label: "Projects" }. Empty = hidden
    miniCards: [
      {
        title: "Software Engineering",
        text: "Clean web apps, dashboards, and landing pages that load fast.",
        icon: "code",
      },
      {
        title: "AI Filmmaking",
        text: "Cinematic short films, trailers, and visual worlds.",
        icon: "film",
      },
      {
        title: "AI UGC",
        text: "Creator-style video ads built to stop the scroll and convert.",
        icon: "video",
      },
      {
        title: "AI Ebooks",
        text: "Well-structured digital books ready to read and sell.",
        icon: "book",
      },
    ],
  },

  processSection: {
    label: "STEP BY STEP",
    heading: "How I *work*",
    subtitle: "Six clear steps from first message to final delivery.",
  },

  process: [
    {
      title: "Enquiry",
      text: "Send a quick message with what you want to build or create.",
      icon: "message",
    },
    {
      title: "Discovery Session",
      text: "We hop on a short call to align on goals, timeline, and budget.",
      icon: "compass",
    },
    {
      title: "Contract Signing",
      text: "Clear scope, milestones, and terms locked in before we start.",
      icon: "file",
    },
    {
      title: "Start of Project",
      text: "I build, generate, and craft your project with steady updates.",
      icon: "rocket",
    },
    {
      title: "Reviews",
      text: "You test or watch the draft and we polish every detail.",
      icon: "check",
    },
    {
      title: "Delivery",
      text: "Final files, live launch, and full handoff ready for your audience.",
      icon: "gift",
    },
  ],

  reviewsSection: {
    label: "HAPPY CLIENTS",
    heading: "Client *Reviews*",
    subtitle: "Words from brands and creators I have worked with.",
  },

  reviews: [], // add real client reviews here: { name, role, text, stars }. Empty = section hidden

  booking: {
    label: "LET'S TALK",
    title: "Book a *time* with me",
    subtitle: "Pick a free day and time, then confirm on WhatsApp.",
    timezone: "Africa/Douala",
    slotLengthMinutes: 30,
    daysAhead: 14, // how many days people can see
    weeklyHours: {
      // my free hours each week. Empty list = not free that day
      monday: [
        ["09:00", "12:00"],
        ["15:00", "17:00"],
      ],
      tuesday: [["09:00", "12:00"]],
      wednesday: [],
      thursday: [["14:00", "18:00"]],
      friday: [["09:00", "12:00"]],
      saturday: [],
      sunday: [],
    },
    busyDates: ["2026-12-25"], // days I am NOT free (holidays, travel)
    busySlots: [{ date: "2026-12-03", time: "10:00" }], // single slots already taken
    emptyMessage: "No free times right now. Message me on WhatsApp.",
  },

  faqSection: {
    label: "QUICK ANSWERS",
    heading: "Common *Questions*",
  },

  faq: [
    {
      q: "How do we start?",
      a: "Pick a free slot above or tap WhatsApp. Tell me what you need and we will agree on scope and price.",
    },
    {
      q: "How long does a project take?",
      a: "AI UGC ads and ebooks usually take 2 to 5 days. Websites and web apps take 1 to 3 weeks.",
    },
    {
      q: "Do you work with brands outside Cameroon?",
      a: "Yes. Everything can be done online, from the first call to delivery.",
    },
    {
      q: "How do I pay?",
      a: "Mobile Money (MTN/Orange), bank transfer, or card/Wise for international clients — 50% upfront, 50% on delivery.",
    },
    {
      q: "Can I see samples first?",
      a: "Yes, tap any card in My Works above to preview apps, ebook PDFs, UGC ads, and AI short films.",
    },
  ],

  footer: {
    label: "READY WHEN YOU ARE",
    ctaBand: "Busy? I've got you.",
    headline: "Let's work *together*",
    button: { label: "Book a call", target: "#booking" },
    replyPill: "Usually replies in about 10 min",
    copyright: "© 2026 Matute Molua Fritz. Built in Cameroon.",
  },
};
