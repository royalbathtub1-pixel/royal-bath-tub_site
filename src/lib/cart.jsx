import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getDesign } from "@/lib/designs";
import { calculateConfigPrice, sanitizeConfiguration } from "@/lib/pricing";

const CartContext = createContext(null);
const STORAGE_KEY = "rbt.bag.v3";

export function bagLineKey(slug, config = {}) {
  const finish = config.finish || "none";
  const extraJets = Number(config.extraJets) || 0;
  const addons = [...(config.addons || [])].sort().join(",");
  return `${slug}|${finish}|jets:${extraJets}|${addons}`;
}

export function resolveBagLines(rawItems = []) {
  const resolved = [];
  for (const item of rawItems) {
    const design = getDesign(item.slug);
    if (!design) continue;
    const config = sanitizeConfiguration(design, {
      finish: item.finish,
      addons: item.addons,
      extraJets: item.extraJets,
    });
    const calc = calculateConfigPrice(design, config);
    const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
    const key = bagLineKey(design.slug, config);
    resolved.push({
      key,
      slug: design.slug,
      design,
      config,
      calc,
      qty,
      lineConfirmedTotal: calc.confirmedUnitTotal * qty,
    });
  }
  return resolved;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // Re-sanitize stored items against canonical product data (never trust stored prices).
          const cleaned = resolveBagLines(parsed).map((line) => ({
            slug: line.slug,
            finish: line.config.finish,
            addons: line.config.addons,
            extraJets: line.config.extraJets,
            qty: line.qty,
          }));
          setItems(cleaned);
        }
      }
    } catch {
      /* ignore unreadable bag */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore storage quota errors */
    }
  }, [items, ready]);

  const value = useMemo(() => {
    const resolvedItems = resolveBagLines(items);
    const count = resolvedItems.reduce((n, i) => n + i.qty, 0);
    const confirmedSubtotal = resolvedItems.reduce((n, i) => n + i.lineConfirmedTotal, 0);
    const minEstimatedSubtotal = resolvedItems.reduce(
      (n, i) => n + i.calc.minEstimatedUnitTotal * i.qty,
      0
    );
    const hasUnconfirmedFinish = resolvedItems.some((i) => i.calc.hasUnconfirmedFinish);

    return {
      items: resolvedItems,
      count,
      confirmedSubtotal,
      minEstimatedSubtotal,
      hasUnconfirmedFinish,
      add(input) {
        const design = getDesign(input.slug);
        if (!design) return;
        const clean = sanitizeConfiguration(design, input);
        const qtyToAdd = Math.max(1, Math.floor(Number(input.qty) || 1));
        const targetKey = bagLineKey(design.slug, clean);

        setItems((prev) => {
          const existingIdx = prev.findIndex(
            (i) => bagLineKey(i.slug, i) === targetKey
          );
          if (existingIdx !== -1) {
            return prev.map((i, idx) =>
              idx === existingIdx ? { ...i, qty: i.qty + qtyToAdd } : i
            );
          }
          return [
            ...prev,
            {
              slug: design.slug,
              finish: clean.finish,
              addons: clean.addons,
              extraJets: clean.extraJets,
              qty: qtyToAdd,
            },
          ];
        });
      },
      setQty(lineKey, qty) {
        const nextQty = Math.max(1, Math.floor(Number(qty) || 1));
        setItems((prev) =>
          prev.map((i) =>
            bagLineKey(i.slug, i) === lineKey ? { ...i, qty: nextQty } : i
          )
        );
      },
      remove(lineKey) {
        setItems((prev) => prev.filter((i) => bagLineKey(i.slug, i) !== lineKey));
      },
      clear() {
        setItems([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
