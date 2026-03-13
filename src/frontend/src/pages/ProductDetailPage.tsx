import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Cpu,
  GitCompare,
  Headphones,
  Loader2,
  MessageSquare,
  Monitor,
  Scale,
  ShoppingCart,
  Star,
  Watch,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { useProductById } from "../hooks/useProducts";
import { useReviews } from "../hooks/useReviews";
import { getProductImageById } from "../utils/imageMapper";
import type { ProductCategory } from "../utils/imageMapper";

const categoryIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Smartphone: Cpu,
  Laptop: Monitor,
  Smartwatch: Watch,
  Accessory: Headphones,
};

const categoryColors: Record<string, string> = {
  Smartphone: "bg-cyan/10 text-cyan border-cyan/20",
  Laptop: "bg-purple/10 text-purple-bright border-purple/20",
  Smartwatch: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Accessory: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          className="p-0.5 transition-transform hover:scale-110"
          aria-label={`${n} star`}
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              n <= (hovered || value)
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-4 h-4 ${
            n <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const rawId = params.id as string | undefined;
  const productId = rawId ? BigInt(rawId) : null;
  const { product, loading, error } = useProductById(productId);
  const {
    reviews,
    loading: revLoading,
    submitting,
    addReview,
  } = useReviews(productId);
  const { addToCart } = useCart();
  const [addedToCompare, setAddedToCompare] = useState(false);

  // Review form state
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");

  const handleAddToCompare = () => {
    if (!product) return;
    const stored = JSON.parse(
      localStorage.getItem("compare-ids") || "[]",
    ) as string[];
    if (stored.length >= 3) {
      toast.error("You can compare up to 3 products at a time.");
      return;
    }
    const idStr = String(product.id);
    if (stored.includes(idStr)) {
      toast.info("Already in comparison list.");
      return;
    }
    localStorage.setItem("compare-ids", JSON.stringify([...stored, idStr]));
    setAddedToCompare(true);
    toast.success("Added to comparison!");
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    toast.success("Added to cart!");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (reviewRating === 0) {
      toast.error("Please select a star rating.");
      return;
    }
    if (!reviewComment.trim()) {
      toast.error("Please write a comment.");
      return;
    }
    try {
      await addReview(reviewName.trim(), reviewRating, reviewComment.trim());
      setReviewName("");
      setReviewRating(0);
      setReviewComment("");
      toast.success("Review submitted!");
    } catch {
      toast.error("Failed to submit review.");
    }
  };

  if (loading) {
    return (
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <Skeleton className="h-5 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Skeleton className="aspect-square rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 text-center py-24">
          <p
            data-ocid="product.error_state"
            className="text-destructive text-lg"
          >
            {error || "Product not found"}
          </p>
          <Button
            onClick={() => navigate({ to: "/products" })}
            className="mt-4"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const catStr = product.category as unknown as string;
  const img = getProductImageById(product.id, catStr as ProductCategory);
  const CategoryIcon = categoryIcons[catStr] || Cpu;
  const categoryColor = categoryColors[catStr] || categoryColors.Smartphone;

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length
      : 0;

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to="/products"
            className="hover:text-foreground transition-colors"
          >
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground line-clamp-1 max-w-xs">
            {product.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-cyan mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        <div
          data-ocid="product.detail.panel"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          <div className="glass-card rounded-2xl overflow-hidden aspect-square">
            <img
              src={img}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge
                  variant="outline"
                  className={`flex items-center gap-1.5 ${categoryColor}`}
                >
                  <CategoryIcon className="w-3.5 h-3.5" />
                  {catStr}
                </Badge>
                {product.featured && (
                  <Badge className="bg-cyan/10 text-cyan border-cyan/20">
                    <Star className="w-3 h-3 mr-1" fill="currentColor" />
                    Featured
                  </Badge>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                {product.name}
              </h1>
              <div className="mt-3 text-4xl font-display font-bold text-gradient-cyan">
                ₹{(product.price * 83).toLocaleString("en-IN")}
              </div>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <StarDisplay rating={Math.round(avgRating)} />
                  <span className="text-sm text-muted-foreground">
                    {avgRating.toFixed(1)} ({reviews.length} review
                    {reviews.length !== 1 ? "s" : ""})
                  </span>
                </div>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {product.features.length > 0 && (
              <div>
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-cyan mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-cyan/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-cyan" />
                      </div>
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                data-ocid="product.add_cart.button"
                onClick={handleAddToCart}
                className="flex-1 bg-cyan text-background hover:bg-cyan-bright font-semibold btn-glow glow-border"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                data-ocid="compare.add_button"
                onClick={handleAddToCompare}
                disabled={addedToCompare}
                className="flex-1 border-border hover:border-cyan/50 hover:text-cyan hover:bg-cyan/5 transition-all"
              >
                <GitCompare className="w-4 h-4 mr-2" />
                {addedToCompare ? "Added to Compare" : "Add to Compare"}
              </Button>
            </div>

            <Link to="/compare">
              <Button
                variant="ghost"
                size="sm"
                className="text-cyan hover:text-cyan-bright w-full"
              >
                <Scale className="w-4 h-4 mr-2" />
                View Comparison
              </Button>
            </Link>
          </div>
        </div>

        {product.specs.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold mb-6">
              Full <span className="text-gradient-cyan">Specifications</span>
            </h2>
            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full">
                <tbody>
                  {product.specs.map(([key, value], i) => (
                    <tr
                      key={`spec-${key}`}
                      className={`border-b border-border last:border-0 ${
                        i % 2 === 0 ? "bg-muted/20" : ""
                      }`}
                    >
                      <td className="px-5 py-3.5 text-sm font-medium text-muted-foreground w-2/5">
                        {key}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-foreground">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Reviews Section ───────────────────────────────── */}
        <div data-ocid="reviews.section" className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="w-6 h-6 text-cyan" />
            <h2 className="font-display text-2xl font-bold">
              Customer <span className="text-gradient-cyan">Reviews</span>
            </h2>
            {reviews.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan text-sm font-semibold">
                {reviews.length}
              </span>
            )}
          </div>

          {/* Average rating summary */}
          {reviews.length > 0 && (
            <div className="glass-card rounded-2xl p-6 mb-6 flex items-center gap-6">
              <div className="text-center">
                <div className="font-display text-5xl font-bold text-foreground">
                  {avgRating.toFixed(1)}
                </div>
                <StarDisplay rating={Math.round(avgRating)} />
                <p className="text-xs text-muted-foreground mt-1">
                  {reviews.length} review{reviews.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex-1 space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter(
                    (r) => Number(r.rating) === star,
                  ).length;
                  const pct =
                    reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-4 text-right text-muted-foreground">
                        {star}
                      </span>
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                      <div className="flex-1 h-2 bg-muted/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-muted-foreground">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Review list */}
          {revLoading ? (
            <div data-ocid="reviews.loading_state" className="space-y-4 mb-8">
              {[1, 2].map((i) => (
                <div key={i} className="glass-card rounded-2xl p-5 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-12 w-full" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div
              data-ocid="reviews.empty_state"
              className="glass-card rounded-2xl p-10 text-center mb-8"
            >
              <MessageSquare className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="font-display font-semibold text-base mb-1">
                No reviews yet
              </p>
              <p className="text-sm text-muted-foreground">
                Be the first to share your experience!
              </p>
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {reviews.map((review, idx) => (
                <div
                  key={`${review.reviewerName}-${idx}`}
                  data-ocid={`review.item.${Math.min(idx + 1, 8)}`}
                  className="glass-card rounded-2xl p-5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-cyan/10 flex items-center justify-center shrink-0">
                        <span className="font-bold text-cyan text-sm">
                          {review.reviewerName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {review.reviewerName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.timestamp).toLocaleDateString(
                            "en-IN",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    </div>
                    <StarDisplay rating={Number(review.rating)} />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-12">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Write a review */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-bold text-lg mb-5 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              Write a Review
            </h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label
                    htmlFor="reviewName"
                    className="text-sm font-medium text-foreground"
                  >
                    Your Name
                  </label>
                  <input
                    id="reviewName"
                    data-ocid="review.name.input"
                    type="text"
                    placeholder="Priya Sharma"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-muted/50 text-sm focus:outline-none focus:border-cyan/60 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Rating</p>
                  <StarPicker value={reviewRating} onChange={setReviewRating} />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="reviewComment"
                  className="text-sm font-medium text-foreground"
                >
                  Your Review
                </label>
                <Textarea
                  id="reviewComment"
                  data-ocid="review.comment.textarea"
                  placeholder="Share your experience with this product…"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={4}
                  className="bg-muted/50 border-border focus:border-cyan/60 resize-none"
                  required
                />
              </div>
              <Button
                type="submit"
                data-ocid="review.submit_button"
                disabled={submitting}
                className="bg-cyan text-background hover:bg-cyan-bright font-semibold btn-glow"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit Review"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
