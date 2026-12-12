import { useEffect, useRef, useState } from "react";
import { Chapter, Leader } from "./layout";
import useTitle from "../hooks/use-title";
import { smarten } from "./fx";

const USER = "UranKhatola";
const ME = USER.toLowerCase();
const PROFILE = `https://lichess.org/@/${USER}`;
const SPEEDS = ["blitz", "rapid"];
const AT_LEAST = 50; // games per speed, so each graph has enough to show
const AT_MOST = 200; // cap on a busy three months
const DAY = 864e5;

// Kept in the browser for three days, so most visits never ask lichess at
// all. A visit after that (or the first one) fetches afresh and saves it.
const STORE = "chess:v2";
const KEEP = 3 * DAY;

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    return saved && Date.now() - saved.at < KEEP ? saved : null;
  } catch {
    return null;
  }
}

function save(data) {
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
  } catch {
    // Storage full or blocked: the page still works, it just fetches next time.
  }
}

// One game, from my side of the board.
function readGame(g) {
  const color = g.players.white.user?.id === ME ? "white" : "black";
  const mine = g.players[color];
  const theirs = g.players[color === "white" ? "black" : "white"];
  const outcome = !g.winner ? "draw" : g.winner === color ? "win" : "loss";
  const moves = (g.moves ?? "").split(" ");
  const myMoves = moves.filter((_, i) => i % 2 === (color === "white" ? 0 : 1)).slice(0, 15);
  return {
    id: g.id,
    at: g.createdAt,
    speed: g.speed,
    color,
    outcome,
    opponent: theirs.user?.name ?? (theirs.aiLevel ? `stockfish level ${theirs.aiLevel}` : "anonymous"),
    opening: g.opening?.name ? smarten(g.opening.name) : "",
    first: moves[0],
    reply: moves[1],
    before: mine.rating,
    after: mine.rating + (mine.ratingDiff ?? 0),
    // A bishop on the long diagonal, from either knight's-pawn push.
    fianchetto:
      color === "white"
        ? (myMoves.includes("g3") && myMoves.some((m) => m.startsWith("Bg2"))) ||
          (myMoves.includes("b3") && myMoves.some((m) => m.startsWith("Bb2")))
        : (myMoves.includes("g6") && myMoves.some((m) => m.startsWith("Bg7"))) ||
          (myMoves.includes("b6") && myMoves.some((m) => m.startsWith("Bb7"))),
  };
}

// Games arrive as one JSON object per line; read them as they stream in so
// the page can count along instead of sitting blank.
async function streamGames(query, onProgress) {
  const url = `https://lichess.org/api/games/user/${USER}?rated=true&opening=true&moves=true&${query}`;
  const res = await fetch(url, { headers: { Accept: "application/x-ndjson" } });
  if (!res.ok || !res.body) throw new Error(`games ${res.status}`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  const games = [];
  let rest = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    const lines = (rest + value).split("\n");
    rest = lines.pop();
    for (const line of lines) if (line.trim()) games.push(readGame(JSON.parse(line)));
    onProgress(games.length);
  }
  if (rest.trim()) games.push(readGame(JSON.parse(rest)));
  return games;
}

// One speed's games: all of the last three months, so the "lately" table is
// complete, topped up to at least 50 when I've played less than that.
async function speedGames(speed, onProgress) {
  const since = Date.now() - 90 * DAY;
  const recent = await streamGames(`perfType=${speed}&since=${since}&max=${AT_MOST}`, onProgress);
  if (recent.length >= AT_LEAST) return recent;
  return streamGames(`perfType=${speed}&max=${AT_LEAST}`, onProgress);
}

// Blitz and rapid side by side, newest first.
async function fetchGames(onProgress) {
  const read = {};
  const lists = await Promise.all(
    SPEEDS.map((speed) =>
      speedGames(speed, (n) => {
        read[speed] = n;
        onProgress(Object.values(read).reduce((a, b) => a + b, 0));
      }),
    ),
  );
  return lists.flat().sort((a, b) => b.at - a.at);
}

const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
const tally = (games) => ({
  win: games.filter((g) => g.outcome === "win").length,
  draw: games.filter((g) => g.outcome === "draw").length,
  loss: games.filter((g) => g.outcome === "loss").length,
});
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "±0");

