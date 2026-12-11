import useTitle from "../hooks/use-title";
import asadPic from "../assets/asad.jpg";

export default function Home() {
  useTitle(null);

  return (
    <>
      <section className="intro">
        <div className="intro__head">
          {/* Hovering the photo draws a ring round it, then erases it. */}
          <span className="intro__pic-wrap">
            <img src={asadPic} alt="Asad" className="intro__pic" />
            <svg className="intro__ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="48.5" pathLength="100" />
            </svg>
          </span>
          {/* Hovering the greeting turns the "." into a "!". */}
          <h1 className="intro__greet" aria-label="Hey, I am Asad.">
            Hey,
            <br />I am Asad
            <span className="bang accent" aria-hidden="true">
              <span className="bang__dot">.</span>
              <span className="bang__mark">!</span>
            </span>
          </h1>
        </div>
        <p className="intro__line">A data engineer by profession and a lit major by pretension.</p>
        <div className="prose intro__body">
          <p>
            In data engineering, we're essentially plumbers, so you'll usually find me laying down pipelines
            and tightening the nuts and bolts. Though a leak happens more often than I'd like to admit.
          </p>
          <p>
            {/* "Incubyte" rolls in like a slot machine: dev → staging → prod → Incubyte. */}
            Currently, I am an Data Craftsperson @{" "}
            <span className="slot">
              <span className="sr-only">Incubyte</span>
              <span className="slot__reel" aria-hidden="true">
                <span>dev</span>
                <span>staging</span>
                <span>prod</span>
                <span>Deloitte</span>
                <span>Incubyte</span>
              </span>
            </span>
            , where I work across the modern data tech stack -
            a fancy way of saying I make data move in the right direction.
          </p>
        </div>
      </section>
    </>
  );
}
