import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { useAllProducts } from "../hooks/useProducts";
import type { Product } from "../hooks/useProducts";

type FilterCategory =
  | "All"
  | "Smartphone"
  | "Laptop"
  | "Smartwatch"
  | "Accessory";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Smartphone",
  "Laptop",
  "Smartwatch",
  "Accessory",
];

const BRANDS = [
  "Apple",
  "Samsung",
  "Sony",
  "Lenovo",
  "Dell",
  "HP",
  "Asus",
  "Xiaomi",
];

const MAX_PRICE = 5000;

const GADGET_GROUPS = [
  {
    name: "Smart Gadgets",
    items: [
      {
        label: "Smartphone",
        images: [
          "/assets/generated/smartphone1.dim_600x600.jpg",
          "/assets/generated/smartphone2.dim_600x600.jpg",
          "/assets/generated/smartphone3.dim_600x600.jpg",
        ],
      },
      {
        label: "Smartwatch",
        images: [
          "/assets/generated/smartwatch1.dim_600x600.jpg",
          "/assets/generated/smartwatch2.dim_600x600.jpg",
          "/assets/generated/smartwatch3.dim_600x600.jpg",
        ],
      },
      {
        label: "Tablet",
        images: [
          "/assets/generated/tablet1.dim_600x600.jpg",
          "/assets/generated/tablet2.dim_600x600.jpg",
          "/assets/generated/tablet3.dim_600x600.jpg",
        ],
      },
      {
        label: "Smart Glasses",
        images: [
          "/assets/generated/smart-glasses1.dim_600x600.jpg",
          "/assets/generated/smart-glasses2.dim_600x600.jpg",
        ],
      },
      {
        label: "Fitness Band",
        images: [
          "/assets/generated/fitness-band1.dim_600x600.jpg",
          "/assets/generated/fitness-band2.dim_600x600.jpg",
          "/assets/generated/fitness-band3.dim_600x600.jpg",
        ],
      },
    ],
  },
  {
    name: "Audio Gadgets",
    items: [
      {
        label: "Earbuds",
        images: [
          "/assets/generated/earbuds1.dim_600x600.jpg",
          "/assets/generated/earbuds2.dim_600x600.jpg",
          "/assets/generated/earbuds3.dim_600x600.jpg",
        ],
      },
      {
        label: "BT Speaker",
        images: [
          "/assets/generated/bt-speaker1.dim_600x600.jpg",
          "/assets/generated/bt-speaker2.dim_600x600.jpg",
          "/assets/generated/bt-speaker3.dim_600x600.jpg",
        ],
      },
      {
        label: "Headphones",
        images: [
          "/assets/generated/headphones1.dim_600x600.jpg",
          "/assets/generated/headphones2.dim_600x600.jpg",
          "/assets/generated/headphones3.dim_600x600.jpg",
        ],
      },
      {
        label: "Headset",
        images: [
          "/assets/generated/headset1.dim_600x600.jpg",
          "/assets/generated/headset2.dim_600x600.jpg",
        ],
      },
    ],
  },
  {
    name: "Computer Gadgets",
    items: [
      {
        label: "Laptop",
        images: [
          "/assets/generated/laptop1.dim_600x600.jpg",
          "/assets/generated/laptop2.dim_600x600.jpg",
          "/assets/generated/laptop3.dim_600x600.jpg",
        ],
      },
      {
        label: "Keyboard",
        images: [
          "/assets/generated/keyboard1.dim_600x600.jpg",
          "/assets/generated/keyboard2.dim_600x600.jpg",
        ],
      },
      {
        label: "Mouse",
        images: [
          "/assets/generated/mouse1.dim_600x600.jpg",
          "/assets/generated/mouse2.dim_600x600.jpg",
          "/assets/generated/mouse3.dim_600x600.jpg",
        ],
      },
      {
        label: "Ext. HDD",
        images: [
          "/assets/generated/ext-hdd1.dim_600x600.jpg",
          "/assets/generated/ext-hdd2.dim_600x600.jpg",
        ],
      },
      {
        label: "USB Drive",
        images: [
          "/assets/generated/usb-drive1.dim_600x600.jpg",
          "/assets/generated/usb-drive2.dim_600x600.jpg",
        ],
      },
    ],
  },
];

