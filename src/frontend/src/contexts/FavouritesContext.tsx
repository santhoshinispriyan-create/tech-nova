import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface FavouritesContextValue {
  favouriteIds: Set<bigint>;
  toggleFavourite: (id: bigint) => void;
  isFavourite: (id: bigint) => boolean;
}

export const FavouritesContext = createContext<
  FavouritesContextValue | undefined
>(undefined);

const STORAGE_KEY = "tech-nova-favourites";

export function FavouritesProvider({
  children,
}: { children: React.ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<Set<bigint>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set<bigint>();
      const arr: string[] = JSON.parse(raw);
      return new Set(arr.map((s) => BigInt(s)));
    } catch {
      return new Set<bigint>();
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...favouriteIds].map(String)),
    );
  }, [favouriteIds]);

  const toggleFavourite = useCallback((id: bigint) => {
    setFavouriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isFavourite = useCallback(
    (id: bigint) => favouriteIds.has(id),
    [favouriteIds],
  );

  return (
    <FavouritesContext.Provider
      value={{ favouriteIds, toggleFavourite, isFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx)
    throw new Error("useFavourites must be used within FavouritesProvider");
  return ctx;
}
