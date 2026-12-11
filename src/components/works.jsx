import { Chapter, Leader } from "./layout";
import { DagIcon } from "./fx";
import { experience, projects, PROJECT_PAGES_ENABLED } from "../data/site";
import useTitle from "../hooks/use-title";

export default function Works() {
  useTitle("work");

  return (
    <Chapter name="work" intro="where i have worked, and what i have built on the side.">
      <section className="group" aria-labelledby="experience-label">
        <p id="experience-label" className="label">experience</p>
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
        <p id="projects-label" className="label">projects</p>
        {projects.map((p) =>
          PROJECT_PAGES_ENABLED && p.caseStudy ? (
            <Leader key={p.slug} to={`/work/${p.slug}`} title={p.name} note={p.description} aside={p.topic} />
          ) : (
            <Leader key={p.slug} href={p.repo} title={p.name} note={p.description} aside={<><DagIcon />{p.topic} ↗</>} />
          )
        )}
      </section>
    </Chapter>
  );
}
