import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Apple,
  ChevronDown,
  Cpu,
  Globe,
  Grid3X3,
  Headphones,
  Heart,
  Laptop,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Monitor,
  Printer,
  Search,
  ShoppingCart,
  Smartphone,
  Tv,
  User,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useFavourites } from "../contexts/FavouritesContext";
import { brands } from "../data/brands";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import CartDrawer from "./CartDrawer";

// Map brand icon names to Lucide components
const brandIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const { cartCount } = useCart();
  const { favouriteIds } = useFavourites();
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const principal = isAuthenticated ? identity.getPrincipal().toString() : null;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      navigate({ to: "/products", search: { q: searchTerm.trim() } });
      setSearchOpen(false);
      setSearchTerm("");
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
      setSearchTerm("");
    }
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-blue-200/60 shadow-sm shadow-blue-100/50"
            : "bg-sky-50/80 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group shrink-0"
              data-ocid="nav.home.link"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-cyan flex items-center justify-center glow-border">
                  <Cpu className="w-4 h-4 text-white" />
                </div>
                <div className="absolute inset-0 rounded-lg bg-cyan/20 blur-md group-hover:bg-cyan/40 transition-colors" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                <span className="text-gradient-cyan">TECH</span>
                <span className="text-blue-900 ml-1">NOVA</span>
              </span>
            </Link>

            {/* Center nav */}
            <nav className="hidden md:flex items-center gap-1">
              {/* Regular nav links except brands */}
              {[
                { href: "/" as const, label: "Home", ocid: "nav.home.link" },
                {
                  href: "/products" as const,
                  label: "Products",
                  ocid: "nav.products.link",
                },
                {
                  href: "/compare" as const,
                  label: "Compare",
                  ocid: "nav.compare.link",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid={link.ocid}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.href)
                      ? "text-blue-700 bg-blue-100 shadow-[0_0_12px_oklch(0.55_0.18_230/0.15)]"
                      : "text-blue-800/70 hover:text-blue-900 hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Brands dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    data-ocid="nav.brands.link"
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive("/brands")
                        ? "text-blue-700 bg-blue-100"
                        : "text-blue-800/70 hover:text-blue-900 hover:bg-blue-50"
                    }`}
                  >
                    Brands
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="center"
                  className="bg-white/97 backdrop-blur-xl border-blue-200 w-56 p-1"
                >
                  {/* Link to full brands page */}
                  <DropdownMenuItem asChild className="mb-1">
                    <Link
                      to="/brands"
                      className="flex items-center gap-2 px-2 py-2 text-sm font-semibold text-blue-700 hover:text-blue-900 cursor-pointer rounded-md"
                    >
                      <Globe className="w-4 h-4" />
                      View All Brands
                    </Link>
                  </DropdownMenuItem>
                  <div className="h-px bg-blue-100 mx-2 mb-1" />
                  {brands.map((brand) => {
                    const Icon = brandIconMap[brand.icon] ?? Globe;
                    return (
                      <DropdownMenuItem key={brand.name} asChild>
                        <a
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-2 py-2 text-sm text-blue-800 hover:text-blue-900 hover:bg-blue-50 cursor-pointer rounded-md transition-colors group"
                        >
                          <Icon className="w-4 h-4 text-blue-400 group-hover:text-blue-600 transition-colors shrink-0" />
                          <span className="flex-1">{brand.name}</span>
                          <X className="w-3 h-3 opacity-0 group-hover:opacity-40 rotate-45 transition-all" />
                        </a>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* About & Contact */}
              <button
                type="button"
                data-ocid="nav.about.link"
                className="px-4 py-2 rounded-lg text-sm font-medium text-blue-800/70 hover:text-blue-900 hover:bg-blue-50 transition-all duration-200"
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                About
              </button>
              <button
                type="button"
                data-ocid="nav.contact.link"
                className="px-4 py-2 rounded-lg text-sm font-medium text-blue-800/70 hover:text-blue-900 hover:bg-blue-50 transition-all duration-200"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Contact
              </button>
            </nav>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-1">
              {/* Search toggle */}
              <div className="flex items-center">
                {searchOpen ? (
                  <div className="flex items-center gap-1">
                    <Input
                      ref={searchRef}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleSearch}
                      placeholder="Search products..."
                      data-ocid="nav.search_input"
                      className="w-48 h-8 text-sm bg-white/80 border-blue-200 focus:border-blue-400 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchTerm("");
                      }}
                      className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
                    aria-label="Open search"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Favourites */}
              <Link
                to="/favourites"
                data-ocid="nav.favourites.link"
                className="relative p-2 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
                aria-label="Favourites"
              >
                <Heart
                  className={`w-4 h-4 ${isActive("/favourites") ? "text-red-500 fill-red-500" : ""}`}
                />
                {favouriteIds.size > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {favouriteIds.size}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                type="button"
                data-ocid="nav.cart.button"
                onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-cyan text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Auth */}
              {isLoggingIn || isInitializing ? (
                <div className="p-2">
                  <div className="w-4 h-4 rounded-full border-2 border-blue-300 border-t-blue-600 animate-spin" />
                </div>
              ) : isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 hover:border-blue-400 bg-white/60 hover:bg-blue-50 transition-all text-sm"
                    >
                      <User className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-blue-900 font-medium">
                        {principal?.slice(0, 5)}...
                      </span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="bg-white/95 backdrop-blur-xl border-blue-200"
                  >
                    <DropdownMenuItem
                      data-ocid="nav.signout_button"
                      onClick={clear}
                      className="cursor-pointer text-blue-700 hover:text-blue-900"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  data-ocid="nav.signin_button"
                  variant="outline"
                  size="sm"
                  onClick={login}
                  className="border-blue-300 hover:border-blue-500 text-blue-700 hover:text-blue-900 hover:bg-blue-50 gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In
                </Button>
              )}
            </div>

            {/* Mobile right */}
            <div className="md:hidden flex items-center gap-1">
              <Link
                to="/favourites"
                data-ocid="nav.favourites.link"
                className="relative p-2 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
              >
                <Heart className="w-4 h-4" />
                {favouriteIds.size > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {favouriteIds.size}
                  </span>
                )}
              </Link>
              <button
                type="button"
                data-ocid="nav.cart.button"
                onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-lg hover:bg-blue-50 text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-cyan text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5 text-blue-800" />
                ) : (
                  <Menu className="w-5 h-5 text-blue-800" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-blue-200/60">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {/* Home / Products / Compare */}
              {[
                { href: "/" as const, label: "Home", ocid: "nav.home.link" },
                {
                  href: "/products" as const,
                  label: "Products",
                  ocid: "nav.products.link",
                },
                {
                  href: "/compare" as const,
                  label: "Compare",
                  ocid: "nav.compare.link",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid={link.ocid}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.href)
                      ? "text-blue-700 bg-blue-100"
                      : "text-blue-800/70 hover:text-blue-900 hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Brands collapsible */}
              <div>
                <button
                  type="button"
                  data-ocid="nav.brands.link"
                  onClick={() => setMobileBrandsOpen(!mobileBrandsOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-blue-800/70 hover:text-blue-900 hover:bg-blue-50 transition-all"
                >
                  <span>Brands</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileBrandsOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileBrandsOpen && (
                  <div className="mt-1 ml-4 flex flex-col gap-0.5 border-l-2 border-blue-100 pl-3">
                    <Link
                      to="/brands"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      View All Brands
                    </Link>
                    {brands.map((brand) => {
                      const Icon = brandIconMap[brand.icon] ?? Globe;
                      return (
                        <a
                          key={brand.name}
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-blue-800 hover:bg-blue-50 transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          {brand.name}
                          <Badge
                            variant="outline"
                            className="ml-auto text-[10px] border-blue-200 text-blue-500"
                          >
                            ↗
                          </Badge>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* About & Contact */}
              <button
                type="button"
                data-ocid="nav.about.link"
                className="px-4 py-3 rounded-lg text-sm font-medium text-blue-800/70 hover:text-blue-900 hover:bg-blue-50 transition-all text-left"
                onClick={() => setMobileOpen(false)}
              >
                About
              </button>
              <button
                type="button"
                data-ocid="nav.contact.link"
                className="px-4 py-3 rounded-lg text-sm font-medium text-blue-800/70 hover:text-blue-900 hover:bg-blue-50 transition-all text-left"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </button>

              <div className="mt-2 flex flex-col gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={handleSearch}
                    placeholder="Search products..."
                    data-ocid="nav.search_input"
                    className="pl-9 bg-white/80 border-blue-200 focus:border-blue-400"
                  />
                </div>
                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    data-ocid="nav.signout_button"
                    onClick={clear}
                    className="w-full border-blue-200 text-blue-700 hover:text-blue-900 gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </Button>
                ) : (
                  <Button
                    data-ocid="nav.signin_button"
                    variant="outline"
                    onClick={login}
                    className="w-full border-blue-300 hover:border-blue-500 text-blue-700 hover:text-blue-900 gap-1.5"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Sign In
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
