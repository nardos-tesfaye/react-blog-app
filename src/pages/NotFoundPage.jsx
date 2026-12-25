import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";

export default function NotFoundPage() {
  return (
    <section className="page not-found-page">
      <StatusMessage
        variant="empty"
        title="404 — Page not found"
        message="The URL you requested does not exist in this app."
      />

      <Link to="/" className="btn-primary">
        Go back to posts
      </Link>
    </section>
  );
}
