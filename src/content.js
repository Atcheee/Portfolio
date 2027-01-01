import tullholmen from "./assets/tullholmen.webp";
import spotify from "./assets/spotify.webp";
import spotscale from "./assets/spotscale.webp";
import steelwrist from "./assets/steelwrist.webp";
import magita from "./assets/magita.webp";
import minskola from "./assets/minskola.webp";
import erik from "./assets/erik.webp";
import cvEnglish from "./assets/cv-english.pdf";
import cvSwedish from "./assets/cv-swedish.pdf";

export const email = "erik.hammarqvist@outlook.com";
export const linkedin = "https://www.linkedin.com/in/erik-hammarqvist";
export const github = "https://github.com/Atcheee";

export const cvs = [
  { language: "English", label: "CV in English", lang: "en", href: cvEnglish, name: "Erik_Hammarqvist_CV_English.pdf" },
  { language: "Svenska", label: "CV på svenska", lang: "sv", href: cvSwedish, name: "Erik_Hammarqvist_CV.pdf" },
];

// Position, width, tilt, layer and deal-in delay for the hero pile.
export const prints = [
  { href: "#arnold", label: "Arnold", img: tullholmen, x: "0%", y: "12%", w: "25%", r: "-9deg", z: 1, d: ".1s" },
  { href: "#spotify", label: "Life at Spotify", img: spotify, x: "19.5%", y: "3%", w: "27%", r: "5deg", z: 2, d: ".2s" },
  { href: "#about", label: "About Erik", img: erik, me: true, x: "40.5%", y: "0%", w: "21%", r: "-5deg", z: 5, d: ".45s" },
  { href: "#clients", label: "More client work", img: spotscale, x: "56%", y: "5%", w: "26%", r: "-4deg", z: 4, d: ".3s" },
  { href: "#steelwrist", label: "Steelwrist", img: steelwrist, x: "76.5%", y: "14%", w: "23.5%", r: "10deg", z: 3, d: ".4s" },
];

export const projects = [
  {
    id: "spotify",
    name: "Life at Spotify",
    role: "Main developer, 2024 to now",
    intro:
      "Spotify's global careers site, with pages for 31 offices and 16 job categories. I've written around three quarters of the production commits since June 2024, working alongside a partner agency.",
    points: [
      "Built most of the 2025 redesign: about a dozen new components, typography, navigation and job search.",
      "Carried out the 2026 structure overhaul on my own, with three new site sections and redirects that keep old links working.",
      "Fixed duplicate locations in job search and reworked keyboard handling on mobile.",
    ],
    url: "https://www.lifeatspotify.com",
    tilt: "-5deg",
    images: [{ src: spotify, alt: "Life at Spotify home page with a job carousel and search field" }],
  },
  {
    id: "arnold",
    name: "Arnold",
    role: "Architect and sole developer, 2026 to now",
    intro:
      "Addcode's CMS platform. New client sites inherit their features and updates from it. Tullholmen, Magitaskolan and Min Skola already run on it.",
    points: [
      "Updates reach client sites as pull requests. All 59 releases record a risk level and rollback steps.",
      "Editors can pin feedback straight onto a live preview, assign it and get a screenshot with it.",
      "More than 6,000 automated tests, including database suites against both MongoDB and PostgreSQL.",
    ],
    images: [
      { src: tullholmen, alt: "Tullholmen restaurant site" },
      { src: magita, alt: "Magitaskolan school site" },
      { src: minskola, alt: "Min Skola school site" },
    ],
  },
  {
    id: "steelwrist",
    name: "Steelwrist",
    role: "Developer, 2024 to now",
    intro: "A multi-market product platform for excavator tiltrotators, built on WordPress.",
    points: [
      "Product tables that keep units and terms in sync across languages.",
      "A market selector and a metric/imperial toggle.",
      "Product pages that export to PDF, and three custom WPML and FacetWP plugins.",
    ],
    url: "https://steelwrist.com",
    tilt: "6deg",
    images: [{ src: steelwrist, alt: "Steelwrist product overview with filters and a grid of tiltrotators" }],
  },
];

export const moreWork = [
  { name: "Sqarp", url: "https://sqarp.com", text: "Corporate site with an animated orbital sphere, news and search. Its codebase became the start of Arnold." },
  { name: "Spotscale", url: "https://www.spotscale.com", text: "Took over from another agency. Built the news section and Swedish and English URLs." },
  { name: "Stonewall Spaces Initiative", url: "https://stonewallspacesinitiative.se", text: "Campaign site with an age gate and a venue map colour-coded by type." },
  { name: "Senseair", url: "https://senseair.com", text: "Most of the frontend: mega menu, filtered product views and a contact page with a sales map." },
  { name: "Kandyz", url: "https://kandyz.se", text: "Store locator on Google Maps with nearest-store search and filters." },
  { name: "Spotify for Partners and The Ringer", text: "Bulk asset download, Storybook components and a poll block, in larger teams." },
];

export const skills = [
  { name: "Frontend", items: ["TypeScript", "Next.js", "React", "Tailwind CSS, SCSS", "GSAP", "Vue, Svelte", "Accessibility"] },
  { name: "Backend and CMS", items: ["Payload CMS", "Node.js", "MongoDB", "PostgreSQL, MySQL", "GraphQL, REST", "WordPress, PHP", "WooCommerce"] },
  { name: "Operations", items: ["Vitest, Playwright", "GitHub Actions", "Vercel", "Google App Engine", "Cloudflare", "Caching and SEO", "Release management"] },
  { name: "Leading projects", items: ["Requirements", "Estimation", "Prioritising", "Client contact", "Coordination", "Launch and support", "Incident handling"] },
];

export const sideProjects = [
  { name: "Open family archive", url: "https://atcheee.github.io/open-family-archive/#case-study", text: "A family tree that shows how sure each link is, and why. Read the case study." },
  { name: "Family archive MCP server", repo: "open-family-archive/tree/main/mcp", text: "Lets AI assistants read a family tree together with its evidence. Living people are hidden by default, and no change is saved without the user's approval." },
  { name: "playback-plus", repo: "playback-plus", text: "Browser extension with skipping, speed and shortcuts for YouTube, Crunchyroll, HBO Max and Disney+." },
  { name: "Fragdex", repo: "scenthub", text: "Fragrance catalogue with comparisons, clones and 22 scent games." },
  { name: "DinSL", repo: "DinSL", text: "Real-time departures for Stockholm public transport." },
  { name: "PriceRunner price sorter", repo: "PriceRunner-price-sorter", text: "Browser extension that sorts PriceRunner listings by how much you save." },
];
