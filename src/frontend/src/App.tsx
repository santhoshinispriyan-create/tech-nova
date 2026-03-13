import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import AIChatBot from "./components/AIChatBot";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { CartProvider } from "./contexts/CartContext";
import { FavouritesProvider } from "./contexts/FavouritesContext";
import { useActor } from "./hooks/useActor";
import { InternetIdentityProvider } from "./hooks/useInternetIdentity";
import BrandsPage from "./pages/BrandsPage";
import CheckoutPage from "./pages/CheckoutPage";
import ComparisonPage from "./pages/ComparisonPage";
import FavouritesPage from "./pages/FavouritesPage";
import HomePage from "./pages/HomePage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductsPage from "./pages/ProductsPage";

const queryClient = new QueryClient();

function RootLayout() {
  const { actor } = useActor();

  useEffect(() => {
    if (!actor) return;
    // v2 key — forces re-seed after product catalog was updated
    const seeded = localStorage.getItem("tech-nova-seeded-v2");
    if (!seeded) {
      actor
        .seedProducts()
        .then(() => {
          localStorage.setItem("tech-nova-seeded-v2", "1");
        })
        .catch(console.error);
    }
  }, [actor]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      {/* AI Chatbot — floats on all pages */}
      <AIChatBot />
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$id",
  component: ProductDetailPage,
});

const compareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/compare",
  component: ComparisonPage,
});

const favouritesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/favourites",
  component: FavouritesPage,
});

const brandsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/brands",
  component: BrandsPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: CheckoutPage,
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/order-confirmation",
  component: OrderConfirmationPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailRoute,
  compareRoute,
  favouritesRoute,
  brandsRoute,
  checkoutRoute,
  orderConfirmationRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <CartProvider>
          <FavouritesProvider>
            <RouterProvider router={router} />
          </FavouritesProvider>
        </CartProvider>
      </InternetIdentityProvider>
    </QueryClientProvider>
  );
}

export default App;
