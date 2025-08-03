import { useEffect, useState } from 'react';
import { fetchPosts, Post } from '../services/fetchPosts';

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = async (reset = false) => {
    try {
      const currentPage = reset ? 0 : page;
      const data = await fetchPosts(10, currentPage * 10);
      
      if (reset) {
        setPosts(data.posts);
        setPage(1);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
        setPage(prev => prev + 1);
      }
      
      setHasMore(data.posts.length === 10 && (currentPage * 10 + data.posts.length) < data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return {
    posts,
    loading,
    refreshing,
    hasMore,
    loadMore: () => {
      if (!loading && hasMore) {
        loadPosts();
      }
    },
    refresh: () => {
      setRefreshing(true);
      setPage(0);
      setHasMore(true);
      loadPosts(true);
    },
  };
};
