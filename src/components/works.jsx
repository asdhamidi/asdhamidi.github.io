import { Chapter, Leader } from "./layout";
import { projects, PROJECT_PAGES_ENABLED } from "../data/site";
import useTitle from "../hooks/use-title";

export default function Works() {
  useTitle("work");

  return (
    <Chapter name="work" intro="Pipelines, observability and the odd web app.">
      {projects.map((p) =>
        PROJECT_PAGES_ENABLED && p.caseStudy ? (
          <Leader key={p.slug} to={`/work/${p.slug}`} title={p.name} aside={p.topic} />
        ) : (
          <Leader key={p.slug} href={p.repo} title={p.name} aside={`${p.topic} ↗`} />
        )
      )}
    </Chapter>
  );
}
