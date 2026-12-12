import { Link, useLocation } from "react-router-dom";
import { getAllPosts } from "../utils/posts";
import { projects, PROJECT_PAGES_ENABLED } from "../data/site";
import useTitle from "../hooks/use-title";

// Every real address, for guessing what a mistyped one meant.
function knownPaths() {
  return [
    "/", "/about", "/work", "/books", "/blog", "/chess", "/colophon",
    ...getAllPosts().map((p) => `/blog/${p.slug}`),
    ...(PROJECT_PAGES_ENABLED ? projects.filter((p) => p.caseStudy).map((p) => `/work/${p.slug}`) : []),
  ];
}

// Edit distance: how many single-character changes turn a into b.
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

// A fuzzy join of the missing path against the real ones: the closest
// match, if it is close enough to be a typo rather than a different page.
// A shortened slug ("/blog/py4jj") is also matched against the start of the
// real one, judged by the last segment alone so "/blog/xyz" finds nothing.
function closestPath(path) {
  const clean = path.toLowerCase().replace(/\/+$/, "") || "/";
  const seg = clean.split("/").pop();
  const fullLimit = Math.max(2, Math.floor(clean.length * 0.3));
  const headLimit = seg.length >= 4 ? Math.floor(seg.length * 0.3) : -1;
  let best = null;
  for (const p of knownPaths()) {
    const full = distance(clean, p);
    const head = p.length > clean.length ? distance(clean, p.slice(0, clean.length)) : Infinity;
    const d = full <= fullLimit ? full : head <= headLimit ? head : null;
    if (d !== null && d > 0 && (!best || d < best.d)) best = { path: p, d };
  }
  return best;
}

// 404: a pipeline that breaks in the middle and keeps dripping.
export default function NotFound({ title = "this pipe leads nowhere." }) {
  useTitle("not found");
  const { pathname } = useLocation();
  const guess = closestPath(pathname);

  return (
    <section className="not-found">
      <svg className="broken-pipe" viewBox="0 0 320 70" aria-hidden="true">
        <path className="broken-pipe__line" pathLength="1" d="M4 24 H132 q8 0 10 6" />
        <path className="broken-pipe__line broken-pipe__line--right" pathLength="1" d="M316 24 H184 q-8 0 -10 6" />
        <path className="broken-pipe__drop" d="M142 32 q-3.5 5 0 7 q3.5 -2 0 -7 z" />
      </svg>
      <p className="label">404 · 0 rows returned</p>
      <h1>{title}</h1>
      {guess && (
        <p className="not-found__guess">
          did you mean <Link to={guess.path}>{guess.path}</Link>?{" "}
          <span className="muted">fuzzy match, {guess.d} {guess.d === 1 ? "edit" : "edits"} away</span>
        </p>
      )}
      <p className="not-found__links">
        <Link to="/" className="mono-link">← back to the start</Link>
        <Link to="/blog" className="mono-link">read the blog →</Link>
      </p>
    </section>
  );
}
