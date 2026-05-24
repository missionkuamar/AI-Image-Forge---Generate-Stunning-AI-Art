import { useState, useEffect, useCallback } from 'react';

export function useInfiniteScroll(itemsPerPage = 20) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadMore = useCallback((allItems) => {
    if (loading) return;
    setLoading(true);
    
    setTimeout(() => {
      const start = 0;
      const end = page * itemsPerPage;
      const newItems = allItems.slice(start, end);
      setItems(newItems);
      setHasMore(end < allItems.length);
      setLoading(false);
    }, 500);
  }, [page, itemsPerPage, loading]);

  useEffect(() => {
    setPage(1);
    setItems([]);
    setHasMore(true);
  }, []);

  return { items, loading, hasMore, loadMore, setPage, page };
}