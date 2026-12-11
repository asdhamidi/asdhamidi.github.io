import { Chapter, Leader } from "./layout";
import { experience, projects, PROJECT_PAGES_ENABLED } from "../data/site";
import useTitle from "../hooks/use-title";

export default function Works() {
  useTitle("work");

  return (
    <Chapter name="work" intro="Where I have worked, and what I have built on the side.">
      <section className="group" aria-labelledby="experience-label">
        <p id="experience-label" className="label">Experience</p>
        {experience.map((job) => (
          <Leader
            key={job.company}
            title={job.company}
            note={`${job.role} · ${job.place}`}
            aside={`${job.from} – ${job.to}`}
          />
        ))}
      </section>

      <section className="group" aria-labelledby="projects-label">
        <p id="projects-label" className="label">Projects</p>
        {projects.map((p) =>
          PROJECT_PAGES_ENABLED && p.caseStudy ? (
            <Leader key={p.slug} to={`/work/${p.slug}`} title={p.name} note={p.description} aside={p.topic} />
          ) : (
            <Leader key={p.slug} href={p.repo} title={p.name} note={p.description} aside={`${p.topic} ↗`} />
          )
        )}
      </section>
    </Chapter>
  );
}
