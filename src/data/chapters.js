import { experience, books } from "./site";
import { getAllPosts } from "../utils/posts";

const postCount = getAllPosts().length;

// Chapter order: drives the header nav. `line` is
// the chapter’s one-line intro, shown under its title.
export const chapters = [
  { key: "about", number: "01", title: "about", path: "/about", count: null, unit: "1 page", line: "who i am, and who i am pretending to be." },
  { key: "work", number: "02", title: "work", path: "/work", count: experience.length, unit: "roles", line: "where i have worked, and what i have built on the side." },
  { key: "books", number: "03", title: "books", path: "/books", count: books.length, unit: "titles", line: "what i have read, and what i mean to." },
  { key: "blog", number: "04", title: "blog", path: "/blog", count: postCount, unit: "posts", line: "what i have figured out, and what i am still working out." },
];

export const chapter = (key) => chapters.find((c) => c.key === key);
