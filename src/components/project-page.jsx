import { Navigate, useParams } from "react-router-dom";
import { ChapterMark, Leader } from "./layout";
import { projects } from "../data/site";
import { chapter } from "../data/chapters";
import useTitle from "../hooks/use-title";

// Case-study page for one project. Only routed when PROJECT_PAGES_ENABLED is true
// (see data/site.js). A project needs a `caseStudy` to get a page:
//
//   caseStudy: {
//     year: "2025",
//     image: "/wingwatch-dashboard.png",        // optional, from /public
//     sections: [{ title: "The problem", body: "..." }, ...],
//     writeUp: "/blog/wingwatch",                // optional
//   }
export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useTitle(project ? project.name : "work");

  if (!project || !project.caseStudy) return <Navigate to="/work" replace />;

  const { caseStudy } = project;
  const next = projects.slice(index + 1).find((p) => p.caseStudy);

  return (
    <>
      <header className="article-head">
        <ChapterMark name="work" label={`Chapter ${chapter("work").number} · Project`} />
        <h1>{project.name}</h1>
        <p className="article-head__sub">{project.description}</p>
        <p className="article-head__meta">
          {project.stack.join(" · ")}
          {caseStudy.year ? ` · ${caseStudy.year}` : ""}
        </p>
      </header>

      <article className="prose article">
        {caseStudy.image && <img src={caseStudy.image} alt={`${project.name} screenshot`} />}
        {caseStudy.sections.map((s, i) => (
          <section key={s.title}>
            <h2>
              <span className="section-number">{chapter("work").number}.{i + 1}</span>
              {s.title}
            </h2>
            <p>{s.body}</p>
          </section>
        ))}
      </article>

      <nav className="trail" aria-label="More work">
        {caseStudy.writeUp && <Leader to={caseStudy.writeUp} title="Read the write-up" aside="blog →" />}
        <Leader href={project.repo} title="Source on GitHub" aside="repo ↗" />
        {next && <Leader to={`/work/${next.slug}`} title={next.name} aside="next project →" />}
      </nav>
    </>
  );
}
