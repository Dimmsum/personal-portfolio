/* ==========================================================================
   WORK WITH ME: prices, what's included, estimator weights, FAQ
   Everything on /work-with-me reads from this file. Change a number here and
   the page, the estimator and the FAQ all follow.
   ========================================================================== */

/* Used for every "≈ US$" figure. Bank of Jamaica mid rate, 1 Dec 2026: 157.96. */
export const JMD_PER_USD = 158;

export const usd = (jmd: number) => Math.round(jmd / JMD_PER_USD);
export const fmtJmd = (n: number) => `J$${Math.round(n).toLocaleString("en-US")}`;
export const fmtUsd = (jmd: number) => `US$${usd(jmd).toLocaleString("en-US")}`;

export const services = [
  { icon: "code", title: "Websites & web apps", text: "New builds for businesses, from a clean brochure site to a full application with accounts and a database." },
  { icon: "refresh", title: "Website redesigns", text: "Keep your domain and your content. Get a faster, sharper site that works properly on phones." },
  { icon: "search", title: "SEO", text: "Page structure, speed, metadata and Search Console set up so people can find you on Google." },
  { icon: "play", title: "Content creation", text: "Sponsored videos, tutorials and collabs on TikTok and Instagram.", href: "/content", link: "See reach & stats" },
];

export const tiers = [
  {
    id: "starter",
    name: "Starter",
    from: 80000,
    blurb: "Everything a business needs to look professional online and be found.",
    includes: [
      "Custom design in your brand, built mobile-first",
      "Up to 5 pages",
      "Secure API server with authentication",
      "Contact form that lands in your inbox",
      "SEO basics: titles, descriptions, sitemap, fast load times",
      "Live on your own domain with SSL",
      "Guided walkthrough after handoff",
      "Handoff pack: every login, the source code and a written guide",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    from: 130000,
    blurb: "For sites that need to do more: manage content, take bookings, hold data.",
    includes: [
      "Everything in Starter",
      "More pages, custom layouts and animation",
      "Admin dashboard so you can edit your own content",
      "Database-backed features such as listings, bookings or accounts",
      "Advanced SEO: structured data, analytics and Search Console",
      "Recorded video walkthrough you can keep",
    ],
  },
] as const;

export type TierId = (typeof tiers)[number]["id"];

export const builtWith = ["Next.js", "React", "TypeScript", "Supabase (Postgres + auth)", "Vercel hosting"];

/* PLACEHOLDER WEIGHTS. These are stand-in numbers so the estimator works.
   Replace `price` with the real figures once the weighting is decided.
   `includedIn` hides an add-on when the chosen package already covers it. */
export const PRICE_PER_EXTRA_PAGE = 5000;

export const addons: { id: string; label: string; hint: string; price: number; includedIn?: TierId[] }[] = [
  { id: "cms", label: "Edit-it-yourself dashboard", hint: "Change text, photos and posts without a developer", price: 30000, includedIn: ["premium"] },
  { id: "blog", label: "Blog or news section", hint: "Posts, categories and share previews", price: 15000 },
  { id: "booking", label: "Bookings & appointments", hint: "Customers pick a time, you get notified", price: 25000 },
  { id: "store", label: "Online store & payments", hint: "Products, cart and checkout", price: 45000 },
  { id: "accounts", label: "Customer accounts", hint: "Sign up, log in and a private area", price: 25000 },
  { id: "seo", label: "Advanced SEO", hint: "Structured data, analytics and Search Console", price: 15000, includedIn: ["premium"] },
  { id: "copy", label: "Copywriting", hint: "I write the words for your pages", price: 15000 },
  { id: "brand", label: "Logo & brand kit", hint: "Logo, colours and type you can use everywhere", price: 20000 },
];

export const process = [
  { art: "design", title: "Design", text: "We agree the pages and the look. You see real screens and approve them before any code is written." },
  { art: "develop", title: "Development", text: "I build it on a private preview link, so you can click through and give feedback while it takes shape." },
  { art: "deploy", title: "Deployment", text: "It goes live on your domain with SSL, search setup and a final check on phones and desktop." },
  { art: "handoff", title: "Handoff", text: "A guided walkthrough, every login and a written guide. Nothing about your site is left a mystery." },
] as const;

export const carePlan = ["Software and security updates", "Backups and uptime monitoring", "Small text and photo changes", "A person to message when something looks off"];

const starter = tiers[0].from;
const premium = tiers[1].from;

export const faq = [
  {
    q: "How much does a website cost?",
    a: `Starter websites begin at ${fmtJmd(starter)} (about ${fmtUsd(starter)}). Premium websites begin at ${fmtJmd(premium)} (about ${fmtUsd(premium)}). The final price depends on how many pages and features you need. You get a fixed quote before any work starts, so the number doesn't move unless the scope does.`,
  },
  {
    q: "Do I have to pay a monthly fee?",
    a: "No. The build is a one-time price and the site is yours when it's done. Monthly maintenance is there if you'd like me to look after the site for you, and you can say no to it.",
  },
  {
    q: "What does optional maintenance cover?",
    a: "Updates, backups, monitoring and small content changes, so you never have to think about the technical side. It's quoted separately and only added if you ask for it.",
  },
  {
    q: "Are there any other costs?",
    a: "Your domain name and hosting are paid to the providers, in your name, so you stay in control of them. I'll tell you what those are before we start. Many small sites fit on a free hosting plan.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the size of the site and how quickly content and feedback come in. Your quote includes a timeline with dates, agreed before we begin.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your logo, the text and photos you have, and a couple of websites you like. If you're missing any of that, copywriting and a brand kit can be added to the project.",
  },
  {
    q: "Who owns the website when it's finished?",
    a: "You do. The code, the content, the domain and the accounts are handed over to you, with a walkthrough of how each one works.",
  },
  {
    q: "What happens at handoff?",
    a: "We sit down for a guided walkthrough of the finished site. You leave with every login, the source code and a written guide that covers the things clients usually ask about later.",
  },
  {
    q: "I already have a website. Can you redesign it or fix its SEO?",
    a: "Yes. A redesign keeps your domain and content and replaces the rest. SEO work can also be done on its own without rebuilding the site.",
  },
  {
    q: "Are the US dollar prices exact?",
    a: `Prices are set in Jamaican dollars. US figures are rounded equivalents at J$${JMD_PER_USD} to US$1 and will shift a little with the exchange rate.`,
  },
  {
    q: "How do content collaborations work?",
    a: "Email me what you have in mind and I'll reply with ideas, a format and a rate. The Content page has my current reach and top videos.",
  },
];
