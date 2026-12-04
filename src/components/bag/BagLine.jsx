import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { pkr } from "@/lib/format";
import { addonById, GLOSSY_BLACK_NOTICE } from "@/lib/pricing";

export default function BagLine({ line, onQty, onRemove }) {
  const { key, design, config, calc, qty, lineConfirmedTotal } = line;
  const addonItems = config.addons.map((id) => addonById(id)).filter(Boolean);

  return (
    <div className="flex gap-5 border-b border-border py-6">
      <Link
        to="/designs/$slug"
        params={{ slug: design.slug }}
        className="w-24 shrink-0 sm:w-28"
      >
        <Image
          src={design.image}
          alt={design.name}
          className="aspect-[4/5] w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              to="/designs/$slug"
              params={{ slug: design.slug }}
              className="text-[15px] font-medium tracking-[-0.01em] hover:underline"
            >
              {design.name}
            </Link>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {design.dims}
              {design.isJacuzzi
                ? ` · ${design.baseJets + calc.extraJetsCount} jets (${design.baseJets} base + ${calc.extraJetsCount} extra)`
                : " · Soaking-only"}
            </p>
            {design.isJacuzzi && calc.finish && (
              <p className="mt-1 text-[12px] text-muted-foreground">
                Finish: {calc.hasUnconfirmedFinish ? GLOSSY_BLACK_NOTICE : `${calc.finish.label} (included)`}
              </p>
            )}
            {addonItems.length > 0 && (
              <p className="mt-1 text-[12px] text-muted-foreground">
                Accessories: {addonItems.map((a) => `${a.name} (+${pkr(a.price)})`).join(" · ")}
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-[14px] font-medium">
              {pkr(calc.hasUnconfirmedFinish ? calc.minEstimatedUnitTotal * qty : lineConfirmedTotal)}
              {calc.hasUnconfirmedFinish ? "+" : ""}
            </p>
            {calc.hasUnconfirmedFinish && (
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                Base: {pkr(lineConfirmedTotal)} · +PKR 20,000+ Black
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 rounded-full border border-border p-1">
            <button
              type="button"
              aria-label={`Reduce quantity of ${design.name}`}
              onClick={() => onQty(key, qty - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              −
            </button>
            <span className="w-5 text-center font-mono text-[12px]">{qty}</span>
            <button
              type="button"
              aria-label={`Increase quantity of ${design.name}`}
              onClick={() => onQty(key, qty + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => onRemove(key)}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