export default function Chess() {
  useTitle("chess");
  const [state, setState] = useState(() => readSaved() ?? { loading: true });

  const load = () => {
    setState({ loading: true });
    fetch(`https://lichess.org/api/user/${USER}`)
      .then((r) => {
        if (!r.ok) throw new Error(`profile ${r.status}`);
        return r.json();
      })
      .then((profile) => {
        setState({ profile, read: 0 });
        return fetchGames((read) => setState((s) => ({ ...s, read }))).then((games) => {
          const data = { profile, games, at: Date.now() };
          save(data);
          setState(data);
        });
      })
      .catch(() => setState((s) => ({ ...s, loading: false, error: true })));
  };

  useEffect(() => {
    if (!readSaved()) load();
  }, []);

  const { profile, games } = state;

  return (
    <Chapter name="chess" title="chess" intro="how i play, and how badly.">
      {state.loading && <p className="chess-status">asking lichess…</p>}
      {state.error && (
        <p className="chess-status">
          lichess didn’t answer.{" "}
          <button type="button" className="chess-retry" onClick={load}>
            try again →
          </button>
        </p>
      )}
      {profile && <Ratings profile={profile} games={games} />}
      {profile && !games && !state.error && (
        <p className="chess-status">reading games from lichess… {state.read}</p>
      )}
      {games && (
        <>
          <Windows games={games} />
          <Openings games={games} />
          <Record profile={profile} />
          <Recent games={games} />
          <Source games={games} at={state.at} />
        </>
      )}
    </Chapter>
  );
}

// Where the numbers come from, kept small: how many games, the dates they
// span, and when lichess was last asked.
function Source({ games, at }) {
  const day = (t, year = true) =>
    new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year && { year: "numeric" }) });
  const first = games.at(-1).at;
  const last = games[0].at;
  const sameYear = new Date(first).getFullYear() === new Date(last).getFullYear();
  return (
    <p className="chess-source">
      <span>
        {games.length} games · {day(first, !sameYear)} – {day(last)}
      </span>
      <span>
        via <a href={PROFILE}>lichess</a> · updated {day(at)}
      </span>
    </p>
  );
}

function Ratings({ profile, games }) {
  const perfs = [
    ["blitz", "blitz"],
    ["rapid", "rapid"],
  ];
  const puzzle = profile.perfs?.puzzle;
  return (
    <section className="group" aria-labelledby="ratings-label">
      <p id="ratings-label" className="label">ratings</p>
      <div className="rating-charts">
        {perfs.map(([key, label]) => {
          const p = profile.perfs?.[key];
          const series = games?.filter((g) => g.speed === key).reverse() ?? null;
          return (
            <div key={key} className="rating-chart">
              <p className="rating-chart__head">
                <span className="rating-chart__name">{label}</span>
                <span className="rating-chart__now">{p?.rating}</span>
              </p>
              <p className="rating-chart__sub">{p?.games} rated games</p>
              {series ? <RatingLine games={series} label={label} /> : <div className="rating-line rating-line--empty" />}
            </div>
          );
        })}
      </div>
      {puzzle && !puzzle.prov && (
        <p className="group__note">and puzzles at {puzzle.rating}, {puzzle.games} solved, which is where the good moves go to hide.</p>
      )}
    </section>
  );
}

