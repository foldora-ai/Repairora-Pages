import { absoluteUrl, product, site } from "@/config/product";

export interface FaqItem {
  q: string;
  a: string;
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: `${site.url}/`,

    parentOrganization: {
      "@type": "Organization",
      "@id": "https://computoraai.com/#organization",
      name: "Computora AI",
      url: "https://computoraai.com/",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: site.supportEmail,
      contactType: "customer support",
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };
}

export function softwareApplicationSchema() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    name: product.productName,
    url: `${site.url}/`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: product.platforms.supported.join(", "),
    softwareRequirements: product.platforms.requirements.join(", "),

    description:
      "Repairora helps inspect Windows PC health, storage, startup apps and selected temporary-file maintenance.",
    featureList: product.claims,
    offers: {
      "@type": "Offer",
      price: product.price.amount.toFixed(2),
      priceCurrency: product.price.currency,
      availability: "https://schema.org/InStock",
      url: "https://computora.gumroad.com/l/repairora",
    },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function homepagePageSchema() {
  return {
    "@type": "WebPage",
    "@id": `${site.url}/#webpage`,
    url: `${site.url}/`,
    name: "Repairora | Windows PC Diagnostics & Maintenance",
    description:
      "Inspect Windows PC health, disk usage, duplicate files and startup apps. Buy Repairora on Gumroad for $39.99 USD once. License keys are emailed manually.",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#software` },

    inLanguage: "en",
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; route?: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.route ?? ""),
    })),
  };
}

export function homepageSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(),
      homepagePageSchema(),
      softwareApplicationSchema(),
      faqSchema(faqs),
    ],
  };
}

