import { Link } from "react-router-dom";
import useTitle from "../hooks/use-title";

// 404: a pipeline that breaks in the middle and keeps dripping.
export default function NotFound({ title = "this pipe leads nowhere." }) {
  useTitle("not found");

  return (
    <section className="not-found">
      <svg className="broken-pipe" viewBox="0 0 320 70" aria-hidden="true">
        <path className="broken-pipe__line" pathLength="1" d="M4 24 H132 q8 0 10 6" />
        <path className="broken-pipe__line broken-pipe__line--right" pathLength="1" d="M316 24 H184 q-8 0 -10 6" />
        <path className="broken-pipe__drop" d="M142 32 q-3.5 5 0 7 q3.5 -2 0 -7 z" />
      </svg>
      <p className="label">404 · 0 rows returned</p>
      <h1>{title}</h1>
      <p className="not-found__links">
        <Link to="/" className="mono-link">← back to the start</Link>
        <Link to="/blog" className="mono-link">read the blog →</Link>
      </p>
    </section>
  );
}
