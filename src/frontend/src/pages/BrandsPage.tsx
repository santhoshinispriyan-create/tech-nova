import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Apple,
  ArrowUpRight,
  Cpu,
  Globe,
  Grid3X3,
  Headphones,
  Laptop,
  Layers,
  Monitor,
  Printer,
  Search,
  Smartphone,
  Tv,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { brands } from "../data/brands";

// Map icon name string to Lucide component
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Smartphone,
  Apple,
  Printer,
  Laptop,
  Headphones,
  Tv,
  Cpu,
  Grid3X3,
  Globe,
  Zap,
  Layers,
};

const categoryColors: Record<string, string> = {
  Computers: "bg-blue-100 text-blue-700",
  "Consumer Electronics": "bg-sky-100 text-sky-700",
  "Audio & Gaming": "bg-violet-100 text-violet-700",
  "Software & Devices": "bg-indigo-100 text-indigo-700",
};

const cardAccentMap: Record<string, string> = {
  blue: "from-blue-50 border-blue-200 hover:border-blue-400",
  sky: "from-sky-50 border-sky-200 hover:border-sky-400",
  slate: "from-slate-50 border-slate-200 hover:border-slate-400",
  indigo: "from-indigo-50 border-indigo-200 hover:border-indigo-400",
  violet: "from-violet-50 border-violet-200 hover:border-violet-400",
  red: "from-red-50 border-red-200 hover:border-red-400",
  green: "from-green-50 border-green-200 hover:border-green-400",
  orange: "from-orange-50 border-orange-200 hover:border-orange-400",
};

const iconBgMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600",
  sky: "bg-sky-100 text-sky-600",
  slate: "bg-slate-100 text-slate-600",
  indigo: "bg-indigo-100 text-indigo-600",
  violet: "bg-violet-100 text-violet-600",
  red: "bg-red-100 text-red-600",
  green: "bg-green-100 text-green-600",
  orange: "bg-orange-100 text-orange-600",
};

const visitBtnMap: Record<string, string> = {
  blue: "bg-blue-600 hover:bg-blue-700",
  sky: "bg-sky-600 hover:bg-sky-700",
  slate: "bg-slate-600 hover:bg-slate-700",
  indigo: "bg-indigo-600 hover:bg-indigo-700",
  violet: "bg-violet-600 hover:bg-violet-700",
  red: "bg-red-600 hover:bg-red-700",
  green: "bg-green-600 hover:bg-green-700",
  orange: "bg-orange-600 hover:bg-orange-700",
};

export default function BrandsPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-sky-50 to-white">
      {/* Hero header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-sky-500 text-white">
        <div className="absolute inset-0 opacity-10">
          {/* decorative grid */}
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <div className="container mx-auto px-4 py-14 relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-display font-bold mb-3"
          >
            Tech Brands
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-blue-100 text-lg mb-8 max-w-xl"
          >
            Explore the world's leading technology brands. Click any brand to
            visit their official website.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative max-w-md"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-300" />
            <Input
              data-ocid="brands.search_input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brands, categories…"
              className="pl-10 bg-white/15 border-white/30 text-white placeholder:text-blue-200 focus:bg-white/25 focus:border-white/60 h-12 text-base"
            />
          </motion.div>
        </div>
      </div>

      {/* Brands grid */}
      <div className="container mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div
            data-ocid="brands.empty_state"
            className="text-center py-20 text-blue-400"
          >
            <Globe className="w-16 h-16 mx-auto mb-4 opacity-40" />
            <p className="text-xl font-medium text-blue-600">No brands found</p>
            <p className="text-sm mt-1 text-blue-400">
              Try a different search term
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((brand, idx) => {
              const Icon = iconMap[brand.icon] ?? Globe;
              const accentClass =
                cardAccentMap[brand.color] ?? cardAccentMap.blue;
              const iconClass = iconBgMap[brand.color] ?? iconBgMap.blue;
              const btnClass = visitBtnMap[brand.color] ?? visitBtnMap.blue;
              const markerIdx = brands.indexOf(brand) + 1;
              return (
                <motion.a
                  key={brand.name}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`brands.item.${markerIdx}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className={`group block rounded-2xl border bg-gradient-to-br to-white p-5 transition-all duration-200 shadow-sm hover:shadow-lg cursor-pointer ${accentClass}`}
                >
                  {/* Icon + Category row */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconClass}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge
                      variant="secondary"
                      className={`text-xs font-medium ${categoryColors[brand.category] ?? "bg-blue-100 text-blue-700"}`}
                    >
                      {brand.category}
                    </Badge>
                  </div>

                  {/* Name */}
                  <h2 className="text-xl font-display font-bold text-blue-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {brand.name}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-blue-700/70 leading-relaxed line-clamp-2 mb-4">
                    {brand.description}
                  </p>

                  {/* Visit button */}
                  <Button
                    size="sm"
                    data-ocid={`brands.item.${markerIdx}.button`}
                    className={`w-full text-white gap-1.5 transition-colors ${btnClass}`}
                    onClick={(e) => e.stopPropagation()}
                    asChild
                  >
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Website
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                </motion.a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