// Rating after each game, oldest first: one 2px line, with a crosshair and
// a note on hover. Single series, so no legend; the first and last values
// sit at the ends.
function RatingLine({ games, label }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(null);
  if (games.length < 2) return <p className="group__note">not enough {label} games yet.</p>;

  const w = 320;
  const h = 96;
  const pad = { t: 8, b: 8 };
  const values = games.map((g) => g.after);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => (i / (games.length - 1)) * w;
  const y = (v) => pad.t + (1 - (v - min) / span) * (h - pad.t - pad.b);
  const path = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");

  const onMove = (e) => {
    const box = ref.current.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left) / box.width) * (games.length - 1));
    setHover(Math.max(0, Math.min(games.length - 1, i)));
  };
  const g = hover !== null ? games[hover] : null;
  const from = new Date(games[0].at).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

  return (
    <figure className="rating-line">
      <div className="rating-line__plot">
        <svg
          ref={ref}
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          role="img"
          aria-label={`${label} rating over the last ${games.length} games, from ${values[0]} to ${values.at(-1)}, between ${min} and ${max}`}
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        >
          <line className="rating-line__grid" x1="0" x2={w} y1={y(max)} y2={y(max)} vectorEffect="non-scaling-stroke" />
          <line className="rating-line__grid" x1="0" x2={w} y1={y(min)} y2={y(min)} vectorEffect="non-scaling-stroke" />
          <path d={path} className="rating-line__path" vectorEffect="non-scaling-stroke" />
          {g && <line className="rating-line__cross" x1={x(hover)} x2={x(hover)} y1="0" y2={h} vectorEffect="non-scaling-stroke" />}
        </svg>
        {g && (
          <span className="rating-line__dot" style={{ left: `${(hover / (games.length - 1)) * 100}%`, top: `${(y(g.after) / h) * 100}%` }} />
        )}
        {g && (
          <span
            className="rating-line__tip"
            style={{ left: `${(hover / (games.length - 1)) * 100}%` }}
            data-side={hover > games.length / 2 ? "left" : "right"}
          >
            <strong>{g.after}</strong> {signed(g.after - g.before)} · {g.outcome === "win" ? "beat" : g.outcome === "loss" ? "lost to" : "drew with"} {g.opponent}
            <br />
            {new Date(g.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        )}
        <span className="rating-line__max">{max}</span>
        <span className="rating-line__min">{min}</span>
      </div>
      <figcaption>
        last {games.length} games, since {from}
      </figcaption>
    </figure>
  );
}

// Last month against the last three, side by side.
function Windows({ games }) {
  const now = Date.now();
  const windows = [
    ["last month", games.filter((g) => now - g.at <= 30 * DAY)],
    ["last 3 months", games.filter((g) => now - g.at <= 90 * DAY)],
  ];
  const change = (list, speed) => {
    const s = list.filter((g) => g.speed === speed);
    return s.length ? signed(s[0].after - s.at(-1).before) : "–";
  };
  const rows = [
    ["games", (l) => l.length],
    ["won · drawn · lost", (l) => { const t = tally(l); return `${t.win} · ${t.draw} · ${t.loss}`; }],
    ["win rate", (l) => `${pct(tally(l).win, l.length)}%`],
    ["blitz", (l) => change(l, "blitz")],
    ["rapid", (l) => change(l, "rapid")],
  ];
  return (
    <section className="group" aria-labelledby="windows-label">
      <p id="windows-label" className="label">lately</p>
      <table className="windows">
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">measure</span></th>
            {windows.map(([name]) => <th key={name} scope="col">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, f]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {windows.map(([w, list]) => <td key={w}>{list.length ? f(list) : "–"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

// The repertoire, counted from the games themselves.
function Openings({ games }) {
  const white = games.filter((g) => g.color === "white");
  const english = white.filter((g) => g.first === "c4");
  const vsE4 = games.filter((g) => g.color === "black" && g.first === "e4");
  const sicilian = vsE4.filter((g) => g.reply === "c5");
  const fian = games.filter((g) => g.fianchetto);
  const score = (list) => pct(tally(list).win, list.length);
  const always = english.length === white.length;

  return (
    <section className="group" aria-labelledby="openings-label">
      <p id="openings-label" className="label">openings</p>
      <div className="opening">
        <p className="opening__move">1. c4</p>
        <p className="opening__name">the English, as white</p>
        <p className="opening__line">
          {english.length} of {white.length} games as white.{" "}
          {always ? "predictable? i prefer “consistent”." : "the rest were typos."} won {score(english)}% of them.
        </p>
      </div>
      <div className="opening">
        <p className="opening__move">1. e4 c5</p>
        <p className="opening__name">the Sicilian, as black</p>
        <p className="opening__line">
          {sicilian.length} of {vsE4.length} games against 1. e4. if you open with the king’s pawn, i will meet you
          on the c-file. won {score(sicilian)}% of them.
        </p>
      </div>
      <div className="opening">
        <p className="opening__move">g3 · Bg2</p>
        <p className="opening__name">the fianchetto, in everything</p>
        <p className="opening__line">
          a bishop on the long diagonal in {pct(fian.length, games.length)}% of games. it has spent more time on g2
          than i have spent anywhere, and it is the only piece in my army with job security.
        </p>
      </div>
    </section>
  );
}

function Record({ profile }) {
  const count = profile.count ?? {};
  const decided = (count.win ?? 0) + (count.loss ?? 0) + (count.draw ?? 0) || 1;
  const hours = Math.round((profile.playTime?.total ?? 0) / 3600);
  const since = new Date(profile.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <section className="group" aria-labelledby="record-label">
      <p id="record-label" className="label">all time</p>
      <div className="record" aria-hidden="true">
        <span style={{ flex: count.win ?? 0 }} className="record__win" />
        <span style={{ flex: count.draw ?? 0 }} className="record__draw" />
        <span style={{ flex: count.loss ?? 0 }} className="record__loss" />
      </div>
      <p className="record__text">
        {count.win} won · {count.draw} drawn · {count.loss} lost, a {pct(count.win ?? 0, decided)}% win rate that explains
        the “very badly”.
      </p>
      <p className="group__note">on lichess since {since} · about {hours} hours at the board</p>
    </section>
  );
}

function Recent({ games }) {
  return (
    <section className="group" aria-labelledby="recent-label">
      <p id="recent-label" className="label">recent games</p>
      {games.slice(0, 5).map((g) => (
        <Leader
          key={g.id}
          href={`https://lichess.org/${g.id}`}
          aside={`${g.speed} · ${new Date(g.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`}
          title={`${g.outcome === "win" ? "beat" : g.outcome === "loss" ? "lost to" : "drew with"} ${g.opponent}`}
          note={g.opening}
          size="sm"
        />
      ))}
    </section>
  );
}
