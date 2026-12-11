
import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "SEO Specialist | Keyword Research & Content Strategy",
  author: "Nicholas",
  description:
    "SEO specialist helping businesses improve search visibility through keyword research, on-page SEO, SEO content writing and content strategy.",
  lang: "en",
  siteLogo: "/alejandro-small.jpg",
  navLinks: [
    { text: "Expertise", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/" },
    { text: "GitHub", href: "https://github.com/" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://nicholasbenportfolio.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Nicholas",
    specialty: "SEO Specialist & Content Strategist",
    summary:
      "I help businesses improve their online visibility through strategic keyword research, on-page SEO and helpful content that connects with the right audience.",
    email: "your-email@example.com",
  },

  experience: [
    {
      company: "SEO & Content Strategy",
      position: "Keyword Research",
      startDate: "Core Skill",
      endDate: "Ongoing",
      summary: [
        "Discover relevant keywords by researching search intent, keyword difficulty and search opportunities.",
        "Organize keyword opportunities into practical content plans designed around audience needs.",
      ],
    },
    {
      company: "SEO & Content Strategy",
      position: "On-Page SEO",
      startDate: "Core Skill",
      endDate: "Ongoing",
      summary: [
        "Improve page titles, meta descriptions, headings, internal links and content structure.",
        "Help websites create clearer, more search-friendly pages that serve visitors effectively.",
      ],
    },
    {
      company: "SEO Content",
      position: "SEO Content Writing",
      startDate: "Core Skill",
      endDate: "Ongoing",
      summary: [
        "Create helpful, reader-focused articles around relevant search queries.",
        "Develop content ideas and structure articles to answer users' questions clearly.",
      ],
    },
  ],

  projects: [
    {
      name: "Keyword Research & Content Planning",
      summary:
        "A keyword research project focused on identifying relevant search opportunities and turning them into practical blog content ideas.",
      image: "/spotifu.png",
    },
    {
      name: "SEO Content Optimization",
      summary:
        "An SEO content project focused on search intent, content structure, headings, meta descriptions and internal linking.",
      image: "/shopify-clon.png",
    },
    {
      name: "Small Business SEO Strategy",
      summary:
        "A practical SEO strategy covering website visibility, keyword targeting and content opportunities for small businesses.",
      image: "/clone-ig.png",
    },
  ],

  about: {
    description: `
      I'm Nicholas, an SEO specialist interested in helping businesses build a stronger presence in search engines.

      My work focuses on keyword research, on-page SEO, SEO content writing and content strategy. I enjoy understanding what people search for and turning those insights into useful content that connects businesses with the right audience.

      I believe effective SEO is about more than rankings. It is about understanding search intent, creating helpful content and making it easier for potential customers to discover a business online.
    `,
    image: "/alejandro-big.jpg",
  },
};
