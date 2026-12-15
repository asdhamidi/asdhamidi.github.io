// Small animated pieces shared across pages. Every effect here is decoration:
// the plain text is always present for screen readers, and motion is skipped
// when the visitor prefers reduced motion.
import { useEffect, useRef, useState } from "react";
import Seal from "./seal";

export const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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
      <Seal size={34} /> <span>fin.</span>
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

// Typographic pass over post text: curly quotes and apostrophes, en dashes
// for " -- ", and runs of capitals (JVM, API, DAG) set in small caps.
// Code is left exactly as written.
const SKIP = new Set(["code", "pre", "kbd", "samp", "script", "style"]);

export function smarten(text) {
  return text
    .replace(/(^|[\s([{\u2014\u2013-])"/g, "$1\u201c")
    .replace(/"/g, "\u201d")
    .replace(/(^|[\s([{\u201c\u2014\u2013-])'/g, "$1\u2018")
    .replace(/'/g, "\u2019")
    .replace(/ -- /g, " \u2013 ")
    .replace(/---/g, "\u2014");
}

const CAPS = /\b([A-Z]{3,}s?)\b/g;

function splitCaps(value) {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(CAPS)) {
    if (m.index > last) out.push({ type: "text", value: value.slice(last, m.index) });
    out.push({ type: "element", tagName: "span", properties: { className: ["caps"] }, children: [{ type: "text", value: m[0] }] });
    last = m.index + m[0].length;
  }
  if (last < value.length) out.push({ type: "text", value: value.slice(last) });
  return out;
}

export function rehypeTypography() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type === "element") {
        if (!SKIP.has(child.tagName)) walk(child);
        return [child];
      }
      if (child.type !== "text") return [child];
      return splitCaps(smarten(child.value));
    });
  };
  return (tree) => walk(tree);
}
