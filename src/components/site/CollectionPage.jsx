import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import DesignCard from "@/components/site/DesignCard";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { COLLECTIONS, DESIGNS, getCollection } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";
import { pkr } from "@/lib/format";
import { breadcrumbLd, collectionPageLd, faqPageLd } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { trackViewItemList } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const TYPE_FILTERS = [
  { value: undefined, label: "All types" },
  { value: "soaking", label: "Soaking-only" },
  { value: "jacuzzi", label: "Jacuzzi (4 base jets)" },
];

const SIZE_FILTERS = [
  { value: undefined, label: "Any size" },
  { value: "compact", label: "Compact ≤50 in" },
  { value: "medium", label: "Medium 51–60 in" },
  { value: "large", label: "Large 60+ in" },
];

const PRICE_FILTERS = [
  { value: undefined, label: "Any price" },
  { value: "under240", label: "Under 240k" },
  { value: "mid", label: "240k–270k" },
  { value: "over270", label: "270k+" },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price · low to high" },
  { value: "price-desc", label: "Price · high to low" },
  { value: "name", label: "Name · A–Z" },
];

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function inSize(d, value) {
  if (!value) return true;
  const maxDim = d.maxDimension || 0;
  if (value === "compact") return maxDim <= 50;
  if (value === "medium") return maxDim > 50 && maxDim <= 60;
  if (value === "large") return maxDim > 60;
  return true;
}

function inPrice(d, value) {
  if (!value) return true;
  const p = d.price;
  if (value === "under240") return p < 240000;
  if (value === "mid") return p >= 240000 && p <= 270000;
  if (value === "over270") return p > 270000;
  return true;
}

