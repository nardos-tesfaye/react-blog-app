import { Link } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import PostCard from "../components/PostCard";
import StatusMessage from "../components/StatusMessage";

export default function PostListPage() {
  const { posts, loading, error } = usePosts();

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

      {!loading && error && (
        <StatusMessage
          variant="error"
          title="Could not load posts"
          message={error}
        />
      )}

      {!loading && !error && posts.length == 0 && (
        <StatusMessage
          variant="empty"
          title="No posts yet"
          message="Be the first to publish a post using the form."
        />
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
