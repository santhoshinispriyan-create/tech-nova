import { useCallback, useEffect, useState } from "react";
import type { Category, Product } from "../backend";
import { useActor } from "./useActor";

export type { Product, Category };

export function useAllProducts() {
  const { actor, isFetching } = useActor();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    if (!actor || isFetching) return;
    try {
      setLoading(true);
      setError(null);
      const data = await actor.getAllProducts();
      setProducts(data);
    } catch (e) {
      setError("Failed to load products");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [actor, isFetching]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getFeaturedProducts()
      .then(setProducts)
      .catch(() => setError("Failed to load featured products"))
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  return { products, loading, error };
}

export function useProductById(id: bigint | null) {
  const { actor, isFetching } = useActor();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching || id === null) return;
    actor
      .getProductById(id)
      .then(setProduct)
      .catch(() => setError("Product not found"))
      .finally(() => setLoading(false));
  }, [actor, isFetching, id]);

  return { product, loading, error };
}

export function useProductsByCategory(category: Category | null) {
  const { actor, isFetching } = useActor();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    if (!category) {
      actor
        .getAllProducts()
        .then(setProducts)
        .catch(() => setError("Failed to load"))
        .finally(() => setLoading(false));
    } else {
      actor
        .getProductsByCategory(category)
        .then(setProducts)
        .catch(() => setError("Failed to load"))
        .finally(() => setLoading(false));
    }
  }, [actor, isFetching, category]);

  return { products, loading, error };
}
