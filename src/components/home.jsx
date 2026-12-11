import useTitle from "../hooks/use-title";
import asadPic from "../assets/asad.jpg";

export default function Home() {
  useTitle(null);

  return (
    <>
      <section className="intro">
        <div className="intro__head">
          <img src={asadPic} alt="Asad" className="intro__pic" />
          <h1>
            hey,
            <br />i am Asad<span className="accent">.</span>
          </h1>
        </div>
        <p className="intro__line">a data engineer by profession and a lit major by pretension.</p>
        <div className="prose intro__body">
          <p>
            In data engineering, we're essentially plumbers, so you'll usually find me laying down pipelines
            and tightening the nuts and bolts. Though a leak happens more often than I'd like to admit.
          </p>
          <p>
            Currently, I am an Data Craftsperson @ Incubyte, where I work across the modern data tech stack -
            a fancy way of saying I make data move in the right direction.
          </p>
        </div>
      </section>
    </>
  );
}
