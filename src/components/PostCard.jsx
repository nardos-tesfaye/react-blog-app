import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const excerpt =
    post.body.length > 130 ? `${post.body.slice(0, 130).trim()}...` : post.body;

  return (
    <article className="post-card">
      <div className="post-meta">
        <span>{post.author}</span>
        <span>{post.createdAt}</span>
      </div>

      <h2 className="post-title">
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h2>

      <p className="post-excerpt">{excerpt}</p>

      <Link to={`/posts/${post.id}`} className="read-more">
        Read post
      </Link>
    </article>
  );
}
