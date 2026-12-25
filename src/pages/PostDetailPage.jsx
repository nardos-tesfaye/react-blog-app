import { Link, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import StatusMessage from "../components/StatusMessage";

export default function PostDetailPage() {
  const { id } = useParams();
  const { getPostById, loading, error } = usePosts();

  const post = getPostById(id);

  return (
    <article className="page detail-page">
      <Link to="/" className="back-link">
        ← Back to all posts
      </Link>

      {loading && (
        <StatusMessage
          variant="loading"
          title="Loading post..."
          message="Checking available articles."
        />
      )}

      {!loading && error && (
        <StatusMessage
          variant="error"
          title="Unable to verify post"
          message={error}
        />
      )}

      {!loading && !error && !post && (
        <StatusMessage
          variant="empty"
          title="Post not found"
          message={`No post matched ID "${id}".`}
        />
      )}

      {!loading && !error && post && (
        <>
          <header className="detail-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span>By {post.author}</span>
              <span>{post.createdAt}</span>
            </div>
          </header>

          <div className="detail-body">
            <p>{post.body}</p>
          </div>
        </>
      )}
    </article>
  );
}
