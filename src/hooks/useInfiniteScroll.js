import { useState, useEffect, useRef, useMemo, useCallback } from "react";

export default function useInfiniteScroll(items = [], batchSize = 6) {
  const [count, setCount] = useState(batchSize);
  const sentinelRef = useRef(null);

  useEffect(() => {
    setCount(batchSize);
  }, [items, batchSize]);

  const hasMore = count < items.length;

  const loadMore = useCallback(() => {
    setCount((prev) => Math.min(prev + batchSize, items.length));
  }, [batchSize, items.length]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "180px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  const visibleItems = useMemo(() => items.slice(0, count), [items, count]);

  return { visibleItems, hasMore, loadMore, sentinelRef, totalCount: items.length };
}
