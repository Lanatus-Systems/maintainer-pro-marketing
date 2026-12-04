import { FAQS } from "@/content/landing";
import { brand } from "@/lib/brand";
import { extractFaq } from "@/lib/markdown";
import {
  DEV_URL,
  // DEVHUNT_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  PEERLIST_URL,
  SAASHUB_URL,
  UNEED_URL,
  X_URL,
  YOUTUBE_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

/** The Organization node shared by the home page graph and the product pages. */
export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    alternateName: ["Butterneck AI"],
    url: SITE_URL,
    logo: `${SITE_URL}/logo-512.png`,
    email: SUPPORT_EMAIL,
    sameAs: [
      LINKEDIN_URL,
      X_URL,
      DEV_URL,
      MEDIUM_URL,
      UNEED_URL,
      PEERLIST_URL,
      YOUTUBE_URL,
      SAASHUB_URL,
      // DEVHUNT_URL is excluded until its listing is fixed (DevHunt launch date).
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Lanatus Systems LLP",
      url: "https://lanatussystems.com",
    },
  };
}

/** The SoftwareApplication node (Starter free, Pro USD 19 per person a month). No ratings or reviews. unitText lives on UnitPriceSpecification, not Offer. */
export function softwareApplicationJsonLd() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: brand.name,
    alternateName: ["Butterneck AI"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "DeveloperApplication",
    operatingSystem: "Web",
    image: `${SITE_URL}/og.png`,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    offers: [
      {
        "@type": "Offer",
        name: "Starter",
        price: "0",
        priceCurrency: "USD",
        description: "Free for one developer and one person who requests changes.",
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "19",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "19",
          priceCurrency: "USD",
          unitText: "person / month",
        },
        description: "Per person, billed monthly. Annual billing saves 20%.",
      },
    ],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: brand.name,
        alternateName: ["Butterneck AI"],
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      softwareApplicationJsonLd(),
      // datePublished: first ship of / in 1e93245428d0e567600897af922c546c665eba67 (2026-10-27).
      // dateModified: last page-specific visible change in 39fbcc9fd41be26e07021a7c81a3b8f9a7281ede
      // (2026-12-01, #demo anchor on the homepage). Shared Organization/SoftwareApplication
      // alternateName (K-482, 2026-12-02) is not a page content change.
      webPageJsonLd({
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        path: "/",
        datePublished: "2026-10-27",
        dateModified: "2026-12-01",
      }),
      faqPageJsonLd(FAQS, `${SITE_URL}/`),
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#video-hero-demo`,
        name: "Butterneck demo: a change request on a live preview",
        description: "A change request typed on a live preview and the AI updating the app.",
        thumbnailUrl: `${SITE_URL}/media/hero-demo-poster.webp`,
        contentUrl: `${SITE_URL}/media/hero-demo-vo.mp4`,
        uploadDate: "2026-10-27T16:29:02+05:30",
        duration: "PT41S",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#video-how-it-works`,
        name: "How Butterneck works in four steps",
        description:
          "Ask for a change in chat on the live preview, the developer's own coding agent builds it, the preview updates, and the developer decides what ships.",
        thumbnailUrl: `${SITE_URL}/media/how-it-works-poster.webp`,
        contentUrl: `${SITE_URL}/media/how-it-works-v2.mp4`,
        uploadDate: "2026-10-27T16:29:02+05:30",
        duration: "PT37S",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function breadcrumbJsonLd(title: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

/** FAQPage for a blog post's "## FAQ" section, or null if the post has none. Built from the visible text. */
export function postFaqJsonLd(body: string, url: string) {
  const items = extractFaq(body);
  if (items.length === 0) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** WebPage node for a product page, about the site's SoftwareApplication (#software, defined on the home page). */
export function webPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#software` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

/** FAQPage node built from the visible FAQ items on a page. */
export function faqPageJsonLd(items: readonly { q: string; lines: readonly string[] }[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.lines.join(" ") },
    })),
  };
}
