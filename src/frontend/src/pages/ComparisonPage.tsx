import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GitCompare,
  Lightbulb,
  Plus,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAllProducts } from "../hooks/useProducts";
import type { Product } from "../hooks/useProducts";
import { getProductImageById } from "../utils/imageMapper";
import type { ProductCategory } from "../utils/imageMapper";

// ── Price range options ────────────────────────────────────────────────────────
type PriceRange = {
  label: string;
  min: number; // in INR
  max: number; // in INR (Infinity for "Above")
};

const PRICE_RANGES: PriceRange[] = [
  { label: "All Prices", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under ₹10,000", min: 0, max: 10_000 },
  { label: "₹10,000 – ₹30,000", min: 10_000, max: 30_000 },
  { label: "₹30,000 – ₹60,000", min: 30_000, max: 60_000 },
  { label: "₹60,000 – ₹1,00,000", min: 60_000, max: 1_00_000 },
  { label: "Above ₹1,00,000", min: 1_00_000, max: Number.POSITIVE_INFINITY },
];

export default function ComparisonPage() {
  const { products, loading } = useAllProducts();
  const [selected, setSelected] = useState<Product[]>([]);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [search, setSearch] = useState("");

  // ── Price range filter state (index into PRICE_RANGES) ──────────────────────
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);

  // ── Specific needs / recommendation state ──────────────────────────────────
  const [needs, setNeeds] = useState("");
  const [recommendation, setRecommendation] = useState<{
    product: Product;
    reason: string;
  } | null>(null);

  // Restore compare list from localStorage
  useEffect(() => {
    if (products.length === 0) return;
    const stored = JSON.parse(
      localStorage.getItem("compare-ids") || "[]",
    ) as string[];
    if (stored.length > 0) {
      const found = stored
        .map((id) => products.find((p) => String(p.id) === id))
        .filter(Boolean) as Product[];
      setSelected(found);
    }
  }, [products]);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const addProduct = (product: Product) => {
    if (selected.length >= 3) return;
    if (selected.find((p) => p.id === product.id)) return;
    const next = [...selected, product];
    setSelected(next);
    localStorage.setItem(
      "compare-ids",
      JSON.stringify(next.map((p) => String(p.id))),
    );
    setSelectorOpen(false);
    setSearch("");
    // Reset recommendation when list changes
    setRecommendation(null);
  };

  const removeProduct = (id: bigint) => {
    const next = selected.filter((p) => p.id !== id);
    setSelected(next);
    localStorage.setItem(
      "compare-ids",
      JSON.stringify(next.map((p) => String(p.id))),
    );
    setRecommendation(null);
  };

  const allSpecKeys = Array.from(
    new Set(selected.flatMap((p) => p.specs.map(([k]) => k))),
  );

  const getSpec = (product: Product, key: string) =>
    product.specs.find(([k]) => k === key)?.[1] ?? "—";

  /** Returns the index of the "best" product for a given spec key (numeric max). */
  const getBestIndexForSpec = (key: string): number | null => {
    if (selected.length < 2) return null;
    const values = selected.map((p) => getSpec(p, key));
    const nums = values.map((v) => {
      const n = Number.parseFloat(v.replace(/[^0-9.]/g, ""));
      return Number.isNaN(n) ? null : n;
    });
    if (nums.every((n) => n !== null)) {
      const maxVal = Math.max(...(nums as number[]));
      return nums.indexOf(maxVal);
    }
    return null;
  };

  /**
   * Filter products for the selector modal:
   * – Exclude already-selected products.
   * – Match the search query.
   * – Match the chosen price range (price * 83 = INR).
   */
  const activePriceRange = PRICE_RANGES[priceRangeIdx];
  const filteredProducts = products.filter((p) => {
    if (selected.find((s) => s.id === p.id)) return false;
    if (!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    const inr = p.price * 83;
    return (
      inr >= activePriceRange.min &&
      inr <
        (activePriceRange.max === Number.POSITIVE_INFINITY
          ? Number.MAX_VALUE
          : activePriceRange.max + 0.01)
    );
  });

  // ── AI-style recommendation ─────────────────────────────────────────────────
  const handleGetRecommendation = () => {
    if (selected.length < 2) return;

    const text = needs.toLowerCase();
    const budgetKeywords = [
      "cheap",
      "budget",
      "affordable",
      "economical",
      "less",
      "low price",
      "inexpensive",
    ];
    const isBudgetFocused = budgetKeywords.some((kw) => text.includes(kw));

    let best: Product;
    let reason: string;

    if (isBudgetFocused) {
      // Pick product with lowest price
      best = selected.reduce((a, b) => (a.price < b.price ? a : b));
      reason = `Based on your budget preference, **${best.name}** at ₹${(best.price * 83).toLocaleString("en-IN")} offers the most value for money among your selected products.`;
    } else {
      // Pick product with most features (quality proxy) – fallback to lowest price if equal
      best = selected.reduce((a, b) =>
        a.features.length >= b.features.length ? a : b,
      );
      reason = `Based on your needs, **${best.name}** is our top pick — it stands out with ${best.features.length} highlighted features and is perfectly matched to your requirements.`;
    }

    setRecommendation({ product: best, reason });
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* ── Page heading ──────────────────────────────────────────────── */}
        <div className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            Compare <span className="text-gradient-cyan">Gadgets</span>
          </h1>
          <p className="text-muted-foreground">
            Select up to 3 products to compare side-by-side
          </p>
        </div>

        {/* ── Price range chips ─────────────────────────────────────────── */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
            Filter by Price Range
          </p>
          <div className="flex flex-wrap gap-2">
            {PRICE_RANGES.map((range, idx) => (
              <button
                key={range.label}
                type="button"
                data-ocid="compare.price_range.select"
                onClick={() => setPriceRangeIdx(idx)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  priceRangeIdx === idx
                    ? "bg-cyan text-background border-cyan shadow-[0_0_12px_0_rgba(6,182,212,0.4)]"
                    : "bg-muted/40 border-border text-muted-foreground hover:border-cyan/50 hover:text-cyan"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Product slots ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {[0, 1, 2].map((slot) => {
            const product = selected[slot];
            return product ? (
              <div
                key={String(product.id)}
                data-ocid={`compare.item.${slot + 1}`}
                className="glass-card rounded-2xl overflow-hidden relative"
              >
                <button
                  type="button"
                  data-ocid={`compare.delete_button.${slot + 1}`}
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-background/80 border border-border flex items-center justify-center hover:border-destructive hover:text-destructive transition-all"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <img
                  src={getProductImageById(
                    product.id,
                    product.category as unknown as ProductCategory,
                  )}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4">
                  <h3 className="font-display font-semibold text-sm line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-cyan font-bold text-lg mt-1">
                    ₹{(product.price * 83).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ) : (
              <button
                key={`empty-${slot}`}
                type="button"
                data-ocid="compare.add_button"
                onClick={() => setSelectorOpen(true)}
                className="glass-card rounded-2xl aspect-square flex flex-col items-center justify-center gap-3 border-dashed hover:border-cyan/50 hover:bg-cyan/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-border group-hover:border-cyan/50 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-muted-foreground group-hover:text-cyan" />
                </div>
                <span className="text-sm text-muted-foreground group-hover:text-cyan">
                  Add Product
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Product selector modal ────────────────────────────────────── */}
        {selectorOpen && (
          <div
            data-ocid="compare.modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          >
            <div className="glass-card rounded-2xl w-full max-w-lg glow-border flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border shrink-0">
                <h3 className="font-display font-semibold">Select a Product</h3>
                <button
                  type="button"
                  data-ocid="compare.close_button"
                  onClick={() => {
                    setSelectorOpen(false);
                    setSearch("");
                  }}
                  className="hover:text-foreground text-muted-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="p-4 border-b border-border shrink-0">
                <input
                  data-ocid="compare.search_input"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-cyan/50"
                />
              </div>

              {/* Price range chips inside modal */}
              <div className="px-4 py-3 border-b border-border shrink-0">
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                  Price Range
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PRICE_RANGES.map((range, idx) => (
                    <button
                      key={range.label}
                      type="button"
                      data-ocid="compare.price_range.select"
                      onClick={() => setPriceRangeIdx(idx)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                        priceRangeIdx === idx
                          ? "bg-cyan text-background border-cyan"
                          : "bg-muted/40 border-border text-muted-foreground hover:border-cyan/50 hover:text-cyan"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product list */}
              <div className="overflow-y-auto p-2 flex-1">
                {loading ? (
                  <div className="space-y-2 p-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <p
                    data-ocid="compare.empty_state"
                    className="text-center py-8 text-muted-foreground text-sm"
                  >
                    No products match this range
                  </p>
                ) : (
                  filteredProducts.map((p) => (
                    <button
                      key={String(p.id)}
                      type="button"
                      onClick={() => addProduct(p)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all text-left group"
                    >
                      <img
                        src={getProductImageById(
                          p.id,
                          p.category as unknown as ProductCategory,
                        )}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {p.category as unknown as string}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-cyan shrink-0">
                        ₹{(p.price * 83).toLocaleString("en-IN")}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Comparison table ──────────────────────────────────────────── */}
        {selected.length >= 2 && (
          <div data-ocid="compare.table" className="mt-8">
            <h2 className="font-display text-2xl font-bold mb-6">
              Comparison <span className="text-gradient-cyan">Table</span>
            </h2>
            <div className="glass-card rounded-2xl overflow-hidden overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-5 py-5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground w-40">
                      Specification
                    </th>
                    {selected.map((p) => (
                      <th key={String(p.id)} className="px-5 py-5 text-left">
                        <div className="flex flex-col items-start gap-3">
                          <img
                            src={getProductImageById(
                              p.id,
                              p.category as unknown as ProductCategory,
                            )}
                            alt={p.name}
                            className="w-16 h-16 rounded-xl object-cover border border-border shadow-glow"
                          />
                          <div>
                            <div className="font-display font-semibold text-sm text-foreground line-clamp-2 leading-snug">
                              {p.name}
                            </div>
                            <div className="text-cyan font-bold text-base mt-0.5">
                              ₹{(p.price * 83).toLocaleString("en-IN")}
                            </div>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Price row */}
                  <tr className="border-b border-border bg-muted/20">
                    <td className="px-5 py-3.5 text-sm font-medium text-muted-foreground">
                      Price
                    </td>
                    {selected.map((p) => {
                      const minPrice = Math.min(
                        ...selected.map((s) => s.price),
                      );
                      const isBest = p.price === minPrice;
                      return (
                        <td
                          key={String(p.id)}
                          className={`px-5 py-3.5 text-sm transition-colors ${
                            isBest
                              ? "bg-cyan/5 border-l border-r border-cyan/15"
                              : ""
                          }`}
                        >
                          <span
                            className={`font-bold ${isBest ? "text-cyan" : "text-foreground"}`}
                          >
                            ₹{(p.price * 83).toLocaleString("en-IN")}
                          </span>
                          {isBest && (
                            <span className="ml-2 text-xs bg-cyan/10 text-cyan px-1.5 py-0.5 rounded">
                              <Trophy className="w-3 h-3 inline mr-0.5" />
                              Best
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Spec rows */}
                  {allSpecKeys.map((key, i) => {
                    const bestIdx = getBestIndexForSpec(key);
                    return (
                      <tr
                        key={key}
                        className={`border-b border-border last:border-0 ${
                          i % 2 === 0 ? "" : "bg-muted/20"
                        }`}
                      >
                        <td className="px-5 py-3.5 text-sm font-medium text-muted-foreground">
                          {key}
                        </td>
                        {selected.map((p, pIdx) => {
                          const isBest = bestIdx === pIdx;
                          return (
                            <td
                              key={String(p.id)}
                              className={`px-5 py-3.5 text-sm transition-colors ${
                                isBest
                                  ? "bg-cyan/5 border-l border-r border-cyan/15"
                                  : "text-foreground"
                              }`}
                            >
                              <span
                                className={
                                  isBest
                                    ? "text-cyan font-semibold"
                                    : "text-foreground"
                                }
                              >
                                {getSpec(p, key)}
                              </span>
                              {isBest && (
                                <Trophy className="w-3 h-3 inline ml-1.5 text-cyan opacity-60" />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ── Clear button ──────────────────────────────────────────── */}
            <div className="mt-6 flex justify-center">
              <Button
                data-ocid="compare.submit_button"
                className="bg-cyan text-background hover:bg-cyan-bright font-semibold btn-glow"
                onClick={() => {
                  setSelected([]);
                  setRecommendation(null);
                  setNeeds("");
                  localStorage.removeItem("compare-ids");
                }}
              >
                Clear Comparison
              </Button>
            </div>

            {/* ── Specific Needs / Comments ─────────────────────────────── */}
            <div className="mt-10 glass-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-full bg-cyan/10 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-4 h-4 text-cyan" />
                </div>
                <h3 className="font-display text-xl font-bold">
                  Tell us your{" "}
                  <span className="text-gradient-cyan">specific needs</span>
                </h3>
              </div>
              <p className="text-muted-foreground text-sm mb-5 ml-10.5">
                Describe what matters most to you and we'll suggest the best
                match from your selected products.
              </p>

              <Textarea
                data-ocid="compare.needs.textarea"
                value={needs}
                onChange={(e) => {
                  setNeeds(e.target.value);
                  // Clear old recommendation if user edits the comment
                  setRecommendation(null);
                }}
                placeholder="e.g. I need something lightweight for travel, with good battery life..."
                rows={4}
                className="w-full bg-muted/40 border-border focus:border-cyan/50 resize-none mb-4 text-sm"
              />

              <Button
                data-ocid="compare.needs.submit_button"
                disabled={needs.trim().length === 0}
                onClick={handleGetRecommendation}
                className="bg-cyan text-background hover:bg-cyan-bright font-semibold btn-glow flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4" />
                Get Recommendation
              </Button>

              {/* Recommendation result banner */}
              {recommendation && (
                <div
                  data-ocid="compare.recommendation.card"
                  className="mt-5 rounded-xl border border-cyan/30 bg-cyan/5 p-5 flex gap-4 items-start animate-in fade-in slide-in-from-bottom-2 duration-300"
                >
                  <img
                    src={getProductImageById(
                      recommendation.product.id,
                      recommendation.product
                        .category as unknown as ProductCategory,
                    )}
                    alt={recommendation.product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-cyan/20 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-cyan shrink-0" />
                      <span className="text-xs font-semibold text-cyan uppercase tracking-wider">
                        AI Recommendation
                      </span>
                    </div>
                    <p className="font-display font-bold text-foreground text-base">
                      {recommendation.product.name}
                    </p>
                    <p className="text-cyan font-semibold text-sm mt-0.5">
                      ₹
                      {(recommendation.product.price * 83).toLocaleString(
                        "en-IN",
                      )}
                    </p>
                    {/* Render the reason – strip ** markers and show as plain text */}
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                      {recommendation.reason.replace(/\*\*/g, "")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Empty state ───────────────────────────────────────────────── */}
        {selected.length === 0 && !loading && (
          <div
            data-ocid="compare.empty_state"
            className="text-center py-16 glass-card rounded-2xl"
          >
            <GitCompare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display font-semibold text-xl mb-2">
              No Products Selected
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Add up to 3 products to compare their specifications side-by-side
            </p>
            <Link to="/products">
              <Button className="bg-cyan text-background hover:bg-cyan-bright font-semibold btn-glow">
                Browse Products <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
