import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import DesignCard from "@/components/site/DesignCard";
import Reveal from "@/components/site/Reveal";
import { COLLECTIONS, DESIGNS, getCollection } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";
import { cn } from "@/lib/utils";
import { pageMeta, itemListLd, breadcrumbLd } from "@/lib/seo";
import { trackViewItemList } from "@/lib/analytics";
import JsonLd from "@/components/site/JsonLd";

export const Route = createFileRoute("/_site/designs/")({
  validateSearch: (search) => ({
    collection: typeof search.collection === "string" ? search.collection : undefined,
  }),
  beforeLoad: ({ search }) => {
    if (search.collection) {
      const target = getCollection(search.collection);
      if (target) {
        throw redirect({
          to: target.path,
          statusCode: 308,
        });
      }
    }
  },
  head: () =>
    pageMeta({
      title: "Bathtub & Jacuzzi Designs | Royal Bath Tub",
      description:
        "Freestanding bathtubs, corner Jacuzzis, and rectangular Jacuzzis. Filter by collection, type, size, and price in PKR across all 32 active moulds.",
      path: "/designs",
    }),
  component: DesignsPage,
});

const COLLECTION_FILTERS = [{ slug: undefined, name: "All" }].concat(COLLECTIONS);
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

function DesignsPage() {
  const { collection: initial } = Route.useSearch();
  const [collection, setCollection] = useState(initial);
  const [functionalType, setFunctionalType] = useState(undefined);
  const [size, setSize] = useState(undefined);
  const [price, setPrice] = useState(undefined);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");

  useEffect(() => {
    trackViewItemList({
      listId: "all_designs",
      listName: "All Designs",
      designs: DESIGNS,
    });
  }, []);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = DESIGNS.filter((d) => {
      if (collection && d.collection !== collection) return false;
      if (functionalType && d.functionalType !== functionalType) return false;
      if (!inSize(d, size)) return false;
      if (!inPrice(d, price)) return false;
      if (needle && !`${d.name} ${d.collectionName}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [collection, functionalType, size, price, sort, query]);

  const active = COLLECTIONS.find((c) => c.slug === collection);

  return (
    <>
      <JsonLd data={itemListLd(DESIGNS)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Designs", path: "/designs" },
        ])}
      />
      <div className="shell pt-[96px] lg:pt-[116px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Designs</span>
        </nav>
      </div>
      <PageIntro
        eyebrow="The catalogue"
        title={active ? active.name : "32 active moulds."}
        body={
          active
            ? active.blurb
            : `Every active mould manufactured by Royal Bath Tub in Lahore. Factory-direct pricing, ${BUSINESS.sheetThickness} acrylic sheet, ${BUSINESS.deliveryDays} nationwide delivery across Pakistan.`
        }
      />

      <div className="shell">
        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
          <span className="meta">Collections</span>
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              to={c.path}
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              {c.name} ({c.moulds})
            </Link>
          ))}
          <Link
            to="/guides/jacuzzi-prices-pakistan"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            Prices &amp; Ordering
          </Link>
        </div>

        <div className="flex flex-col gap-6 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
          <input
            aria-label="Search designs by name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name…"
            className="field max-w-[260px]"
          />
          <div className="flex items-center gap-3">
            <label htmlFor="design-sort" className="meta hidden sm:block">
              Sort
            </label>
            <select
              id="design-sort"
              aria-label="Sort designs"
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
          <FilterRow label="Collection">
            {COLLECTION_FILTERS.map((f) => (
              <Chip
                key={f.slug || "all"}
                active={collection === f.slug}
                onClick={() => setCollection(f.slug)}
              >
                {f.name}
              </Chip>
            ))}
          </FilterRow>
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
          {results.length} {results.length === 1 ? "design" : "designs"}
        </p>

        {results.length === 0 ? (
          <p className="border-y border-border py-16 text-center text-[13px] text-muted-foreground">
            No moulds match those filters.{" "}
            <button
              type="button"
              onClick={() => {
                setCollection(undefined);
                setFunctionalType(undefined);
                setSize(undefined);
                setPrice(undefined);
                setQuery("");
              }}
              className="underline underline-offset-4 hover:text-foreground"
            >
              Clear all
            </button>
          </p>
        ) : (
          <div className="grid gap-x-6 gap-y-14 pb-24 sm:grid-cols-2 lg:grid-cols-3 lg:pb-32">
            {results.map((design, i) => (
              <Reveal key={design.slug} delay={(i % 3) * 0.05} className={cn(i % 2 === 1 && "sm:mt-10")}>
                <DesignCard design={design} index={i} listId="all_designs" listName="All Designs" headingTag="h2" />
              </Reveal>
            ))}
          </div>
        )}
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
