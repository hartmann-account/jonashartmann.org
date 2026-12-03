import { html, raw } from "../lib/html.mjs";
import { intro, section, entries, pairs, cards, p, more } from "../lib/components.mjs";
import { SITE_URL, LINKEDIN, HOME_TITLE, HOME_DESCRIPTION } from "../lib/layout.mjs";
import { ORCID_URL } from "../../src/js/orcid-normalize.js";

export default function home({ record, works }) {
  const current = record.positions[0];

  const areas = [
    {
      title: "Advisory", href: "/work#advisory",
      roles: ["Advising organizations on transformation, transactions, risk and strategic challenges."],
    },
    {
      title: "Creating and ventures", href: "/work#creating",
      roles: ["Building companies, products, brands and digital infrastructure."],
    },
    {
      title: "Investing", href: "/work#investing",
      roles: ["Investing across private and public markets, and in the governance of family capital."],
    },
    {
      title: "Research", href: "/research",
      roles: ["Researching family enterprise, governance, finance and institutional structures."],
    },
  ];

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jonas Hartmann",
    url: SITE_URL + "/",
    sameAs: [LINKEDIN, ORCID_URL],
    jobTitle: current.role,
    worksFor: { "@type": "Organization", name: current.org },
    homeLocation: { "@type": "Place", name: "Zug, Switzerland" },
  };

  return {
    path: "/",
    file: "index.html",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    head: raw(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`),
    body: [
      intro({
        title: "Personal Website",
        lead: "Advisor, Creator, Investor, Researcher, Zug, Switzerland",
        media: { src: "/assets/jonas-hartmann-headshot.jpg", alt: "Portrait of Jonas Hartmann", width: 1050, height: 1050 },
        paragraphs: [
          "Already in my early years, I started executing my own projects while developing a broad range of skills and feeding my hunger for solving problems to create what matters to people.",
          "Over the past decade, my work has spanned creating, corporate advisory, technology and family governance — building companies and digital systems, advising institutions on transformation and risk, and developing a research focus on finance, law and family enterprise.",
        ],
      }),
      section({
        id: "areas",
        title: "Competences",
        num: "01",
        body: [
          p("Since 2016 I have been self-employed and entrepreneurial. Alongside, I have repeatedly taken on employed roles, and completed training, internships and studies — across the most diverse fields."),
          p(html`And I have always followed the same framework: Create <span class="arrow">→</span> Structure <span class="arrow">→</span> Professionalize <span class="arrow">→</span> Automate.`),
          p("These competences developed in parallel, and each informs the others: advising is sharper for having built, investing is more disciplined for having advised, and the research is grounded in both."),
          entries(areas, { level: "h3" }),
        ],
      }),
      section({
        id: "principles",
        title: "What drives me",
        num: "02",
        body: [
          pairs([
            { term: "Framework", desc: "The pattern behind everything I build — from first idea to lasting institution." },
            { term: "Personal trait", desc: "Continuous and obsessive learner." },
          ]),
          more("/about#pattern", "The pattern in detail on About"),
        ],
      }),
      section({
        id: "explore",
        title: "Explore the site",
        num: "03",
        body: [
          cards([
            { href: "/about", title: "About", desc: "The person and the pattern behind the work." },
            { href: "/work", title: "Work", desc: "Advisory, creating and ventures, investing — stations and portfolio." },
            { href: "/research", title: "Research", desc: "Family enterprise, governance and finance, with publications." },
          ]),
        ],
      }),
    ],
  };
}
