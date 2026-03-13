import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ChevronRight,
  Eye,
  Flame,
  Gift,
  HardDrive,
  Headphones,
  Keyboard,
  Laptop,
  MapPin,
  Mic,
  MousePointer,
  Shield,
  Smartphone,
  Sparkles,
  Speaker,
  Star,
  Tablet,
  Usb,
  Watch,
  Zap,
} from "lucide-react";
import AISearchSection from "../components/AISearchSection";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";
import { useFeaturedProducts } from "../hooks/useProducts";

const stats = [
  { value: "500+", label: "Products" },
  { value: "50K+", label: "Happy Customers" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Support" },
];

const featureBanners = [
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    desc: "Same-day shipping on all orders placed before 3PM",
  },
  {
    icon: Shield,
    title: "2-Year Warranty",
    desc: "Every product backed by our comprehensive protection plan",
  },
  {
    icon: Star,
    title: "Expert Curation",
    desc: "Only the highest-rated tech makes it to our platform",
  },
];

const heroChips = [
  { label: "AI-Powered", color: "bg-blue-500" },
  { label: "5G Ready", color: "bg-emerald-400" },
  { label: "Pro Grade", color: "bg-indigo-500" },
];

const categoryGroups = [
  {
    title: "Smart Gadgets",
    accent: "text-blue-700",
    borderAccent: "border-blue-400/30",
    bgAccent: "bg-blue-100",
    iconAccent: "text-blue-600",
    items: [
      {
        label: "Smartphone",
        icon: Smartphone,
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
      },
      {
        label: "Smartwatch",
        icon: Watch,
        image:
          "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&q=80",
      },
      {
        label: "Tablet",
        icon: Tablet,
        image:
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",
      },
      {
        label: "Smart Glasses",
        icon: Eye,
        image:
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
      },
      {
        label: "Fitness Band",
        icon: Activity,
        image:
          "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&q=80",
      },
    ],
  },
  {
    title: "Audio Gadgets",
    accent: "text-indigo-700",
    borderAccent: "border-indigo-400/30",
    bgAccent: "bg-indigo-50",
    iconAccent: "text-indigo-600",
    items: [
      {
        label: "Wireless Earbuds",
        icon: Headphones,
        image:
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
      },
      {
        label: "Bluetooth Speakers",
        icon: Speaker,
        image:
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
      },
      {
        label: "Headphones",
        icon: Headphones,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      },
      {
        label: "Noise-Cancelling Headsets",
        icon: Mic,
        image:
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&q=80",
      },
    ],
  },
  {
    title: "Computer Gadgets",
    accent: "text-sky-700",
    borderAccent: "border-sky-400/30",
    bgAccent: "bg-sky-50",
    iconAccent: "text-sky-600",
    items: [
      {
        label: "Laptop",
        icon: Laptop,
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
      },
      {
        label: "Mechanical Keyboard",
        icon: Keyboard,
        image:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
      },
      {
        label: "Wireless Mouse",
        icon: MousePointer,
        image:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
      },
      {
        label: "External Hard Drive",
        icon: HardDrive,
        image:
          "https://images.unsplash.com/photo-1531492753-ea52e9afaad1?w=400&q=80",
      },
      {
        label: "USB Flash Drive",
        icon: Usb,
        image:
          "https://images.unsplash.com/photo-1618415016174-17e8faab41f4?w=400&q=80",
      },
    ],
  },
];

const brands = [
  "Apple",
  "Samsung",
  "Sony",
  "LG Electronics",
  "Panasonic",
  "Philips",
  "Lenovo",
  "Dell",
  "HP",
  "Asus",
  "Xiaomi",
  "Oppo",
  "Vivo",
  "OnePlus",
  "Realme",
  "Nothing",
  "Google",
  "Microsoft",
];

