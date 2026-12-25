import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./icon";
import { ThemeIcon, reduceMotion } from "./fx";
import { chapters, chapter, tongues } from "../data/chapters";
import { links } from "../data/site";
import resumePDF from "../assets/Asadullah_Hamidi_Resume.pdf";

export function Header({ theme, toggleTheme }) {
  const { pathname } = useLocation();
  // Breadcrumb: every segment but the last links back up the path.
  const parts = pathname.replace(/\/$/, "").split("/").filter(Boolean);


  // The header is sticky; mark when the page has scrolled under it.
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const check = () => setStuck(window.scrollY > 4);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <header className={`site-header${parts.length ? " site-header--inner" : ""}${stuck ? " is-stuck" : ""}`}>
      <div className="site-header__brand">
        <Link to="/" className="wordmark" aria-label="asad. home">
          a<span className="wordmark__rest">sad</span>
          <span className="bang accent" aria-hidden="true">
            <span className="bang__dot">.</span>
            <span className="bang__mark">!</span>
          </span>
        </Link>
        {parts.length > 0 && (
          <nav className="crumb" aria-label="Breadcrumb">
            {parts.map((part, i) => {
              const to = "/" + parts.slice(0, i + 1).join("/");
              const last = i === parts.length - 1;
              return (
                <span key={to} className="crumb__part">
                  <span className="crumb__sep">/</span>
                  {last ? <span aria-current="page">{part}</span> : <Link to={to}>{part}</Link>}
                </span>
              );
            })}
          </nav>
        )}
      </div>
      <div className="site-header__nav">
        <nav aria-label="Main">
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
          <ThemeIcon />
        </button>
      </div>
    </header>
  );
}

// Last deploy: "Dec 2026" normally, an ISO timestamp on hover.
const buildDate = new Date(__BUILD_DATE__);
const lastRun = buildDate.toLocaleDateString("en-US", { month: "short", year: "numeric" });
const lastRunIso = buildDate.toISOString().replace(/\.\d{3}Z$/, "Z");

const GLYPHS = "0123456789abcdef";
const SEPARATORS = /[-:TZ ]/;

// Swaps between the two dates with a short "decoding" scramble:
// characters settle left to right, the rest flicker as random hex.
const LOG_LINES = [
  "[INFO] run ok · 0 rows dropped",
  "[INFO] dag asad.portfolio succeeded in 0.42s",
  "[WARN] 1 leak detected · patched",
  "[INFO] gold layer refreshed",
  "[DEBUG] chai level: low",
  "[INFO] schema check passed · 0 drift",
  "[INFO] backfill complete · 7 posts, 25 books",
  "[INFO] watermark advanced · late data welcomed",
  "[WARN] schema drift: someone renamed user_id again",
  "[INFO] dedup complete · 42 twins separated",
  "[ERROR] NULL in a NOT NULL column · nice try",
  "[WARN] skewed partition · one executor doing all the work",
  "[INFO] OPTIMIZE done · 10,000 small files → 12",
  "[INFO] idempotency check · ran twice, same result",
  "[WARN] upstream says 'no changes' · verifying anyway",
  "[INFO] SLA met · with 3s to spare",
  "[DEBUG] SELECT * detected · judging silently",
  "[INFO] CDC synced · 3 inserts, 1 update, 0 regrets",
  "[ERROR] works on my cluster · retrying (3/3)",
  "[INFO] lineage traced · it was Excel all along",
  "[DEBUG] timezone bug found · IST is +05:30, not vibes",
  "[INFO] chai refilled · throughput restored",
];

function PipelineRun() {
  const [text, setText] = useState(lastRun);
  const [iso, setIso] = useState(false);
  const [logs, setLogs] = useState([]);
  const timer = useRef(null);
  const logId = useRef(0);

  // Clicking the note prints a fake log line above it, which floats away.
  const log = () => {
    const id = ++logId.current;
    const line = LOG_LINES[Math.floor(Math.random() * LOG_LINES.length)];
    setLogs((l) => [...l.slice(-2), { id, line }]);
    setTimeout(() => setLogs((l) => l.filter((x) => x.id !== id)), 2600);
  };

  const decodeTo = (target) => {
    clearInterval(timer.current);
    setIso(target === lastRunIso);
    if (reduceMotion()) return setText(target);
    const frames = 16;
    let frame = 0;
    timer.current = setInterval(() => {
      frame += 1;
      const settled = Math.floor((target.length * frame) / frames);
      setText(
        target
          .split("")
          .map((ch, i) => (i < settled || SEPARATORS.test(ch) ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame >= frames) clearInterval(timer.current);
    }, 30);
  };

  useEffect(() => () => clearInterval(timer.current), []);

  return (
    <span
      className="colophon"
      role="button"
      tabIndex={0}
      onMouseEnter={() => decodeTo(lastRunIso)}
      onMouseLeave={() => decodeTo(lastRun)}
      onClick={log}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), log())}
    >
      last pipeline run:{" "}
      <time dateTime={lastRunIso} className={`colophon__time${iso ? " is-iso" : ""}`}>
        {text}
      </time>
      <span className="colophon__logs" aria-live="polite">
        {logs.map((l) => (
          <span key={l.id} className="log-line">{l.line}</span>
        ))}
      </span>
    </span>
  );
}

