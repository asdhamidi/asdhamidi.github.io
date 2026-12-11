import { experience, books } from "./site";
import { getAllPosts } from "../utils/posts";

const postCount = getAllPosts().length;

// Chapter order: drives the header nav and the chapter numbers.
export const chapters = [
  { key: "about", number: "01", title: "About", path: "/about", count: null, unit: "1 page" },
  { key: "work", number: "02", title: "Work", path: "/work", count: experience.length, unit: "roles" },
  { key: "books", number: "03", title: "Books", path: "/books", count: books.length, unit: "titles" },
  { key: "blog", number: "04", title: "Blog", path: "/blog", count: postCount, unit: "posts" },
];

export const chapter = (key) => chapters.find((c) => c.key === key);
