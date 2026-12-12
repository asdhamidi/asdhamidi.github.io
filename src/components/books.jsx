import { useSearchParams } from "react-router-dom";
import { Chapter, Leader } from "./layout";
import { books, antilibrary } from "../data/site";
import useTitle from "../hooks/use-title";

function Shelf({ list }) {
  return (
    <div className="two-col">
      {list.map((b) => (
        <Leader
          key={b.title}
          title={b.title}
          aside={b.author}
          asideBack={b.genre ? [b.year, b.genre].filter(Boolean).join(" · ") : undefined}
          size="sm"
        />
      ))}
    </div>
  );
}

const SHELVES = [
  { key: "library", list: books, note: "some books i recommend." },
  // Books owned and not yet read: after Umberto Eco's antilibrary.
  { key: "antilibrary", list: antilibrary, note: "on the shelf, not yet read." },
];

export default function Books() {
  useTitle("books");
  // The open shelf lives in the URL (?shelf=antilibrary) so it can be linked.
  const [params, setParams] = useSearchParams();
  const current = SHELVES.find((s) => s.key === params.get("shelf")) ?? SHELVES[0];
  const open = (key) => setParams(key === "library" ? {} : { shelf: key }, { replace: true });

  // Left/right arrows move between tabs, as in any tab list.
  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const i = SHELVES.indexOf(current);
    const next = SHELVES[(i + (e.key === "ArrowRight" ? 1 : SHELVES.length - 1)) % SHELVES.length];
    open(next.key);
    document.getElementById(`shelf-tab-${next.key}`)?.focus();
  };

  return (
    <Chapter name="books">
      <section className="group">
        <div className="shelf-tabs label" role="tablist" aria-label="Shelves" onKeyDown={onKeyDown}>
          {SHELVES.map((s) => (
            <button
              key={s.key}
              id={`shelf-tab-${s.key}`}
              type="button"
              role="tab"
              aria-selected={s === current}
              aria-controls="shelf-panel"
              tabIndex={s === current ? 0 : -1}
              className="shelf-tab"
              onClick={() => open(s.key)}
            >
              {s.key}
              <sup>{s.list.length}</sup>
            </button>
          ))}
        </div>
        <div id="shelf-panel" role="tabpanel" aria-labelledby={`shelf-tab-${current.key}`} key={current.key}>
          {current.note && <p className="group__note">{current.note}</p>}
          <Shelf list={current.list} />
        </div>
      </section>
    </Chapter>
  );
}
