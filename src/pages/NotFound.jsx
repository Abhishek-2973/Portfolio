import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container page-section">

      <p className="section-label">404</p>

      <h1 className="page-title">
        Page not found.
      </h1>

      <Link to="/" className="button">
        Back home
      </Link>

    </section>
  );
}
