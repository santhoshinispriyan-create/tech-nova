/**
 * AISearchSection — AI-powered product search displayed prominently on the homepage.
 * Filters products from the backend in real-time by matching query words against
 * product name, description, and category.
 */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Loader2,
  Search,
  ShoppingCart,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useContext, useRef, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { useAllProducts } from "../hooks/useProducts";
import {
  type ProductCategory,
  getProductImageById,
} from "../utils/imageMapper";

// Suggested search chips to help users discover products
const SUGGESTED_QUERIES = [
  "smartwatch under ₹20,000",
  "best laptop for students",
  "wireless earbuds",
  "gaming headset",
  "5G smartphone",
];

// Format price in Indian Rupees
function formatINR(price: number | bigint) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));
}

// Star row component
function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={String(i)}
          className={`w-3.5 h-3.5 ${
            i < Math.round(count)
              ? "fill-amber-400 text-amber-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function AISearchSection() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [thinking, setThinking] = useState(false);
  const { products, loading } = useAllProducts();
  const cartCtx = useContext(CartContext);
  const inputRef = useRef<HTMLInputElement>(null);

  // Trigger the AI search with a brief thinking delay
  const handleSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setThinking(true);
    setTimeout(() => {
      setActiveQuery(trimmed);
      setThinking(false);
    }, 700);
  };

  // Filter products based on active query words
  const results = activeQuery
    ? products.filter((product) => {
        const words = activeQuery.toLowerCase().split(/\s+/).filter(Boolean);
        const categoryKey = Object.keys(product.category)[0] ?? "";
        const haystack =
          `${product.name} ${product.description} ${categoryKey}`.toLowerCase();
        return words.some((word) => haystack.includes(word));
      })
    : [];

  const displayedResults = results.slice(0, 9);
  const hasMore = results.length > 9;

  const handleClear = () => {
    setQuery("");
    setActiveQuery("");
    setThinking(false);
    inputRef.current?.focus();
  };

  return (
    <section
      data-ocid="ai_search.section"
      className="py-16 bg-gradient-to-br from-white via-sky-50 to-blue-50 border-b border-blue-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-blue-200">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Search
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a4a] tracking-tight font-display">
            Find Your Perfect Gadget
          </h2>
          <p className="mt-3 text-sm text-slate-500 max-w-md mx-auto">
            Describe what you&apos;re looking for and our AI will surface the
            best matches from our catalog.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 bg-white rounded-2xl border border-blue-200 shadow-lg shadow-blue-100/50 px-4 py-2">
            <Sparkles className="w-5 h-5 text-blue-400 shrink-0" />
            <Input
              ref={inputRef}
              data-ocid="ai_search.search_input"
              className="flex-1 border-none shadow-none focus-visible:ring-0 bg-transparent text-[#0f2a4a] placeholder:text-slate-400 text-sm"
              placeholder="e.g. wireless earbuds under ₹5,000…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch(query);
              }}
            />
            {query && (
              <button
                type="button"
                data-ocid="ai_search.close_button"
                onClick={handleClear}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <Button
              data-ocid="ai_search.primary_button"
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 shrink-0"
              onClick={() => handleSearch(query)}
              disabled={thinking || loading}
            >
              <Search className="w-4 h-4 mr-1.5" />
              Search
            </Button>
          </div>

          {/* Suggested Chips */}
          <div className="flex flex-wrap gap-2 mt-3 justify-center">
            {SUGGESTED_QUERIES.map((chip) => (
              <button
                key={chip}
                type="button"
                data-ocid="ai_search.button"
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors shadow-sm cursor-pointer"
                onClick={() => {
                  setQuery(chip);
                  handleSearch(chip);
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Thinking state */}
        {thinking && (
          <div
            data-ocid="ai_search.loading_state"
            className="flex items-center justify-center gap-3 mt-10 text-blue-600"
          >
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm font-medium">Searching with AI…</span>
          </div>
        )}

        {/* Results */}
        {!thinking && activeQuery && (
          <div className="mt-10">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-[#0f2a4a]">
                  {results.length}
                </span>{" "}
                result{results.length !== 1 ? "s" : ""} for &ldquo;
                <span className="text-blue-600">{activeQuery}</span>&rdquo;
              </p>
              {activeQuery && (
                <button
                  type="button"
                  data-ocid="ai_search.cancel_button"
                  onClick={handleClear}
                  className="text-xs text-slate-400 hover:text-slate-600 underline underline-offset-2 transition-colors"
                >
                  Clear results
                </button>
              )}
            </div>

            {/* Empty state */}
            {results.length === 0 && (
              <div
                data-ocid="ai_search.empty_state"
                className="text-center py-16 bg-white rounded-2xl border border-blue-100"
              >
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-[#0f2a4a] font-semibold text-lg">
                  No gadgets found
                </p>
                <p className="text-slate-500 text-sm mt-1 mb-5">
                  Try different keywords or browse all products.
                </p>
                <Link to="/products">
                  <Button
                    variant="outline"
                    className="border-blue-300 text-blue-700 hover:bg-blue-50"
                  >
                    Browse All Products
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
              </div>
            )}

            {/* Results grid */}
            {results.length > 0 && (
              <>
                <div
                  data-ocid="ai_search.list"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {displayedResults.map((product, idx) => {
                    const categoryKey = Object.keys(
                      product.category,
                    )[0] as ProductCategory;
                    const imgSrc = getProductImageById(product.id, categoryKey);
                    const rating = Number(
                      (product as { rating?: number }).rating ?? 4.2,
                    );

                    return (
                      <div
                        key={String(product.id)}
                        data-ocid={`ai_search.item.${idx + 1}`}
                        className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col"
                      >
                        {/* Image */}
                        <div className="relative h-44 overflow-hidden bg-slate-50">
                          <img
                            src={imgSrc}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                          {/* Category badge */}
                          <span className="absolute top-2 left-2">
                            <Badge className="bg-blue-600/90 text-white text-[10px] px-2 py-0.5 border-none">
                              {categoryKey}
                            </Badge>
                          </span>
                        </div>

                        {/* Content */}
                        <div className="p-4 flex flex-col flex-1 gap-1.5">
                          <h3 className="font-semibold text-[#0f2a4a] text-sm leading-tight line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>

                          {/* Rating */}
                          <div className="flex items-center gap-1.5 mt-1">
                            <StarRow count={rating} />
                            <span className="text-xs text-slate-500">
                              {rating.toFixed(1)}
                            </span>
                          </div>

                          {/* Price */}
                          <p className="text-base font-bold text-blue-700 mt-0.5">
                            {formatINR(product.price)}
                          </p>

                          {/* Actions */}
                          <div className="flex gap-2 mt-auto pt-2">
                            <Link
                              to="/products/$id"
                              params={{ id: String(product.id) }}
                              data-ocid={`ai_search.link.${idx + 1}`}
                              className="flex-1"
                            >
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full border-blue-200 text-blue-700 hover:bg-blue-50 text-xs"
                              >
                                Details
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              data-ocid={`ai_search.button.${idx + 1}`}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs"
                              onClick={() => cartCtx?.addToCart(product)}
                            >
                              <ShoppingCart className="w-3.5 h-3.5 mr-1" />
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* View all */}
                {hasMore && (
                  <div className="text-center mt-8">
                    <Link to="/products">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                        View All {results.length} Results
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
