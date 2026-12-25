import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext(null);

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=8";
const LOCAL_POSTS_KEY = "pink-blog-local-posts";

const STARTER_POSTS = [
  {
    id: "starter-1",
    title: "Welcome to My React Blog",
    author: "Nardi",
    body: 'Thanks for stopping by! This blog is built with React, React Router, and the Context API. Click "New Post" in the navbar to publish a draft—it stays saved in your browser even after a refresh.',
    createdAt: "Featured",
  },
  {
    id: "starter-2",
    title: "5 Small Habits for Better Coding Focus",
    author: "Cassiopeia",
    body: "Breaking big tasks into small components, committing often to Git, and verifying one route at a time makes debugging much calmer.",
    createdAt: "2 days ago",
  },
  {
    id: "starter-3",
    title: "Designing with Soft Pastels",
    author: "Nardi",
    body: "Custom CSS properties keep rose backgrounds, pill buttons, and high-contrast plum text consistent across every page.",
    createdAt: "3 days ago",
  },
];

function readLocalPosts() {
  try {
    const raw = localStorage.getItem(LOCAL_POSTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalPosts(posts) {
  try {
    localStorage.setItem(LOCAL_POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function normalizeApiPost(post) {
  return {
    id: `api-${post.id}`,
    title: post.title,
    author: `Writer #${post.userId}`,
    body: post.body,
    createdAt: "API Post",
  };
}

function mergeUniquePosts(localPosts, feedPosts) {
  const seen = new Set();
  const merged = [];

  for (const post of [...localPosts, ...feedPosts]) {
    const key = String(post.id);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(post);
    }
  }

  return merged;
}

export function PostsProvider({ children }) {
  const [localPosts, setLocalPosts] = useState(() => readLocalPosts());
  const [feedPosts, setFeedPosts] = useState(STARTER_POSTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    writeLocalPosts(localPosts);
  }, [localPosts]);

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
          const normalized = Array.isArray(data)
            ? data.map(normalizeApiPost)
            : [];
          setFeedPosts(normalized.length > 0 ? normalized : STARTER_POSTS);
          setUsingFallback(normalized.length === 0);
        }
      } catch (err) {
        if (!ignore) {
          setFeedPosts(STARTER_POSTS);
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

    setLocalPosts((prev) => [newPost, ...prev]);
    setError("");
  }

  function deletePost(id) {
    setLocalPosts((prev) =>
      prev.filter((post) => String(post.id) !== String(id)),
    );
  }

  const posts = mergeUniquePosts(localPosts, feedPosts);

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
        deletePost,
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
