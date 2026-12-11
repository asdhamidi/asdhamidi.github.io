import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChapterMark, Leader } from "./layout";
import { chapter } from "../data/chapters";
import {
  getPostBySlug,
  getAdjacentPosts,
  formatMonth,
  readingMinutes,
  stripLeadingTitle,
} from "../utils/posts";
import useTitle from "../hooks/use-title";

function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(isFinite(pct) ? pct : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const progress = useReadingProgress();
  useTitle(post ? post.title : "post not found");

  useEffect(() => {
    fetch("https://blog-api-h1by.vercel.app/visit", { method: "GET" }).catch(() => {});
  }, [slug]);

  if (!post) {
    return (
      <section className="article-head">
        <ChapterMark name="blog" />
        <h1>Post not found.</h1>
        <Link to="/blog" className="mono-link">← back to the blog</Link>
      </section>
    );
  }

  const { newer, older } = getAdjacentPosts(slug);

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <header className="article-head">
        <ChapterMark name="blog" label={`Chapter ${chapter("blog").number} · ${formatMonth(post.date)}`} />
        <h1>{post.title}</h1>
        {post.description && <p className="article-head__sub">{post.description}</p>}
        <p className="article-head__meta">{readingMinutes(post.content)} min read</p>
      </header>

      <article className="prose article">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{stripLeadingTitle(post.content)}</ReactMarkdown>
      </article>

      <nav className="trail" aria-label="More posts">
        {older && <Leader to={`/blog/${older.slug}`} title={`Previous — ${older.title}`} aside="←" />}
        {newer && <Leader to={`/blog/${newer.slug}`} title={`Next — ${newer.title}`} aside="→" />}
        <Leader to="/blog" title="All posts" aside="→" />
      </nav>
    </>
  );
}
