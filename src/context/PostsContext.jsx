import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext(null);

const API_URL = "https://jsonplaceholder.typecode.com/posts?_limit=8";

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const data = await response.json();
        const normalized = data.map((item) => ({
          id: String(item.id),
          title: item.title,
          author: `Author #&{item.userId}`,
          body: item.body,
          createdAt: "Imported post",
        }));

        setPosts(normalized);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load posts.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
    return () => controller.abort();
  }, []);

  function addPost(newPost) {
    const created = {
      id: String(Date.now()),
      title: newPost.title.trim(),
      author: newPost.author.trim() || "Guest Writer",
      body: newPost.body.trim(),
      createdAt: new Date().toLocaleDateString(),
    };
    setPosts((prev) => [created, ...prev]);
    return created;
  }

  function getPostById(id) {
    return posts.find((post) => String(post.id) === String(id));
  }

  return (
    <PostsContext.Provider
      value={{ posts, loading, error, addPost, getPostById }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) {
    throw new Error("usePosts must be use inside PostsProvider");
  }
  return ctx;
}
