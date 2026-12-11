import { Chapter, Leader } from "./layout";
import { getAllPosts, formatMonth } from "../utils/posts";
import useTitle from "../hooks/use-title";

export default function Blog() {
  useTitle("blog");
  const posts = getAllPosts();

  return (
    <Chapter name="blog" intro="notes on pipelines, Spark and architecture.">
      {posts.length === 0 && <p className="muted">no posts yet.</p>}
      {posts.map((post) => (
        <Leader key={post.slug} to={`/blog/${post.slug}`} title={post.title} note={post.description} aside={formatMonth(post.date, "short")} />
      ))}
    </Chapter>
  );
}
