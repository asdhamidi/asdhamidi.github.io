// Small animated pieces shared across pages. Every effect here is decoration:
// the plain text is always present for screen readers, and motion is skipped
// when the visitor prefers reduced motion.
import { useEffect, useRef, useState } from "react";

export const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// A number that counts up from 0 the first time the site loads, then
// stays put on later page changes.
let countedUp = false;
export function CountUp({ value }) {
  const [n, setN] = useState(countedUp || reduceMotion() ? value : 0);
  useEffect(() => {
    if (countedUp || reduceMotion()) return;
    let raf;
    const start = performance.now() + 250;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 700));
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
      else countedUp = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span aria-label={value}>{n}</span>;
}

// "02" rolls up from 00 like an odometer: each digit spins one full turn
// and stops on its value.
export function Odometer({ value }) {
  return (
    <span className="odo" aria-label={value} role="img">
      {value.split("").map((d, i) => (
        <span key={i} className="odo__digit" aria-hidden="true" style={{ "--d": Number(d), "--i": i }}>
          <span className="odo__strip">
            {Array.from({ length: 20 }, (_, n) => (
              <span key={n}>{n % 10}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

// A tiny DAG (four nodes, four edges) that draws itself when its row is hovered.
export function DagIcon() {
  return (
    <svg className="dag" viewBox="0 0 24 12" aria-hidden="true">
      <path pathLength="1" d="M3 6 L11 2.5" />
      <path pathLength="1" d="M3 6 L11 9.5" />
      <path pathLength="1" d="M11 2.5 L21 6" />
      <path pathLength="1" d="M11 9.5 L21 6" />
      <circle cx="3" cy="6" r="1.8" />
      <circle cx="11" cy="2.5" r="1.8" />
      <circle cx="11" cy="9.5" r="1.8" />
      <circle cx="21" cy="6" r="1.8" />
    </svg>
  );
}

// Sun in the light theme, moon in the dark one; the toggle morphs between them.
export function ThemeIcon() {
  return (
    <svg className="theme-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <mask id="theme-icon-cut">
        <rect width="24" height="24" fill="white" />
        <circle className="theme-icon__cut" cx="17" cy="7" r="7" fill="black" />
      </mask>
      <circle className="theme-icon__core" cx="12" cy="12" r="8" fill="currentColor" mask="url(#theme-icon-cut)" />
      <g className="theme-icon__rays" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5" />
      </g>
    </svg>
  );
}

// ↑ ↑ ↓ ↓ ← → ← → B A toggles a green-on-black terminal look.
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function useKonami(onUnlock) {
  useEffect(() => {
    let pos = 0;
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        onUnlock();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onUnlock]);
}

// Code blocks in posts get a copy button whose label turns into a drawn tick.
export function CodeBlock({ node, ...props }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setCopied(true);
    } catch {
      /* clipboard blocked: leave the button as it is */
    }
  };

  return (
    <div className="codeblock">
      <pre ref={ref} {...props} />
      <button type="button" className={`copy-btn${copied ? " is-copied" : ""}`} onClick={copy} aria-label={copied ? "Copied" : "Copy code"}>
        <span className="copy-btn__label">copy</span>
        <svg className="copy-btn__tick" viewBox="0 0 16 16" aria-hidden="true">
          <path pathLength="1" d="M3 8.5l3.2 3.2L13 4.8" />
        </svg>
      </button>
    </div>
  );
}

// "fin." fades in once the reader reaches the end of a post.
export function Fin() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <p ref={ref} className={`fin${seen ? " is-in" : ""}`}>
      <span aria-hidden="true">∎</span> fin.
    </p>
  );
}

// rehype plugin: wraps the first letter of a post's first paragraph in
// <span class="dropcap"> so it can be set as a large animated initial.
export function rehypeDropCap() {
  return (tree) => {
    const first = tree.children.find((n) => n.type === "element" && n.tagName === "p");
    const text = first?.children?.[0];
    if (!text || text.type !== "text") return;
    const match = text.value.match(/^(\s*)(\p{L})/u);
    if (!match) return;
    const [whole, space, letter] = match;
    first.children.splice(
      0,
      1,
      ...(space ? [{ type: "text", value: space }] : []),
      { type: "element", tagName: "span", properties: { className: ["dropcap"] }, children: [{ type: "text", value: letter }] },
      { type: "text", value: text.value.slice(whole.length) }
    );
  };
}
