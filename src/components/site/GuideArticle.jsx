import { Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { SITE_URL } from "@/lib/business";
import { breadcrumbLd } from "@/lib/seo";

export default function GuideArticle({
  slug,
  eyebrow,
  title,
  intro,
  date = "December 2026",
  datePublished = "2026-12-04",
  sections,
  related,
  children,
}) {
  const cleanTitle = title.replace(/\.$/, "");
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cleanTitle,
    description: intro,
    datePublished,
    author: { "@type": "Organization", name: "Royal Bath Tub" },
    publisher: { "@type": "Organization", name: "Royal Bath Tub" },
    mainEntityOfPage: `${SITE_URL}/guides/${slug}`,
  };

  const breadcrumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: cleanTitle, path: `/guides/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbs} />
      <div className="shell pt-[96px] lg:pt-[116px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/guides" className="transition-colors hover:text-foreground">
            Guides
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{cleanTitle}</span>
        </nav>
      </div>
      <PageIntro eyebrow={eyebrow} title={title} body={intro} />
      <article className="shell max-w-[720px] pb-24 lg:pb-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {date}
        </p>
        <div className="mt-10 space-y-12">
          {sections.map((s) => (
            <Reveal key={s.h}>
              <h2 className="text-[22px] tracking-[-0.02em]">{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i} className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                  {para}
                </p>
              ))}
            </Reveal>
          ))}
        </div>

        {children}

        {related && related.length > 0 && (
          <div className="mt-16 border-t border-border pt-8">
            <p className="meta">Keep reading</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link key={r.label} to={r.to} search={r.search} className="btn btn-ghost">
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