const brandShowcase = [
  {
    brand: "Apple",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80",
    product: "iPhone 15 Pro",
  },
  {
    brand: "Samsung",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80",
    product: "Galaxy S24",
  },
  {
    brand: "Sony",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    product: "WH-1000XM5",
  },
  {
    brand: "Dell",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80",
    product: "XPS 15",
  },
  {
    brand: "Lenovo",
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80",
    product: "ThinkPad X1",
  },
  {
    brand: "Xiaomi",
    image:
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=80",
    product: "Mi 13 Pro",
  },
];

const reviews = [
  {
    name: "Alex Johnson",
    avatar: "AJ",
    rating: 5,
    review:
      "TECH NOVA has completely changed how I shop for gadgets. The quality is unmatched and delivery was lightning fast!",
    product: "NovaPhone X1",
    location: "New York, USA",
  },
  {
    name: "Sarah Chen",
    avatar: "SC",
    rating: 5,
    review:
      "The comparison tool is brilliant. Helped me pick the perfect laptop for my needs. Super happy with my purchase!",
    product: "TechNova Book Pro",
    location: "Singapore",
  },
  {
    name: "Marcus Williams",
    avatar: "MW",
    rating: 4,
    review:
      "Amazing selection of premium gadgets. The smartwatch I bought exceeded my expectations. Will definitely shop again.",
    product: "SmartFit Watch 2",
    location: "London, UK",
  },
  {
    name: "Priya Sharma",
    avatar: "PS",
    rating: 5,
    review:
      "Best tech store I have found online. The UI is gorgeous and products are exactly as described. Highly recommended!",
    product: "Wireless Earbuds Pro",
    location: "Mumbai, India",
  },
  {
    name: "Luis Garcia",
    avatar: "LG",
    rating: 5,
    review:
      "Incredible experience from browsing to checkout. The AI recommendations were spot on – got exactly what I needed.",
    product: "NovaTab",
    location: "Madrid, Spain",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          // biome-ignore lint/suspicious/noArrayIndexKey: static star index
          key={i}
          className={`w-3.5 h-3.5 ${
            i < count
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { products, loading } = useFeaturedProducts();

  return (
    <div className="pt-16">
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/generated/hero-banner-nova.dim_1600x700.jpg)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-100/80 via-blue-50/60 to-background" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        {/* Animated blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-sky-300/10 rounded-full blur-2xl animate-pulse-glow"
          style={{ animationDelay: "3s" }}
        />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-400/40 bg-blue-100/80 text-blue-700 text-xs font-medium mb-6 animate-fade-in">
                <Zap className="w-3 h-3" />
                Next-Gen Technology is Here
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4 animate-fade-up">
                NOVA –{" "}
                <span className="text-gradient-cyan glow-text">The Future</span>
                <br />
                of Smart Gadgets
              </h1>

              <p className="text-foreground/70 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl animate-fade-up delay-200 opacity-0-init">
                Discover tomorrow&apos;s technology, today. Premium gadgets
                curated for the future-minded.
              </p>

              <div className="flex flex-wrap gap-4 mb-8 animate-fade-up delay-300 opacity-0-init">
                <Link to="/products">
                  <Button
                    size="lg"
                    data-ocid="hero.primary_button"
                    className="bg-cyan text-white hover:bg-cyan-bright font-semibold px-8 text-base btn-glow glow-border"
                  >
                    Shop Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/compare">
                  <Button
                    size="lg"
                    variant="outline"
                    data-ocid="hero.secondary_button"
                    className="border-blue-300 bg-white/60 hover:bg-blue-50 hover:border-blue-400 text-blue-800 font-semibold px-8 text-base backdrop-blur"
                  >
                    Compare Gadgets
                  </Button>
                </Link>
              </div>

              {/* Spec chips */}
              <div className="flex flex-wrap gap-2 animate-fade-up delay-400 opacity-0-init">
                {heroChips.map((chip, i) => (
                  <div
                    key={chip.label}
                    className="glass-card rounded-full px-3 py-1.5 flex items-center gap-2 text-xs font-medium text-foreground animate-float"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${chip.color} shrink-0`}
                    />
                    {chip.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Floating product showcase */}
            <div className="hidden lg:flex items-center justify-center relative h-[520px]">
              <div
                className="absolute w-[420px] h-[420px] rounded-full border border-blue-300/30 animate-spin-slow"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 80%, oklch(0.55 0.18 230 / 0.12) 100%)",
                }}
              />
              <div className="absolute w-[340px] h-[340px] rounded-full border border-blue-300/20 animate-spin-slow-reverse" />
              <div className="absolute w-72 h-72 rounded-full bg-blue-300/20 blur-3xl" />
              <div className="relative w-72 h-72 rounded-[2.5rem] overflow-hidden glass-card glow-border animate-float shadow-glow-lg">
                <img
                  src="/assets/generated/hero-banner-nova.dim_1600x700.jpg"
                  alt="TECH NOVA gadgets"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-blue-500" />
        </div>
      </section>

      <AISearchSection />
      {/* ── Shop Our Products ─────────────────────────────── */}
      <section
        data-ocid="home.products.section"
        className="py-24 border-t border-border relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/40 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="inline-flex items-center gap-2 bg-cyan/10 border border-cyan/20 rounded-full px-3 py-1 mb-3">
                  <Zap className="w-3.5 h-3.5 text-cyan" />
                  <span className="text-xs font-semibold text-cyan uppercase tracking-wider">
                    Our Catalog
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">
                  Shop Our <span className="text-gradient-cyan">Products</span>
                </h2>
                <p className="text-muted-foreground text-base mt-2">
                  Premium tech gadgets handpicked for the modern lifestyle
                </p>
              </div>
              <Link
                to="/products"
                data-ocid="home.products.link"
                className="hidden sm:flex items-center gap-1.5 text-sm text-cyan hover:text-cyan-bright font-medium transition-colors"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map((product, i) => (
                <ScrollReveal key={String(product.id)} delay={i * 60}>
                  <ProductCard
                    product={product}
                    ocid={`shop.item.${Math.min(i + 1, 8)}`}
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div
              data-ocid="home.products.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              Products loading soon.
            </div>
          )}

          <div className="flex justify-center mt-10">
            <Link to="/products">
              <Button
                data-ocid="home.products.button"
                size="lg"
                variant="outline"
                className="border-cyan/40 text-cyan hover:bg-cyan/5 hover:border-cyan font-semibold px-8"
              >
                View All Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section className="py-16 border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-gradient-cyan">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Shop by <span className="text-gradient-cyan">Category</span>
              </h2>
              <p className="text-muted-foreground text-base max-w-xl mx-auto">
                Browse our premium technology across all major gadget
                categories.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-12">
            {categoryGroups.map((group, gi) => (
              <ScrollReveal key={group.title} delay={gi * 80}>
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />
                    <h3
                      className={`font-display font-bold text-lg ${group.accent}`}
                    >
                      {group.title}
                    </h3>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-blue-300/50 to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {group.items.map((item, ii) => (
                      <ScrollReveal key={item.label} delay={ii * 60}>
                        <Link
                          to="/products"
                          data-ocid="category.filter.tab"
                          search={{ category: item.label }}
                          className="group relative rounded-2xl overflow-hidden cursor-pointer border border-blue-200/60 hover:border-blue-400/80 transition-all duration-300 hover:shadow-lg hover:shadow-blue-200/50 hover:-translate-y-1 block"
                          style={{ aspectRatio: "3/4" }}
                        >
                          {/* Photo */}
                          <img
                            src={item.image}
                            alt={item.label}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          {/* Light overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent" />
                          {/* Label at bottom */}
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <div className="flex items-center gap-1.5 mb-1">
                              <item.icon className="w-3.5 h-3.5 text-white/90" />
                            </div>
                            <p className="text-white font-semibold text-sm leading-tight">
                              {item.label}
                            </p>
                          </div>
                        </Link>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Marquee ─────────────────────────────────── */}
      <section className="py-20 border-y border-border overflow-hidden relative">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="container mx-auto px-4 sm:px-6 mb-10">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Trusted by the World&apos;s{" "}
                <span className="text-gradient-cyan">Best Brands</span>
              </h2>
              <p className="text-muted-foreground text-sm">
                Official gadgets from 18+ global technology leaders
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Row 1 – forward */}
        <div className="relative overflow-hidden mb-4">
          <div className="flex animate-marquee gap-4 w-max">
            {[...brands, ...brands].map((brand, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: marquee duplicate items
                key={i}
                className="glass-card rounded-full px-5 py-2.5 text-sm font-semibold text-foreground/80 whitespace-nowrap shrink-0 hover:text-cyan transition-colors cursor-default"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 – reverse */}
        <div className="relative overflow-hidden mb-10">
          <div className="flex animate-marquee-reverse gap-4 w-max">
            {[...brands, ...brands].map((brand, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: marquee duplicate items
                key={i}
                className="glass-card rounded-full px-5 py-2.5 text-sm font-semibold text-muted-foreground whitespace-nowrap shrink-0 hover:text-cyan transition-colors cursor-default"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Brand Gadgets Showcase */}
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h3 className="font-display text-xl font-bold text-center mb-6 text-foreground">
              Flagship Gadgets by Brand
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {brandShowcase.map((item) => {
              /* Map brands to their official external URLs */
              const externalUrls: Record<string, string> = {
                Apple: "https://www.apple.com/",
                Dell: "https://www.dell.com",
              };
              const externalUrl = externalUrls[item.brand];

              return externalUrl ? (
                <a
                  key={item.brand}
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="brand.card"
                  className="group relative rounded-xl overflow-hidden border border-blue-200/60 hover:border-blue-400/80 transition-all duration-300 hover:shadow-md hover:shadow-blue-200/40 hover:-translate-y-0.5 block"
                  style={{ aspectRatio: "1/1" }}
                >
                  <img
                    src={item.image}
                    alt={item.brand}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white font-bold text-xs">{item.brand}</p>
                    <p className="text-white/70 text-[10px] line-clamp-1">
                      {item.product}
                    </p>
                  </div>
                </a>
              ) : (
                <Link
                  key={item.brand}
                  to="/products"
                  data-ocid="brand.card"
                  className="group relative rounded-xl overflow-hidden border border-blue-200/60 hover:border-blue-400/80 transition-all duration-300 hover:shadow-md hover:shadow-blue-200/40 hover:-translate-y-0.5 block"
                  style={{ aspectRatio: "1/1" }}
                >
                  <img
                    src={item.image}
                    alt={item.brand}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white font-bold text-xs">{item.brand}</p>
                    <p className="text-white/70 text-[10px] line-clamp-1">
                      {item.product}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Top Trending ──────────────────────────────────── */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/3 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
                  <h2 className="font-display text-3xl sm:text-4xl font-bold">
                    Top Trending{" "}
                    <span className="text-gradient-cyan">Right Now</span>
                  </h2>
                </div>
                <p className="text-muted-foreground text-base">
                  What everyone&apos;s buying this week
                </p>
              </div>
              <Link
                to="/products"
                data-ocid="trending.link"
                className="hidden sm:flex items-center gap-1.5 text-sm text-cyan hover:text-cyan-bright font-medium transition-colors"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map((product, i) => (
                <ScrollReveal key={String(product.id)} delay={i * 80}>
                  <ProductCard
                    product={product}
                    ocid={`trending.item.${i + 1}`}
                    badge={
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-orange-500/90 text-white">
                        <Flame className="w-3 h-3 fill-white" /> Trending
                      </span>
                    }
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div
              data-ocid="trending.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              Check back soon for trending gadgets.
            </div>
          )}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
                  Featured <span className="text-gradient-cyan">Gadgets</span>
                </h2>
                <p className="text-muted-foreground text-base">
                  Hand-picked by our tech experts
                </p>
              </div>
              <Link
                to="/products"
                data-ocid="featured.link"
                className="hidden sm:flex items-center gap-1.5 text-sm text-cyan hover:text-cyan-bright font-medium transition-colors"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 8).map((product, i) => (
                <ScrollReveal key={String(product.id)} delay={i * 80}>
                  <ProductCard
                    product={product}
                    ocid={`product.item.${i + 1}`}
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div
              data-ocid="featured.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              No featured products yet.
            </div>
          )}
        </div>
      </section>

      {/* ── Recommended For You ───────────────────────────── */}
      <section className="py-20 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/30 via-transparent to-blue-100/30 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  <h2 className="font-display text-3xl sm:text-4xl font-bold">
                    Recommended{" "}
                    <span className="text-gradient-cyan">For You</span>
                  </h2>
                  <Badge className="text-xs bg-indigo-100 text-indigo-700 border-indigo-300 font-semibold">
                    AI Powered
                  </Badge>
                </div>
                <p className="text-muted-foreground text-base">
                  Personalized picks based on trending tech preferences.
                </p>
              </div>
              <Link
                to="/products"
                data-ocid="recommended.link"
                className="hidden sm:flex items-center gap-1.5 text-sm text-cyan hover:text-cyan-bright font-medium transition-colors"
              >
                Explore All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(4, 8).map((product, i) => (
                <ScrollReveal key={String(product.id)} delay={i * 80}>
                  <ProductCard
                    product={product}
                    ocid={`recommended.item.${i + 1}`}
                    badge={
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-600/80 text-white">
                        <Sparkles className="w-3 h-3" /> Pick For You
                      </span>
                    }
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div
              data-ocid="recommended.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              Loading recommendations...
            </div>
          )}
        </div>
      </section>

      {/* ── Customer Reviews ──────────────────────────────── */}
      <section className="py-24 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                What Our{" "}
                <span className="text-gradient-cyan">Customers Say</span>
              </h2>
              <p className="text-muted-foreground text-base max-w-lg mx-auto">
                Real stories from tech enthusiasts who found their perfect
                gadgets at TECH NOVA.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review, i) => (
              <ScrollReveal key={review.name} delay={i * 80}>
                <div
                  className="glass-card glass-card-hover rounded-2xl p-6 h-full flex flex-col gap-4"
                  data-ocid={`review.item.${i + 1}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 border border-blue-300/40 flex items-center justify-center text-xs font-bold text-blue-700 shrink-0">
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground leading-tight">
                        {review.name}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">
                          {review.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  <StarRow count={review.rating} />
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    &ldquo;{review.review}&rdquo;
                  </p>
                  <div className="pt-2 border-t border-border">
                    <span className="text-xs text-blue-600/80 font-medium">
                      Purchased: {review.product}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Special Offers & Deals ────────────────────────── */}
      <section className="py-24 border-t border-border relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-rose-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Section heading */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-rose-300/50 bg-rose-50 text-rose-600 text-xs font-semibold mb-4">
                <Gift className="w-3.5 h-3.5" />
                Limited Time Promotions
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Exclusive{" "}
                <span className="text-gradient-cyan">Deals &amp; Offers</span>
              </h2>
              <p className="text-muted-foreground text-base max-w-lg mx-auto">
                Don&apos;t miss these special discounts — crafted just for you.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 – Women's Day Offer */}
            <ScrollReveal delay={0}>
              <div className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-rose-300/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-rose-200/40 relative group">
                {/* Top gradient band */}
                <div className="h-1.5 w-full bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500" />

                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 via-pink-50/30 to-transparent pointer-events-none" />

                {/* Split layout: text left, image right */}
                <div className="relative flex flex-col md:flex-row items-stretch min-h-[260px]">
                  {/* Left: text content */}
                  <div className="flex-1 p-7 flex flex-col justify-between">
                    {/* Top row: tag + badge */}
                    <div className="flex items-start justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-600 border border-rose-200">
                        🌸 Women&apos;s Day Special
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500 text-white shadow-md animate-pulse">
                        LIMITED TIME
                      </span>
                    </div>

                    {/* Icon + discount */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 border border-rose-200/60 flex items-center justify-center shadow-inner">
                          <Watch className="w-7 h-7 text-rose-500" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center shadow-md">
                          25%
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-rose-500 font-bold uppercase tracking-widest mb-0.5">
                          Smartwatch Collection
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-foreground leading-tight">
                          25% OFF{" "}
                          <span className="text-rose-500">Smart Watches</span>
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      Celebrate Women&apos;s Day with our exclusive smartwatch
                      collection — elegance meets technology on every wrist.
                    </p>

                    {/* CTA row */}
                    <div className="flex items-center justify-between gap-4">
                      <Link to="/products">
                        <Button
                          data-ocid="offers.womens_day.primary_button"
                          className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold px-5 shadow-md shadow-rose-200 border-0 text-sm"
                        >
                          Shop Smartwatches
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                      <div className="text-right shrink-0">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                          Valid through
                        </p>
                        <p className="text-xs font-bold text-rose-600">
                          Women&apos;s Day 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: gadget image */}
                  <div className="relative md:w-[42%] h-48 md:h-auto shrink-0 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80"
                      alt="Smartwatch"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Left-side blend gradient */}
                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 to-transparent pointer-events-none" />
                    {/* Bottom blend */}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />
                    {/* Rose tint overlay */}
                    <div className="absolute inset-0 bg-rose-200/10 pointer-events-none" />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2 – Flash Sale Mar 22–23 */}
            <ScrollReveal delay={120}>
              <div className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-amber-300/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-amber-200/40 relative group">
                {/* Top gradient band */}
                <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500" />

                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-orange-50/30 to-transparent pointer-events-none" />

                {/* Split layout: text left, image right */}
                <div className="relative flex flex-col md:flex-row items-stretch min-h-[260px]">
                  {/* Left: text content */}
                  <div className="flex-1 p-7 flex flex-col justify-between">
                    {/* Top row: tag + badge */}
                    <div className="flex items-start justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">
                        ⚡ Flash Sale – Mar 22 &amp; 23 Only
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500 text-white shadow-md animate-pulse">
                        2 DAYS ONLY
                      </span>
                    </div>

                    {/* Icon + title */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 border border-amber-200/60 flex items-center justify-center shadow-inner">
                          <Zap className="w-7 h-7 text-amber-500 fill-amber-400" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center justify-center shadow-md leading-none text-center">
                          HOT
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-amber-600 font-bold uppercase tracking-widest mb-0.5">
                          All Gadgets
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-foreground leading-tight">
                          Special Offer on{" "}
                          <span className="text-amber-600">ALL Gadgets</span>
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                      Two days only — massive savings across our entire gadget
                      catalog. Stock up on the tech you&apos;ve been eyeing!
                    </p>

                    {/* Date chip */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 mb-5 w-fit">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping inline-block" />
                      <span className="text-xs font-bold text-amber-700">
                        March 22 – 23, 2026
                      </span>
                    </div>

                    {/* CTA row */}
                    <div className="flex items-center justify-between gap-4">
                      <Link to="/products">
                        <Button
                          data-ocid="offers.flash_sale.primary_button"
                          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-5 shadow-md shadow-amber-200 border-0 text-sm"
                        >
                          Shop All Deals
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                      <div className="text-right shrink-0">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                          Offer ends
                        </p>
                        <p className="text-xs font-bold text-amber-600">
                          March 23, 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: gadget image */}
                  <div className="relative md:w-[42%] h-48 md:h-auto shrink-0 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&q=80"
                      alt="Gadgets collection"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Left-side blend gradient */}
                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 to-transparent pointer-events-none" />
                    {/* Bottom blend */}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />
                    {/* Amber tint overlay */}
                    <div className="absolute inset-0 bg-amber-200/10 pointer-events-none" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Feature Banners ───────────────────────────────── */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featureBanners.map((feat, i) => (
              <ScrollReveal key={feat.title} delay={i * 120}>
                <div className="glass-card rounded-2xl p-6 flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <feat.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-sm mb-1">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
