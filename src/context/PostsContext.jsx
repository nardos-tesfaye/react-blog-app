import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext(null);

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=8";

const FALLBACK_POSTS = [
  {
    id: "fallback-1",
    title: "Welcome to the Pink Blog",
    author: "Cassiopeia",
    body: "Sample post loaded automatically because JSONPlaceholder could not be reached on this network.",
    createdAt: "Local fallback",
  },
  {
    id: "fallback-2",
    title: "Testing New Post Drafts",
    author: "Cassiopeia",
    body: "Click New Post in the navigation bar to publish a draft and see it appear at the top of the feed.",
    createdAt: "Local fallback",
  },
];

function normalizeApiPost(post) {
  return {
    id: post.id,
    title: post.title,
    author: `Writer #${post.userId}`,
    body: post.body,
    createdAt: "API Post",
  };
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadPosts() {
      setLoading(true);
      setError("");
      setUsingFallback(false);

      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) {
          setPosts(Array.isArray(data) ? data.map(normalizeApiPost) : []);
        }
      } catch (err) {
        if (!ignore) {
          setPosts(FALLBACK_POSTS);
          setUsingFallback(true);
          setError(err instanceof Error ? err.message : "Failed to fetch");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      ignore = true;
    };
  }, []);

  function addPost({ title, author, body }) {
    const newPost = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      body: body.trim(),
      createdAt: "Just now",
    };

    setPosts((prev) => [newPost, ...prev]);
    setError("");
  }

  function getPostById(id) {
    return posts.find((post) => String(post.id) === String(id));
  }

  return (
    <PostsContext.Provider
      value={{
        posts,
        loading,
        error,
        usingFallback,
        addPost,
        getPostById,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts must be used inside a PostsProvider");
  }
  return context;
}
