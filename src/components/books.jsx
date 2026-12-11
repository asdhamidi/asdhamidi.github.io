import { Chapter, Leader } from "./layout";
import { books } from "../data/site";
import useTitle from "../hooks/use-title";

export default function Books() {
  useTitle("books");

  return (
    <Chapter name="books" intro="some books i recommend.">
      <div className="two-col">
        {books.map((b) => (
          <Leader key={b.title} title={b.title} aside={b.author} asideBack={`${b.year} · ${b.genre}`} size="sm" />
        ))}
      </div>
    </Chapter>
  );
}
