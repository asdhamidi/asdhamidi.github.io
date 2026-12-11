import { Chapter, Leader } from "./layout";
import { books } from "../data/site";
import useTitle from "../hooks/use-title";

const surname = (author) => author.split(" ").slice(-1)[0];

export default function Books() {
  useTitle("books");

  return (
    <Chapter name="books" intro="Some books I recommend.">
      {books.map((b) => (
        <Leader key={b.title} title={b.title} aside={surname(b.author)} size="sm" />
      ))}
    </Chapter>
  );
}
