import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <section className="page about-page">
      <h1>About React Blog</h1>
      <p className="page-subtitle">
        A small multi-page blog built with React, React Router, and the Context
        API.
      </p>

      <div className="about-content">
        <h2>What This App Does</h2>
        <p>
          Posts are fetched on initial load from a public JSON API using{" "}
          <code>useEffect</code> with loading, error, and empty state handling.
          You can also publish new posts through a validated form, and they
          appear right away at the top of the feed without reloading the page.
        </p>

        <h2>Built With</h2>
        <ul>
          <li>React &amp; Vite for fast component-based development</li>
          <li>React Router for client-side navigation and dynamic post URLs</li>
          <li>Context API for sharing posts across pages</li>
        </ul>

        <Link to="/" className="btn-primary">
          Browse Posts
        </Link>
      </div>
    </section>
  );
}
