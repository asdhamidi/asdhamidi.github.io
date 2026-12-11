import { experience, books } from "./site";
import { getAllPosts } from "../utils/posts";

const postCount = getAllPosts().length;

// Chapter order: drives the header nav and the chapter numbers.
export const chapters = [
  { key: "about", number: "01", title: "about", path: "/about", count: null, unit: "1 page" },
  { key: "work", number: "02", title: "work", path: "/work", count: experience.length, unit: "roles" },
  { key: "books", number: "03", title: "books", path: "/books", count: books.length, unit: "titles" },
  { key: "blog", number: "04", title: "blog", path: "/blog", count: postCount, unit: "posts" },
];

export const chapter = (key) => chapters.find((c) => c.key === key);
