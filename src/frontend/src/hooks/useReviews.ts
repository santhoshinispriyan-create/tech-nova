import { useCallback, useEffect, useState } from "react";
import type { Review } from "../backend";
import { useActor } from "./useActor";

export type { Review };

export function useReviews(productId: bigint | null) {
  const { actor, isFetching } = useActor();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = useCallback(async () => {
    if (!actor || isFetching || productId === null) return;
    try {
      setLoading(true);
      setError(null);
      const data = await actor.getReviewsByProduct(productId);
      setReviews(data);
    } catch (e) {
      setError("Failed to load reviews");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [actor, isFetching, productId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const addReview = useCallback(
    async (reviewerName: string, rating: number, comment: string) => {
      if (!actor || productId === null) return;
      setSubmitting(true);
      try {
        await actor.addReview(
          productId,
          reviewerName,
          BigInt(rating),
          comment,
          new Date().toISOString(),
        );
        await fetchReviews();
      } finally {
        setSubmitting(false);
      }
    },
    [actor, productId, fetchReviews],
  );

  return {
    reviews,
    loading,
    error,
    submitting,
    addReview,
    refetch: fetchReviews,
  };
}
