import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChapterMark, Leader } from "./layout";
import { CodeBlock, Fin, rehypeDropCap, rehypeTypography, smarten } from "./fx";
import NotFound from "./not-found";
import {
  getPostBySlug,
  getAdjacentPosts,
  formatMonth,
  readingMinutes,
  wordCount,
  stripLeadingTitle,
} from "../utils/posts";
import useTitle from "../hooks/use-title";

// Kept in its own component so scrolling re-renders only the bar, not the post.
function ReadingProgress() {
  const progress = useReadingProgress();
  return <div className="reading-progress" style={{ width: `${progress}%` }} />;
}

// "↑ top" fades in once the reader is a good way down a long post.
function BackToTop() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`to-top${shown ? " is-shown" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
    >
      ↑ top
    </button>
  );
}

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
  useTitle(post ? post.title : "post not found");

  useEffect(() => {
    fetch("https://blog-api-h1by.vercel.app/visit", { method: "GET" }).catch(() => {});
  }, [slug]);

  if (!post) return <NotFound title="post not found." />;

  const { newer, older } = getAdjacentPosts(slug);

  return (
    <>
      <ReadingProgress />
      <header className="article-head">
        <ChapterMark name="blog" label={formatMonth(post.date)} />
        <h1>{smarten(post.title)}</h1>
        {post.description && <p className="article-head__sub">{smarten(post.description)}</p>}
        <p className="article-head__meta">
          {/* Hover or focus swaps the estimate for the word count. */}
          <span className="flip flip--self" tabIndex={0}>
            <span className="flip__inner">
              <span className="flip__face">{readingMinutes(post.content)} min read</span>
              <span className="flip__face flip__face--back">
                ~{(Math.round(wordCount(post.content) / 10) * 10).toLocaleString("en-US")} words
              </span>
            </span>
          </span>
        </p>
      </header>

      <article className="prose article">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeDropCap, rehypeTypography]} components={{ pre: CodeBlock }}>
          {stripLeadingTitle(post.content)}
        </ReactMarkdown>
        <Fin />
      </article>

      <BackToTop />
      <nav className="trail" aria-label="More posts">
        {older && <Leader to={`/blog/${older.slug}`} title={older.title} aside={<><span className="nudge nudge--left">←</span> previous</>} />}
        {newer && <Leader to={`/blog/${newer.slug}`} title={newer.title} aside={<>next <span className="nudge nudge--right">→</span></>} />}
        <Leader to="/blog" title="all posts" aside="blog" />
      </nav>
    </>
  );
}
