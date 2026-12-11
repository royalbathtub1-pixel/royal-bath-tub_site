import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Ticker from "@/components/site/Ticker";
import Collections from "@/components/site/Collections";
import Gallery from "@/components/site/Gallery";
import Engineering from "@/components/site/Engineering";
import Studio from "@/components/site/Studio";
import Process from "@/components/site/Process";
import Craft from "@/components/site/Craft";
import Consult from "@/components/site/Consult";
import { DESIGNS } from "@/lib/designs";
import { pageMeta, localBusinessLd, itemListLd, webSiteLd } from "@/lib/seo";
import JsonLd from "@/components/site/JsonLd";

export const Route = createFileRoute("/_site/")({
  head: () => {
    const meta = pageMeta({
      title: "Royal Bath Tub | Jacuzzi & Bathtub Manufacturer in Lahore, Pakistan",
      description:
        "Lahore bathtub & Jacuzzi manufacturer since 2009. 32 fixed moulds, 3 mm acrylic, 20 working days delivery across Pakistan. 2-year warranty, excluding motor.",
      path: "/",
      imageAlt: "Royal Bath Tub acrylic Jacuzzi bathtub",
    });
    return {
      ...meta,
      links: [
        ...(meta.links || []),
        {
          rel: "preload",
          as: "image",
          href: "/images/editorial/hero-bg.webp",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Home,
});

function Home() {
  return (
    <>
      <JsonLd data={webSiteLd()} />
      <JsonLd data={localBusinessLd()} />
      <JsonLd data={itemListLd(DESIGNS)} />
      <Hero />
      <Ticker />
      <Collections />
      <Gallery designs={DESIGNS} limit={6} />
      <Engineering />
      <Studio />
      <Process />
      <Craft />
      <Consult />
    </>
  );
}
