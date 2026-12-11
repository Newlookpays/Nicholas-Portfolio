import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Alejandro Múnez — Mobile & Web Developer",
  author: "Alejandro Múnez Cuntez",
  description:
    "Software Engineer based in San Francisco, USA. I specialize in UI design, web and mobile application development and maintenance.",
  lang: "en",
  siteLogo: "/alejandro-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Twitter", href: "https://github.com/immois/astro-zen" },
    { text: "LinkedIn", href: "https://github.com/immois/astro-zen" },
    { text: "Github", href: "https://github.com/immois/astro-zen" },
    { text: "Youtube", href: "https://github.com/immois/astro-zen" },
    { text: "Dribbble", href: "https://github.com/immois/astro-zen" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Alejandro Múnez",
    specialty: "Mobile & Web Developer",
    summary:
      "Developer based in San Francisco, USA. I specialize in UI design, web and mobile application development and maintenance.",
    email: "example@email.com",
  },
  experience: [
    {
      company: "Zalmart",
      position: "Lead Android Developer",
      startDate: "May 2018",
      endDate: "Sept 2020",
      summary: [
        "Implemented advanced memory management and code optimization techniques, resulting in a reduction in application load time by 40% and a decrease in crashes by 25%. This significantly improved user experience and increased user retention by 20%.",
        "I led a team of developers in building and integrating new features using Jetpack Android components such as LiveData and ViewModel. This enabled us to build scalable and maintainable applications, reducing the crash rate by 20% and speeding up the time to delivery of new features by 15%.",
        "Integrated Google Pay for in-app purchases, resulting in a 35% increase in mobile transaction revenue. Additionally, implemented Firebase Analytics to gain insights into user behavior, enabling data-driven optimizations and a 30% increase in user retention.",
      ],
    },
    {
      company: "Bankit",
      position: "Mobile Developer",
      startDate: "Feb 2017",
      endDate: "May 2018",
      summary: [
        "I designed and developed a mobile application using Flutter, allowing it to be deployed on both Android and iOS with a single codebase. This reduced development time by 50% and maintenance costs by 30%, facilitating a consistent user experience on both platforms.",
        "I integrated biometric authentication and data encryption, significantly improving the security of user data. This implementation resulted in a 40% increase in user trust and a 25% reduction in unauthorized access attempts.",
      ],
    },
    {
      company: "Driveer",
      position: "Frontend Developer",
      startDate: "Jun 2015",
      endDate: "Oct 2016",
      summary:
        "Developed and integrated a real-time vehicle tracking system using WebSockets, improving accuracy and data update in the application. This functionality increased user satisfaction by 30% and reduced customer service inquiries by 25%.",
    },
  ],
  
projects: [
  {
    name: "Infinix Smart 20 Price in Nigeria: Specs, Variants and How It Compares",
    summary:
      "An SEO-focused technology article covering product specifications, pricing, available variants and comparisons for Nigerian readers.",
    linkPreview:
      "https://docs.google.com/document/d/1TxVJ4y-NNkNPxv3fsTJIk0n4q1k4MHQ70ygzOycOt9Y/edit",
    image: "/spotifu.png",
  },
  {
    name: "Best Flea and Tick Treatments for Dogs: 2026 Guide",
    summary:
      "An informative SEO article helping readers understand flea and tick treatment options for dogs.",
    linkPreview:
      "https://docs.google.com/document/d/1kVzErRC_Xa5vbKyhEJaVgY2pAfap9WvAe1aN7Bl_yDE/edit",
    image: "/shopify-clon.png",
  },
  {
    name: "Your SaaS Brand Is Missing from AI Search. Here's How to Fix the Visibility Gap",
    summary:
      "An article exploring AI search visibility and practical ways SaaS brands can improve their presence in AI-powered search.",
    linkPreview:
      "https://drive.google.com/file/d/1w6eP58bxjyQ8R2qMQjU45Bk9PRwJGxIa/view",
    image: "/clone-ig.png",
  },
  {
    name: "Free Keyword Research Tools for Better SEO",
    summary:
      "A practical guide to keyword research tools, search volume, keyword difficulty and smarter SEO content planning.",
    linkPreview:
      "https://docs.google.com/document/d/12Fo4yQ92iIZdUh0qr5KnJQc1a1Lgf5c1rtcThiDqUOg/edit",
    image: "/spotifu.png",
  },
],
      name: "ClonTagram",
      summary: "A social network that replicates the features of Instagram",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
    },
  ],
  about: {
    description: `
      Hi, I’m Alejandro Múnez, a passionate Mobile and Web Developer with a knack for crafting seamless digital experiences. With a strong background in both Android and iOS development, as well as front-end web technologies, I thrive in the intersection where creativity meets technology.

      Over the years, I’ve honed my skills in building robust, user-friendly applications that not only meet the needs of users but also push the boundaries of what’s possible. My projects range from innovative mobile applications to responsive web designs, all with a focus on performance, security, and scalability.
    `,
    image: "/alejandro-big.jpg",
  },
};

// #5755ff
