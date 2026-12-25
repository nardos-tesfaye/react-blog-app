import { Link } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import PostCard from "../components/PostCard";
import StatusMessage from "../components/StatusMessage";

export default function PostListPage() {
  const { posts, loading, error, usingFallback } = usePosts();

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Latest Posts</h1>
          <p className="page-subtitle">
            Browse articles loaded from the API and your new drafts.
          </p>
        </div>
        <Link to="/new" className="btn-primary">
          Write a post
        </Link>
      </div>

      {loading && (
        <StatusMessage
          variant="loading"
          title="Loading Posts..."
          message="Fetching articles from the API."
        />
      )}

      {!loading && usingFallback && (
        <StatusMessage
          variant="empty"
          title="Offline / DNS fallback active"
          message="Showing local sample posts because JSONPlaceholder could not be reached."
        />
      )}

      {!loading &&
        error &&
        posts.length ===
          0(
            <StatusMessage
              variant="error"
              title="Could not load posts"
              message={error}
            />,
          )}

      {!loading && posts.length > 0 && (
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
