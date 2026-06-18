import { useEffect } from "react";

const SITE_NAME = "Abdulla Jabir";
const DEFAULT_DESC =
  "Abdulla Jabir — Maldivian entrepreneur, resort developer and business leader. A legacy of building, contribution, and resilience across the islands of the Maldives.";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Lightweight SEO manager — sets title, meta description, OpenGraph tags and
 * an optional JSON-LD schema block without external dependencies.
 */
export function Seo({ title, description = DEFAULT_DESC, schema, path = "" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Entrepreneur & Resort Developer`;
    document.title = fullTitle;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);

    let schemaEl = document.getElementById("page-jsonld");
    if (schema) {
      if (!schemaEl) {
        schemaEl = document.createElement("script");
        schemaEl.type = "application/ld+json";
        schemaEl.id = "page-jsonld";
        document.head.appendChild(schemaEl);
      }
      schemaEl.textContent = JSON.stringify(schema);
    } else if (schemaEl) {
      schemaEl.remove();
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [title, description, schema, path]);

  return null;
}

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdulla Jabir",
  jobTitle: "Entrepreneur, Resort Developer & Business Leader",
  nationality: "Maldivian",
  description: DEFAULT_DESC,
  knowsAbout: ["Tourism", "Hospitality", "Resort Development", "Agriculture", "Public Service"],
  worksFor: {
    "@type": "Organization",
    name: "J Hotels & Resorts",
  },
};
