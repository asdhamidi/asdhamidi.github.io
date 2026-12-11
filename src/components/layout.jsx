import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./icon";
import { chapters, chapter } from "../data/chapters";
import { links } from "../data/site";
import resumePDF from "../assets/Asadullah_Hamidi_Resume.pdf";

export function Header({ theme, toggleTheme }) {
  const { pathname } = useLocation();
  // Breadcrumb: every segment but the last links back up the path.
  const parts = pathname.replace(/\/$/, "").split("/").filter(Boolean);

  // On phones the nav scrolls sideways; keep the current section in view.
  const navRef = useRef(null);
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector(".nav-link.active");
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="site-header__brand">
        <Link to="/" className="wordmark">
          asad<span className="accent">.</span>
        </Link>
        {parts.length > 0 && (
          <nav className="crumb" aria-label="Breadcrumb">
            {parts.map((part, i) => {
              const to = "/" + parts.slice(0, i + 1).join("/");
              const last = i === parts.length - 1;
              return (
                <span key={to}>
                  <span className="crumb__sep">/</span>
                  {last ? <span aria-current="page">{part}</span> : <Link to={to}>{part}</Link>}
                </span>
              );
            })}
          </nav>
        )}
      </div>
      <div className="site-header__nav">
        <nav aria-label="Main" ref={navRef}>
          {chapters.map((c) => (
            <NavLink key={c.key} to={c.path} className="nav-link">
              {c.title}
              {c.count !== null && <sup>{c.count}</sup>}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          <Icon name="theme" />
        </button>
      </div>
    </header>
  );
}

// Month and year of the last deploy, e.g. "Dec 2026".
const lastRun = new Date(__BUILD_DATE__).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export function Footer() {
  return (
    <footer className="site-footer">
      <span className="colophon">asad. · last pipeline run: {lastRun}</span>
      <span className="site-footer__links">
        <a href={links.mail}>mail</a>
        <a href={links.github}>github</a>
        <a href={links.linkedin}>linkedin</a>
        <a href={links.lichess}>lichess</a>
        <a href={resumePDF} download="Asadullah_Hamidi_Resume.pdf">résumé</a>
      </span>
    </footer>
  );
}

// A list row: small label on top (date, topic, author), the title under it,
// and an optional note under the title.
export function Leader({ to, href, title, note, aside, size = "md" }) {
  const body = (
    <>
      {aside && <span className="leader__aside">{aside}</span>}
      <span className="leader__title">{title}</span>
      {note && <span className="leader__note">{note}</span>}
    </>
  );
  const className = `leader leader--${size}`;
  if (to) return <Link to={to} className={className}>{body}</Link>;
  if (href)
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  return <div className={className}>{body}</div>;
}

export function ChapterMark({ name, label }) {
  const c = chapter(name);
  return (
    <div className="chapter-mark">
      <Icon name={name} />
      <span>{label ?? `Chapter ${c.number}`}</span>
    </div>
  );
}

// Two columns: the chapter's title on the left, its contents on the right.
export function Chapter({ name, title, intro, children }) {
  const c = chapter(name);
  return (
    <section className={`chapter chapter--${name}`}>
      <div className="chapter__head">
        <ChapterMark name={name} />
        <h1>{title ?? c.title}</h1>
        {intro && <p className="chapter__intro">{intro}</p>}
      </div>
      <div className="chapter__body">{children}</div>
    </section>
  );
}
