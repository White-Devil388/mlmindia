import { useState, useMemo, useCallback, useEffect } from "react";

export default function usePagination(items = [], perPage = 8) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  useEffect(() => {
    if (page >= totalPages) setPage(0);
  }, [page, totalPages]);

  const currentItems = useMemo(() => {
    const start = page * perPage;
    return items.slice(start, start + perPage);
  }, [items, page, perPage]);

  const goTo = useCallback(
    (p) => setPage(Math.max(0, Math.min(p, totalPages - 1))),
    [totalPages]
  );

  const next = useCallback(
    () => setPage((p) => (p + 1) % totalPages),
    [totalPages]
  );

  const prev = useCallback(
    () => setPage((p) => (p - 1 + totalPages) % totalPages),
    [totalPages]
  );

  return { page, totalPages, currentItems, goTo, next, prev };
}
