import { useEffect, useState } from "react";
import { Chapter, Leader } from "./layout";
import useTitle from "../hooks/use-title";
import edAug from "../assets/editions/2026-08.jpg";
import edOct from "../assets/editions/2026-10.jpg";
import edDec from "../assets/editions/2026-12.jpg";

// The site's printing history, as a book would list it. Screenshots are of
// the home page as it shipped, built from the commits of the time.
const EDITIONS = [
  { name: "first edition", date: "August 2026", note: "a sidebar of links, and a lot of grey", img: edAug },
  { name: "first edition, second printing", date: "October 2026", note: "books joined the sidebar; the words got kinder", img: edOct },
  { name: "second edition", date: "December 2026", note: "rebound as a book of chapters", img: edDec, current: true },
];

const builtAt = new Date(__BUILD_DATE__);
const builtOn = builtAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const commit = __BUILD_COMMIT__;

// A colour chip next to a hex value.
function Swatch({ color }) {
  return <span className="swatch" style={{ background: color }} aria-hidden="true" />;
}

// What loading this page cost, read from the browser's own timing records,
// printed the way a database prints a query plan.
function usePageStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    const read = () => {
      const nav = performance.getEntriesByType("navigation")[0];
      const res = performance.getEntriesByType("resource");
      const bytes = [nav, ...res].reduce((n, e) => n + (e?.transferSize || e?.encodedBodySize || 0), 0);
      const hosts = new Set(res.map((r) => new URL(r.name).host).filter((h) => h !== location.host));
      setStats({
        kb: Math.round(bytes / 1024),
        requests: res.length + 1,
        ms: nav ? Math.round(nav.loadEventEnd || nav.domContentLoadedEventEnd) : null,
        hosts: [...hosts],
        cookies: document.cookie ? document.cookie.split(";").length : 0,
      });
    };
    if (document.readyState === "complete") read();
    else window.addEventListener("load", read, { once: true });
  }, []);
  return stats;
}

// How the site is made, and what it is made of. Linked from the footer note.
export default function Colophon() {
  useTitle("colophon");
  const stats = usePageStats();

  return (
    <Chapter name="colophon" title="colophon" intro="how this was made, and what it is made of.">
      <section className="group" aria-labelledby="type-label">
        <p id="type-label" className="label">type</p>
        <Leader aside="text and headings" title={<span style={{ fontFamily: "var(--sans)" }}>Sofia Sans</span>} size="sm" />
        <Leader aside="paths, dates, labels" title={<span style={{ fontFamily: "var(--mono)" }}>Google Sans Code</span>} size="sm" />
        <Leader aside="book titles" title={<span style={{ fontFamily: "var(--book)" }}>Alegreya</span>} size="sm" />
      </section>

      <section className="group" aria-labelledby="colour-label">
        <p id="colour-label" className="label">colour</p>
        <Leader
          aside="day"
          title={<span className="swatch-row"><Swatch color="#8A2BE2" /> #8A2BE2 on <Swatch color="#FFFFFF" /> #FFFFFF</span>}
          size="sm"
        />
        <Leader
          aside="night"
          title={<span className="swatch-row"><Swatch color="#FFEC00" /> #FFEC00 on <Swatch color="#121212" /> #121212</span>}
          size="sm"
        />
      </section>

      <section className="group" aria-labelledby="build-label">
        <p id="build-label" className="label">build</p>
        <Leader aside="written in" title="React, with Markdown for the posts" size="sm" />
        <Leader aside="bundled by" title="Vite" size="sm" />
        <Leader aside="shipped by" title="GitHub Actions to GitHub Pages, on every push to main" size="sm" />
        <Leader
          aside="last run"
          title={
            <span>
              {builtOn}
              {commit && <span className="muted"> · {commit}</span>}
            </span>
          }
          size="sm"
        />
      </section>

      <section className="group" aria-labelledby="editions-label">
        <p id="editions-label" className="label">editions</p>
        <div className="editions">
          {EDITIONS.map((e) => (
            <figure key={e.date} className={`edition${e.current ? " is-current" : ""}`}>
              <img src={e.img} alt={`the home page in ${e.date}`} loading="lazy" />
              <figcaption>
                <span className="edition__name">{e.name}</span>
                <span className="edition__date">{e.date}{e.current && " · you are here"}</span>
                <span className="edition__note">{e.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {stats && (
        <section className="group" aria-labelledby="plan-label">
          <p id="plan-label" className="label">this visit</p>
          <pre className="query-plan">
            {`-> load site  (actual time=${stats.ms ?? "?"} ms)
   -> ${stats.requests} requests, ${stats.kb} KB transferred
   -> third parties: ${stats.hosts.length ? stats.hosts.join(", ") : "none"}
   -> trackers: 0 · cookies: ${stats.cookies}`}
          </pre>
          <p className="group__note">measured just now, in your browser.</p>
        </section>
      )}

      <section className="group" aria-labelledby="borrowed-label">
        <p id="borrowed-label" className="label">borrowed from</p>
        <Leader href="https://gwern.net/design" aside="the 404 that guesses, and care for small details" title="gwern.net" size="sm" />
        <Leader href="https://maggieappleton.com" aside="the antilibrary" title="Maggie Appleton" size="sm" />
        <Leader href="https://danilafe.com/blog/blog_microfeatures/" aside="the case for microfeatures" title="Daniel Fedorin" size="sm" />
      </section>

      <section className="group" aria-labelledby="find-label">
        <p id="find-label" className="label">things to find</p>
        <p className="group__note">a few small things are hidden around the site. some hints:</p>
        <ul className="hints">
          <li>the greeting has an opinion.</li>
          <li>some words change if you linger.</li>
          <li>the mail link prefers to be held.</li>
          <li>the pipeline keeps logs, if you ask.</li>
          <li>old cheat codes still work.</li>
          <li>typos have a way home.</li>
        </ul>
      </section>
    </Chapter>
  );
}