/** Updates the browser URL's ?q= param without a page reload */
function syncSearchParam(value: string) {
  const params = new URLSearchParams(window.location.search);
  if (value) {
    params.set("q", value);
  } else {
    params.delete("q");
  }
  const qs = params.toString();
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${qs ? `?${qs}` : ""}`,
  );
}

function GadgetTypeSection() {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggle = (name: string) =>
    setOpenGroups((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <div>
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Browse by Type
      </h4>
      <div className="space-y-2">
        {GADGET_GROUPS.map((group) => {
          const isOpen = !!openGroups[group.name];
          return (
            <div
              key={group.name}
              className="rounded-xl overflow-hidden border border-border/40"
            >
              <button
                type="button"
                onClick={() => toggle(group.name)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-cyan transition-colors bg-muted/30 hover:bg-muted/60"
                data-ocid="filter.toggle"
              >
                <span>{group.name}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-2 space-y-3">
                  {group.items.map((item) => (
                    <div key={item.label}>
                      <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1.5 font-medium">
                        {item.label}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {item.images.map((src, idx) => (
                          <div
                            key={src}
                            className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer border border-border/30 hover:border-cyan/60 transition-all duration-200"
                          >
                            <img
                              src={src}
                              alt={`${item.label} ${idx + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-cyan/0 group-hover:bg-cyan/10 transition-colors duration-200 rounded-lg" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FilterPanel({
  activeCategory,
  setActiveCategory,
  priceRange,
  setPriceRange,
  selectedBrands,
  toggleBrand,
  onClear,
}: {
  activeCategory: FilterCategory;
  setActiveCategory: (c: FilterCategory) => void;
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
  selectedBrands: string[];
  toggleBrand: (b: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-sm text-foreground">
          Filters
        </h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-cyan hover:text-cyan-bright transition-colors"
          data-ocid="filter.secondary_button"
        >
          Clear All
        </button>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Category
        </h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => {
            const id = `cat-${cat}`;
            return (
              <div key={cat} className="flex items-center gap-2.5">
                <Checkbox
                  id={id}
                  checked={activeCategory === cat}
                  onCheckedChange={() => setActiveCategory(cat)}
                  data-ocid="filter.category.checkbox"
                  className="border-border data-[state=checked]:bg-cyan data-[state=checked]:border-cyan"
                />
                <Label
                  htmlFor={id}
                  className={`text-sm cursor-pointer transition-colors ${
                    activeCategory === cat
                      ? "text-cyan font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </Label>
              </div>
            );
          })}
        </div>
      </div>

      {/* Browse by Type (gadget thumbnails) */}
      <GadgetTypeSection />

      {/* Price range */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Price Range
        </h4>
        <Slider
          min={0}
          max={MAX_PRICE}
          step={50}
          value={[priceRange[0], priceRange[1]]}
          onValueChange={(v) => setPriceRange([v[0], v[1]])}
          data-ocid="filter.price.select"
          className="mb-3"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>₹${(priceRange[0] * 83).toLocaleString("en-IN")}</span>
          <span>₹${(priceRange[1] * 83).toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Brand */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Brand
        </h4>
        <div className="space-y-2">
          {BRANDS.map((brand) => {
            const id = `brand-${brand}`;
            return (
              <div key={brand} className="flex items-center gap-2.5">
                <Checkbox
                  id={id}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => toggleBrand(brand)}
                  data-ocid="filter.brand.checkbox"
                  className="border-border data-[state=checked]:bg-cyan data-[state=checked]:border-cyan"
                />
                <Label
                  htmlFor={id}
                  className={`text-sm cursor-pointer transition-colors ${
                    selectedBrands.includes(brand)
                      ? "text-cyan font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {brand}
                </Label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([
    0,
    MAX_PRICE,
  ]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const { products, loading, error } = useAllProducts();

  // Read URL params on mount (allows bookmarking / sharing search URLs)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") as FilterCategory;
    if (cat && CATEGORIES.includes(cat)) setActiveCategory(cat);
    const q = params.get("q");
    if (q) setSearch(q);
  }, []);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const clearFilters = () => {
    setActiveCategory("All");
    setSearch("");
    setPriceRange([0, MAX_PRICE]);
    setSelectedBrands([]);
    // Remove ?q= from the URL when clearing all filters
    syncSearchParam("");
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    // Keep the browser URL in sync so the search is shareable/bookmarkable
    syncSearchParam(value);
  };

  const handleSearchClear = () => {
    setSearch("");
    syncSearchParam("");
  };

  const filtered = products.filter((p: Product) => {
    const catStr = p.category as unknown as string;
    const matchCat = activeCategory === "All" || catStr === activeCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    const matchBrand =
      selectedBrands.length === 0 ||
      selectedBrands.some(
        (b) =>
          p.name.toLowerCase().includes(b.toLowerCase()) ||
          p.description.toLowerCase().includes(b.toLowerCase()),
      );
    return matchCat && matchSearch && matchPrice && matchBrand;
  });

  const activeFilterCount = [
    activeCategory !== "All" ? 1 : 0,
    search ? 1 : 0,
    priceRange[0] > 0 || priceRange[1] < MAX_PRICE ? 1 : 0,
    selectedBrands.length,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            All <span className="text-gradient-cyan">Products</span>
          </h1>
          <p className="text-muted-foreground text-base">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}{" "}
            available
          </p>
        </div>

        {/* Search + mobile filter trigger */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={handleSearchChange}
              data-ocid="product.search_input"
              className="pl-9 bg-muted/50 border-border focus:border-cyan/50"
            />
            {search && (
              <button
                type="button"
                onClick={handleSearchClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile filter sheet trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="lg:hidden flex items-center gap-2 border-border bg-muted/50 hover:bg-muted relative"
                data-ocid="filter.open_modal_button"
              >
                <Filter className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-cyan text-background">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="glass-card border-border w-72 overflow-y-auto"
              data-ocid="filter.sheet"
            >
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display">
                  Filter Products
                </SheetTitle>
              </SheetHeader>
              <FilterPanel
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                selectedBrands={selectedBrands}
                toggleBrand={toggleBrand}
                onClear={clearFilters}
              />
            </SheetContent>
          </Sheet>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid="product.filter.tab"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${activeCategory === cat ? "bg-cyan text-background border-cyan" : "bg-muted/50 border-border text-muted-foreground hover:text-foreground hover:bg-muted"}`}
            >
              {cat === "All" ? "All Products" : `${cat}s`}
            </button>
          ))}
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="glass-card rounded-2xl p-5 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
              <FilterPanel
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                selectedBrands={selectedBrands}
                toggleBrand={toggleBrand}
                onClear={clearFilters}
              />
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {error && (
              <div
                data-ocid="product.error_state"
                className="glass-card rounded-xl p-6 border-destructive/30 text-destructive text-center mb-6"
              >
                {error}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                data-ocid="product.empty_state"
                className="text-center py-24 glass-card rounded-2xl"
              >
                <SlidersHorizontal className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-display font-semibold text-lg mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground text-sm">
                  Try adjusting your filters or search term.
                </p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-4 border-border hover:border-cyan/50"
                  data-ocid="filter.secondary_button"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product: Product, i) => (
                  <ProductCard
                    key={String(product.id)}
                    product={product}
                    ocid={`product.item.${Math.min(i + 1, 8)}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
