import { HERO_IMAGE } from "@/lib/designs";
import { BUSINESS, SITE_URL } from "@/lib/business";

const SITE_NAME = "Royal Bath Tub";

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return undefined;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function pageMeta({
  title,
  description,
  path,
  image = HERO_IMAGE,
  imageAlt,
  type = "website",
  noindex = false,
}) {
  const fullTitle = title && title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = path ? toAbsoluteUrl(path) : undefined;
  const absoluteImage = toAbsoluteUrl(image);

  const meta = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_PK" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];

  if (noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  }
  if (canonicalUrl) {
    meta.push({ property: "og:url", content: canonicalUrl });
  }
  if (absoluteImage) {
    meta.push({ property: "og:image", content: absoluteImage });
    if (imageAlt) {
      meta.push({ property: "og:image:alt", content: imageAlt });
    }
    meta.push({ name: "twitter:image", content: absoluteImage });
  }

  const links = canonicalUrl ? [{ rel: "canonical", href: canonicalUrl }] : [];
  return { meta, links };
}

export const NOINDEX = {
  meta: [{ name: "robots", content: "noindex, nofollow" }],
};

export function webSiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS.name,
    alternateName: "RBT",
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.legalName, "Royal Bathtub"],
    description: `Factory-direct manufacturer of bathtubs and Jacuzzis in Lahore, Pakistan since ${BUSINESS.foundedYear}. 32 active moulds built from ${BUSINESS.sheetThickness} acrylic sheet, ${BUSINESS.deliveryDays} nationwide delivery, and a ${BUSINESS.warranty}.`,
    logo: toAbsoluteUrl("/logo/logo.webp"),
    image: toAbsoluteUrl(HERO_IMAGE),
    url: `${SITE_URL}/`,
    telephone: BUSINESS.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bedian Road, Dera Chahal",
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    hasMap: BUSINESS.googleMapsUrl,
    sameAs: [
      BUSINESS.social.instagram,
      BUSINESS.social.facebook,
      BUSINESS.googleMapsUrl,
    ],
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    foundingDate: BUSINESS.foundedYear,
    openingHours: "Mo-Sa 10:00-20:00",
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      merchantReturnLink: `${SITE_URL}/cancellation-and-returns`,
    },
  };
}

export function itemListLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: d.name,
      url: `${SITE_URL}/designs/${d.slug}`,
    })),
  };
}

export function collectionPageLd({ name, description, path, image, items }) {
  const url = toAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name,
    description,
    url,
    image: image ? toAbsoluteUrl(image) : undefined,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS.name,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((d, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: d.name,
        url: `${SITE_URL}/designs/${d.slug}`,
      })),
    },
  };
}

export function productLd(design) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: design.name,
    description: design.description,
    image: toAbsoluteUrl(design.image),
    sku: design.slug,
    material: `${BUSINESS.sheetThickness} Sanitary Acrylic`,
    url: `${SITE_URL}/designs/${design.slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: design.collectionName,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/designs/${design.slug}`,
      price: design.price,
      priceCurrency: "PKR",
      seller: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS.name,
      },
    },
  };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: {
        "@type": "WebPage",
        "@id": toAbsoluteUrl(item.path),
        name: item.name,
      },
    })),
  };
}

export function faqPageLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
