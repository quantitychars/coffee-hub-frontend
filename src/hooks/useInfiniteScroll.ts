// src/hooks/useInfiniteScroll.ts
import { useState, useRef, useCallback, useEffect } from "react";
import api from "../api";
import { type PaginatedResponse } from "../types";

interface UseInfiniteScrollReturn<T> {
  items: T[];
  setItems: React.Dispatch<React.SetStateAction<T[]>>;
  isLoading: boolean;
  error: string | null;
  hasNextPage: boolean;
  observerRef: (node: HTMLDivElement) => void;
  addItem: (item: T) => void;
  updateItem: (updatedItem: T) => void;
  removeItem: (itemId: string | number) => void;
}

export const useInfiniteScroll = <T extends { _id: any }>(
  endpoint: string
): UseInfiniteScrollReturn<T> => {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(false);

  const page = useRef(1);
  const observer = useRef<IntersectionObserver | null>(null);

  const fetchPage = useCallback(
    async (pageNum: number) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get<PaginatedResponse<T>>(endpoint, {
          params: { page: pageNum, limit: 5 },
        });
        const { data, hasNextPage: newHasNextPage } = response.data;

        setItems((prev) => {
          if (pageNum === 1) return data; // Для першої сторінки просто повертаємо нові дані
          const existingIds = new Set(prev.map((p) => p._id));
          const newUniqueItems = data.filter((p) => !existingIds.has(p._id));
          return [...prev, ...newUniqueItems];
        });

        setHasNextPage(newHasNextPage);
        page.current = pageNum + 1;
      } catch (err) {
        setError("Failed to fetch data.");
      } finally {
        setIsLoading(false);
      }
    },
    [endpoint]
  );

  useEffect(() => {
    fetchPage(1);
  }, [fetchPage]);

  const observerRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchPage(page.current);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoading, hasNextPage, fetchPage]
  );

  const addItem = (item: T) => {
    setItems((prevItems) => [item, ...prevItems]);
  };

  const updateItem = (updatedItem: T) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item._id === updatedItem._id ? updatedItem : item
      )
    );
  };

  const removeItem = (itemId: string | number) => {
    setItems((prevItems) => prevItems.filter((item) => item._id !== itemId));
  };

  return {
    items,
    setItems,
    isLoading,
    error,
    hasNextPage,
    observerRef,
    addItem,
    updateItem,
    removeItem,
  };
};
