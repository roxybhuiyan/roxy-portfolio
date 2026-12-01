export const profile = {
  name: "Roxy Bhuiyan",
  fullName: "Md Majadul Islam",
  email: "majadul.roxybhuiyan@gmail.com",
  github: "https://github.com/roxybhuiyan",
  linkedin: "https://www.linkedin.com/in/majadulislamroxybhuiyan/",
  x: "https://x.com/roxybhuiyann",
  facebook: "https://www.facebook.com/majadul.roxybhuiyanofficial",
  instagram: "https://www.instagram.com/roxy.bhuiyan/",
  resume: "/roxy-bhuiyan-resume.pdf",
};

export const projects = [
  {
    slug: "traffixly",
    name: "Traffixly",
    category: "Advertising SaaS",
    description: "A traffic-buying platform with campaign management, wallet funding, and advertiser and admin workflows.",
    url: "https://traffixly.com/",
    image: "/images/traffixly.webp",
    imageAlt: "Screenshot of the public Traffixly website",
    tools: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Vitest"],
    role: "Full-stack development",
    overview: "Traffixly gives advertisers a place to buy traffic, fund campaigns, and manage their activity. I built across the Next.js interface, Express API, and PostgreSQL data layer, including workflows for both advertisers and platform admins.",
    contributions: [
      {
        title: "Wallets and campaign funding",
        description: "Built wallet and deposit workflows, applied ledger-based finance concepts, and handled reservations for campaign funding. I also worked on marketplace pricing and campaign management.",
      },
      {
        title: "Advertiser and admin access",
        description: "Implemented Argon2id password hashing, JWT access and refresh tokens, and session rotation. Role-based access control separated advertiser and admin operations, with audit events for sensitive actions.",
      },
      {
        title: "Validation and automated testing",
        description: "Added input validation to the API and wrote frontend and backend tests with Vitest.",
      },
    ],
  },
  {
    slug: "travelcall",
    name: "TravelCall",
    category: "Travel affiliate web app",
    description: "A responsive travel affiliate website that connects the public experience with backend services.",
    url: "https://travel-affiliate-frontend.vercel.app/",
    image: "/images/travelcall.webp",
    imageAlt: "Screenshot of the public TravelCall website",
    tools: ["Next.js", "TypeScript", "Node.js", "Express"],
    role: "Full-stack development",
    overview: "TravelCall is a web project for a travel agency affiliate. I worked across the public interface and its supporting backend, with a focus on a responsive frontend and API integration.",
    contributions: [
      {
        title: "Public-facing experience",
        description: "Built the frontend with Next.js and TypeScript, adapting the layout for mobile and desktop visitors.",
      },
      {
        title: "Backend integration",
        description: "Used Node.js and Express patterns for backend development and worked on API and database integration.",
      },
      {
        title: "Deployment",
        description: "Used Git and GitHub to manage changes and deployed the public frontend to Vercel.",
      },
    ],
  },
] as const;

export const experience = [
  {
    organization: "Devwhite Ltd",
    role: "Full-Stack Developer",
    description: "Built and deployed full-stack web applications. Designed REST APIs with JWT authentication, role-based access control, input validation, and audit logging.",
  },
  {
    organization: "Independent · Project-based",
    role: "Full-Stack Developer / Freelancer",
    description: "Delivered web apps and SaaS projects from requirements to deployment, incorporating feedback and resolving issues through iterative testing.",
  },
];

export const skills = [
  { area: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { area: "Backend", items: "Node.js, Express, REST APIs, Authentication" },
  { area: "Data and testing", items: "PostgreSQL, MongoDB, Prisma, Vitest" },
  { area: "AI integrations", items: "OpenAI API, Gemini API, Claude integrations" },
];
