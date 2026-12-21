/**
 * Who Jack is, described once so search engines and AI assistants (ChatGPT, Claude, Perplexity,
 * Google's AI answers) read the same facts on every page. geelongsoftware.com points its founder at
 * PERSON_ID, so both sites describe one person.
 */
export const SITE_URL = "https://jackhales.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const GEELONG_SOFTWARE_ID = "https://geelongsoftware.com/#organization";

export const personJsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Jack Hales",
  url: SITE_URL,
  image: `${SITE_URL}/jack-hales-picture-harbour.jpg`,
  jobTitle: "AI engineer",
  description:
    "Australian AI engineer in Geelong, Victoria. Builds AI workflows, apps, integrations and data systems, and helps businesses in Geelong and Melbourne use AI through Geelong Software.",
  email: "mailto:me@jackhales.com",
  address: { "@type": "PostalAddress", addressLocality: "Geelong", addressRegion: "VIC", addressCountry: "AU" },
  worksFor: { "@type": "Organization", "@id": GEELONG_SOFTWARE_ID, name: "Geelong Software", url: "https://geelongsoftware.com" },
  knowsAbout: [
    "AI engineering",
    "Large language models",
    "AI agents and workflows",
    "AI training for small businesses",
    "Business automation",
    "Software integrations",
    "Data pipelines",
    "Web applications",
  ],
  sameAs: ["https://www.linkedin.com/in/jackhales/", "https://github.com/halesyy/", "https://geelongsoftware.com"],
};

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "Jack Hales",
  inLanguage: "en-AU",
  publisher: { "@id": PERSON_ID },
};

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
