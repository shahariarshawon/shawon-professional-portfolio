export const siteConfig = {
  name: "AL Shahariar Arafat Shawon",
  shortName: "Shawon",

  title: "Al Shahariar Arafat Shawon | Full-Stack Software Engineer",

  description:
    "Full-Stack Software Engineer building AI-enabled SaaS platforms, recruitment systems, marketplaces, and scalable web applications using Next.js, TypeScript, NestJS, PostgreSQL, Redis, and modern cloud technologies.",

  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.shahariarshawon.me"
  ).replace(/\/+$/, ""),

  email: "shahariarshawon.dev@gmail.com",

  author: "AL Shahariar Arafat Shawon",

  locale: "en_US",

  keywords: [
    "Al Shahariar Arafat Shawon",
    "Full-Stack Software Engineer",
    "Software Engineer Bangladesh",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "NestJS Developer",
    "PostgreSQL Developer",
    "AI SaaS Developer",
    "Backend Engineer",
    "Web Application Developer",
  ],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ],
};