// mail: a click opens the mail app as usual; press and hold for 0.6s copies
// the address instead and shows "copied" for a moment.
function MailLink() {
  const [state, setState] = useState("idle"); // idle | holding | copied
  const timer = useRef(null);
  const longPressed = useRef(false);
  const address = links.mail.replace(/^mailto:/, "");

  const start = () => {
    longPressed.current = false;
    setState("holding");
    timer.current = setTimeout(async () => {
      longPressed.current = true;
      try {
        await navigator.clipboard.writeText(address);
        setState("copied");
        setTimeout(() => setState("idle"), 1400);
      } catch {
        setState("idle");
      }
    }, 600);
  };
  const cancel = () => {
    clearTimeout(timer.current);
    setState((s) => (s === "holding" ? "idle" : s));
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <a
      href={links.mail}
      className={`mail-link affix-link${state === "holding" ? " is-holding" : ""}${state === "copied" ? " is-copied" : ""}`}
      title="click to write · hold to copy"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => longPressed.current && e.preventDefault()}
    >
      {state === "copied" ? "copied" : <><span className="affix" aria-hidden="true">@</span>mail</>}
    </a>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  );
}

export function Footer() {
  // "résumé" drops a few pixels on click, like a file falling into downloads.
  const [dropping, setDropping] = useState(false);
  return (
    <footer className="site-footer">
      {/* Hovering the note also unfolds a line about how the site is made. */}
      <div className="footer-note">
        <PipelineRun />
        <div className="footer-note__more">
          <span>
            set in Sofia Sans, Google Sans Code and Alegreya ·{" "}
            <Link to="/colophon">colophon →</Link>
          </span>
        </div>
      </div>
      <span className="site-footer__links">
        <MailLink />
        {/* Hover adds a small mark: <github>, linkedin + briefcase, @mail. */}
        <a href={links.github} className="affix-link">
          <span className="affix" aria-hidden="true">&lt;</span>github<span className="affix" aria-hidden="true">&gt;</span>
        </a>
        <a href={links.linkedin} className="affix-link">
          linkedin<span className="affix affix--icon" aria-hidden="true"><BriefcaseIcon /></span>
        </a>
        <a href={links.lichess} className="lichess-link">lichess</a>
        <a
          href={resumePDF}
          download="Asadullah_Hamidi_Resume.pdf"
          className={`resume-link${dropping ? " is-dropping" : ""}`}
          onClick={() => setDropping(true)}
          onAnimationEnd={() => setDropping(false)}
        >
          résumé
        </a>
      </span>
    </footer>
  );
}

// A list row: small label on top (date, topic, author), the title under it,
// and an optional note under the title.
// `asideBack` gives the label a back face that flips into view on hover.
export function Leader({ to, href, title, note, aside, asideBack, size = "md" }) {
  const body = (
    <>
      {aside &&
        (asideBack ? (
          <span className="leader__aside flip">
            <span className="flip__inner">
              <span className="flip__face">{aside}</span>
              <span className="flip__face flip__face--back" aria-hidden="true">{asideBack}</span>
            </span>
          </span>
        ) : (
          <span className="leader__aside">{aside}</span>
        ))}
      <span className="leader__title">
        <span className="leader__text">{title}</span>
      </span>
      {note && <span className="leader__note">{note}</span>}
    </>
  );
  const className = `leader leader--${size}`;
  if (to) return <Link to={to} className={className}>{body}</Link>;
  if (href)
    return (
      <a href={href} className={`${className} leader--ext`} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  return <div className={className}>{body}</div>;
}

// The chapter's icon, with an optional label after it ("October 2026").
export function ChapterMark({ name, label }) {
  return (
    <div className="chapter-mark">
      <Icon name={name} />
      {label && <span>{label}</span>}
    </div>
  );
}

// Two columns: the chapter's title on the left, its contents on the right.
export function Chapter({ name, title, intro, children }) {
  // Pages outside the four chapters (the colophon) pass their own title.
  const c = chapter(name) ?? {};
  const t = tongues[name];
  return (
    <section className={`chapter chapter--${name}`}>
      <div className="chapter__head">
        <h1>{title ?? c.title}</h1>
        {t && (
          <p className="tongues">
            <span lang="hi">{t.hi}</span>
            <span className="tongues__dot" aria-hidden="true">·</span>
            <span lang="ur" dir="rtl">{t.ur}</span>
          </p>
        )}
        {(intro ?? c.line) && <p className="chapter__intro">{intro ?? c.line}</p>}
      </div>
      <div className="chapter__body">{children}</div>
    </section>
  );
}
