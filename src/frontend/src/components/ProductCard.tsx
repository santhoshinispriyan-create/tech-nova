import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Cpu,
  Headphones,
  Heart,
  Monitor,
  ShoppingCart,
  Star,
  Watch,
} from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { FavouritesContext } from "../contexts/FavouritesContext";
import type { Product } from "../hooks/useProducts";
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
  Smartphone: "bg-blue-100 text-blue-700 border-blue-300/40",
  Laptop: "bg-indigo-100 text-indigo-700 border-indigo-300/40",
  Smartwatch: "bg-sky-100 text-sky-700 border-sky-300/40",
  Accessory: "bg-cyan/10 text-cyan border-cyan/30",
};

const ratingMap = [4.5, 4.8, 4.2, 4.7, 5.0];

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            // biome-ignore lint/suspicious/noArrayIndexKey: star index
            key={i}
            className={`w-3 h-3 ${
              i < fullStars
                ? "fill-amber-400 text-amber-400"
                : i === fullStars && hasHalf
                  ? "fill-amber-400/50 text-amber-400"
                  : "text-muted-foreground/40"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-amber-500 font-medium">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  ocid?: string;
  badge?: React.ReactNode;
}

export default function ProductCard({
  product,
  ocid,
  badge,
}: ProductCardProps) {
  const img = getProductImageById(
    product.id,
    product.category as unknown as ProductCategory,
  );
  const CategoryIcon =
    categoryIcons[product.category as unknown as string] || Cpu;
  const categoryColor =
    categoryColors[product.category as unknown as string] ||
    categoryColors.Smartphone;
  const topFeatures = product.features.slice(0, 3);
  const categoryLabel = product.category as unknown as string;
  const rating = ratingMap[Number(product.id) % 5];

  const cartCtx = useContext(CartContext);
  const favCtx = useContext(FavouritesContext);

  const isFav = favCtx?.isFavourite(product.id) ?? false;

  const handleToggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    favCtx?.toggleFavourite(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    cartCtx?.addToCart(product);
  };

  return (
    <div
      data-ocid={ocid}
      className="relative rounded-2xl overflow-hidden group cursor-pointer"
      style={{ aspectRatio: "3/4" }}
    >
      {/* Full-bleed product image */}
      <img
        src={img}
        alt={product.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />

      {/* Badge overlay (trending, pick for you, etc.) */}
      {badge && <div className="absolute top-3 left-3 z-20">{badge}</div>}

      {/* Featured badge */}
      {product.featured && !badge && (
        <div className="absolute top-3 left-3 z-20">
          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-cyan text-white shadow-glow">
            Featured
          </span>
        </div>
      )}

      {/* Favourite button */}
      <button
        type="button"
        data-ocid="product.card.toggle"
        onClick={handleToggleFav}
        className={`absolute top-3 right-3 z-30 p-1.5 rounded-full backdrop-blur-sm transition-all duration-200 ${
          isFav
            ? "bg-red-100/80 text-red-500 hover:bg-red-200/80"
            : "bg-white/60 text-blue-400 hover:text-red-400 hover:bg-white/80"
        }`}
        aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
      >
        <Heart className={`w-4 h-4 ${isFav ? "fill-red-500" : ""}`} />
      </button>

      {/* Static gradient + base info */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
      <div className="absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300 group-hover:opacity-0 z-10">
        <Badge
          variant="outline"
          className={`text-xs mb-2 flex items-center gap-1 w-fit ${categoryColor}`}
        >
          <CategoryIcon className="w-3 h-3" />
          {categoryLabel}
        </Badge>
        <h3 className="font-display font-semibold text-sm text-white leading-snug line-clamp-2">
          {product.name}
        </h3>
        <div className="text-white font-bold text-lg mt-1">
          ₹${(product.price * 83).toLocaleString("en-IN")}
        </div>
        <div className="mt-1">
          <StarRating rating={rating} />
        </div>
      </div>

      {/* Hover reveal panel */}
      <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col justify-end p-4 gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20">
        <Badge
          variant="outline"
          className={`text-xs flex items-center gap-1 w-fit ${categoryColor}`}
        >
          <CategoryIcon className="w-3 h-3" />
          {categoryLabel}
        </Badge>
        <h3 className="font-display font-bold text-base text-foreground leading-snug">
          {product.name}
        </h3>
        <div className="text-blue-700 font-bold text-xl">
          ₹${(product.price * 83).toLocaleString("en-IN")}
        </div>
        <StarRating rating={rating} />
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {product.description}
        </p>
        {topFeatures.length > 0 && (
          <ul className="space-y-1">
            {topFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Check className="w-3 h-3 text-blue-500 shrink-0" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-1 flex flex-col gap-2">
          <Button
            data-ocid="product.card.secondary_button"
            size="sm"
            onClick={handleAddToCart}
            className="w-full bg-blue-100 text-blue-700 hover:bg-blue-200 border border-blue-300 font-semibold"
          >
            <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
            Add to Cart
          </Button>
          <Link to="/products/$id" params={{ id: String(product.id) }}>
            <Button
              data-ocid="product.card.button"
              size="sm"
              className="w-full bg-blue-600 text-white hover:bg-blue-700 font-semibold btn-glow"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