export default function CollectionPage({
  collectionSlug,
  editorialIntro,
  highlights,
  editorialSections,
  faqs,
  guideLinks,
}) {
  const collection = getCollection(collectionSlug);
  const collectionDesigns = useMemo(
    () => DESIGNS.filter((d) => d.collection === collectionSlug),
    [collectionSlug]
  );

  useEffect(() => {
    trackViewItemList({
      listId: collection.slug,
      listName: collection.name,
      designs: collectionDesigns,
    });
  }, [collection.slug, collection.name, collectionDesigns]);

  const hasBothTypes = useMemo(
    () => new Set(collectionDesigns.map((d) => d.functionalType)).size > 1,
    [collectionDesigns]
  );

  const [functionalType, setFunctionalType] = useState(undefined);
  const [size, setSize] = useState(undefined);
  const [price, setPrice] = useState(undefined);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = collectionDesigns.filter((d) => {
      if (functionalType && d.functionalType !== functionalType) return false;
      if (!inSize(d, size)) return false;
      if (!inPrice(d, price)) return false;
      if (needle && !`${d.name} ${d.size}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [collectionDesigns, functionalType, size, price, sort, query]);

  const breadcrumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Designs", path: "/designs" },
    { name: collection.name, path: collection.path },
  ]);

  const otherCollections = COLLECTIONS.filter((c) => c.slug !== collectionSlug);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd
        data={collectionPageLd({
          name: collection.name,
          description: editorialIntro || collection.blurb,
          path: collection.path,
          image: collection.image,
          items: collectionDesigns,
        })}
      />
      {faqs && faqs.length > 0 && <JsonLd data={faqPageLd(faqs)} />}

      <div className="shell pt-[96px] lg:pt-[116px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/designs" className="transition-colors hover:text-foreground">
            Designs
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{collection.name}</span>
        </nav>
      </div>

      <PageIntro
        eyebrow={`Collection ${collection.index} · ${collection.moulds} moulds`}
        title={collection.name}
        body={editorialIntro || collection.blurb}
      />

      <div className="shell">
        {highlights && highlights.length > 0 && (
          <div className="mb-10 grid gap-px border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.k} className="bg-background px-5 py-5">
                <p className="meta">{item.k}</p>
                <p className="mt-2 text-[13.5px] text-foreground">{item.v}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-6 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
          <input
            aria-label={`Search ${collection.name} by name`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${collection.name.toLowerCase()}…`}
            className="field max-w-[280px]"
          />
          <div className="flex items-center gap-3">
            <label htmlFor="collection-sort" className="meta hidden sm:block">
              Sort
            </label>
            <select
              id="collection-sort"
              aria-label={`Sort ${collection.name}`}
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="min-h-[40px] rounded-full border border-border bg-background px-4 py-2 text-[11px] uppercase tracking-[0.12em] focus:border-foreground focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {hasBothTypes && (
            <FilterRow label="Type">
              {TYPE_FILTERS.map((f) => (
                <Chip
                  key={f.label}
                  active={functionalType === f.value}
                  onClick={() => setFunctionalType(f.value)}
                >
                  {f.label}
                </Chip>
              ))}
            </FilterRow>
          )}
          <FilterRow label="Size">
            {SIZE_FILTERS.map((f) => (
              <Chip key={f.label} active={size === f.value} onClick={() => setSize(f.value)}>
                {f.label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Price">
            {PRICE_FILTERS.map((f) => (
              <Chip key={f.label} active={price === f.value} onClick={() => setPrice(f.value)}>
                {f.label}
              </Chip>
            ))}
          </FilterRow>
        </div>

        <p className="mt-8 meta">
          {results.length} {results.length === 1 ? "design" : "designs"} · Starting from{" "}
          {pkr(collection.from)}
        </p>

        {results.length === 0 ? (
          <p className="border-y border-border py-16 text-center text-[13px] text-muted-foreground">
            No moulds in {collection.name} match those filters.{" "}
            <button
              type="button"
              onClick={() => {
                setFunctionalType(undefined);
                setSize(undefined);
                setPrice(undefined);
                setQuery("");
              }}
              className="underline underline-offset-4 hover:text-foreground"
            >
              Clear filters
            </button>
          </p>
        ) : (
          <div className="grid gap-x-6 gap-y-14 pb-20 sm:grid-cols-2 lg:grid-cols-3 lg:pb-28">
            {results.map((design, i) => (
              <Reveal key={design.slug} delay={(i % 3) * 0.05} className={cn(i % 2 === 1 && "sm:mt-10")}>
                <DesignCard
                  design={design}
                  index={i}
                  listId={collection.slug}
                  listName={collection.name}
                  headingTag="h2"
                />
              </Reveal>
            ))}
          </div>
        )}

        {editorialSections && editorialSections.length > 0 && (
          <section className="border-t border-border py-16 lg:py-20">
            <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
              {editorialSections.map((sec) => (
                <div key={sec.h} className="space-y-3">
                  <h2 className="text-[19px] font-medium tracking-[-0.02em]">{sec.h}</h2>
                  {sec.p.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[14.5px] leading-[1.8] text-muted-foreground"
                    >
                      {para}
                    </p>
                  ))}
                  {sec.links && sec.links.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[13px]">
                      {sec.links.map((lnk) => (
                        <Link
                          key={lnk.to}
                          to={lnk.to}
                          className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                        >
                          {lnk.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {guideLinks && guideLinks.length > 0 && (
              <div className="mt-12 border-t border-border pt-8">
                <p className="meta">Related guides &amp; factory ordering</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {guideLinks.map((g) => (
                    <Link key={g.to} to={g.to} className="btn btn-outline">
                      {g.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {faqs && faqs.length > 0 && (
          <section className="border-t border-border py-16 lg:py-20">
            <p className="eyebrow">Frequently asked questions</p>
            <h2 className="mt-4 max-w-[24ch] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]">
              {collection.name} buying answers.
            </h2>
            <Accordion type="single" collapsible className="mt-8 max-w-[860px]">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`col-faq-${i}`} className="border-b border-border">
                  <AccordionTrigger className="py-5 text-left text-[15.5px] tracking-[-0.01em] hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent
                    forceMount
                    className="pb-5 text-[14px] leading-[1.8] text-muted-foreground data-[state=closed]:hidden"
                  >
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        <div className="border-t border-border py-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="meta">Explore more collections</p>
              <p className="mt-2 text-[14px] text-muted-foreground">
                Built from {BUSINESS.sheetThickness} acrylic sheet in Lahore · {BUSINESS.deliveryDays}{" "}
                total delivery time · {BUSINESS.warranty}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {otherCollections.map((c) => (
                <Link key={c.slug} to={c.path} className="btn btn-outline">
                  {c.name} ({c.moulds})
                </Link>
              ))}
              <Link to="/designs" className="btn btn-ghost">
                All 32 moulds
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FilterRow({ label, children }) {
  return (
    <div className="flex items-start gap-4">
      <span className="meta mt-2.5 w-[82px] shrink-0">{label}</span>
      <div className="no-scrollbar flex flex-wrap gap-2 overflow-x-auto">{children}</div>
    </div>
  );
}
