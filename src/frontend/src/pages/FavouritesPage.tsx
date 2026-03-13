import { Input } from "@/components/ui/input";
import { Heart, Search, X } from "lucide-react";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { useFavourites } from "../contexts/FavouritesContext";
import { useAllProducts } from "../hooks/useProducts";
import type { Product } from "../hooks/useProducts";

export default function FavouritesPage() {
  const [search, setSearch] = useState("");
  const { products, loading, error } = useAllProducts();
  const { isFavourite } = useFavourites();

  const favourites = products.filter((p: Product) => isFavourite(p.id));

  const filtered = favourites.filter(
    (p: Product) =>
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="pt-24 pb-20" data-ocid="favourites.page">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            My <span className="text-gradient-cyan">Favourites</span>
          </h1>
          <p className="text-muted-foreground text-base">
            {favourites.length} saved product
            {favourites.length !== 1 ? "s" : ""}
          </p>
        </div>

        {favourites.length > 0 && (
          <div className="relative sm:w-72 mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search favourites..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="favourites.search_input"
              className="pl-9 bg-muted/50 border-border focus:border-cyan/50"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {error && (
          <div
            data-ocid="favourites.error_state"
            className="glass-card rounded-xl p-6 border-destructive/30 text-destructive text-center mb-6"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : favourites.length === 0 ? (
          <div
            data-ocid="favourites.empty_state"
            className="text-center py-24 glass-card rounded-2xl"
          >
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display font-semibold text-lg mb-2">
              No favourites yet
            </h3>
            <p className="text-muted-foreground text-sm">
              Start exploring products and tap the heart icon to save them here!
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="favourites.empty_state"
            className="text-center py-24 glass-card rounded-2xl"
          >
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display font-semibold text-lg mb-2">
              No results found
            </h3>
            <p className="text-muted-foreground text-sm">
              Try a different search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product: Product, i) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                ocid={`favourites.item.${Math.min(i + 1, 8)}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
