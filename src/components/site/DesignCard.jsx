import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { pkr } from "@/lib/format";
import { useProductImages } from "@/lib/product-images-context";
import { resolveProductImage } from "@/lib/product-images";
import { trackSelectItem } from "@/lib/analytics";

export default function DesignCard({ design, index, listId, listName, headingTag = "h3" }) {
  const { src, alt } = resolveProductImage(useProductImages(), design.slug);
  const Heading = headingTag;
  return (
    <Link
      to="/designs/$slug"
      params={{ slug: design.slug }}
      onClick={() => trackSelectItem(design, { listId, listName, index })}
      className="group block"
    >
      <div className="relative overflow-hidden bg-secondary">
        <Image
          src={src}
          alt={alt || design.name}
          width={800}
          height={1000}
          loading={index < 3 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : undefined}
          className="aspect-[4/5] w-full object-cover transition-transform group-hover:scale-[1.045]"
          style={{ transitionDuration: "1100ms", transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
        />
        <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/50">
          {String(index + 1).padStart(2, "0")} · {design.collectionName}
        </span>
        <span className="absolute bottom-4 right-4 translate-y-2 rounded-full bg-background/92 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View specs
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-t border-border pt-4">
        <div>
          <Heading className="text-[17px] font-medium tracking-[-0.02em]">{design.name}</Heading>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {design.dims}
            {design.jets > 0 ? ` · ${design.jets} jets` : " · Soaking"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[14px]">{pkr(design.price)}</p>
        </div>
      </div>
    </Link>
  );
}