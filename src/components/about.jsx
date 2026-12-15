import { Link } from "react-router-dom";
import { Chapter } from "./layout";
import Seal from "./seal";
import { links } from "../data/site";
import useTitle from "../hooks/use-title";

export default function About() {
  useTitle("about");

  return (
    <Chapter
      name="about"
      title="about me"
      intro={
        // Hovering the line lets "pretending to be" give way to "becoming".
        <span className="becoming" aria-label="who i am, and who i am pretending to be.">
          <span aria-hidden="true">
            who i am, and who i am{" "}
            <span className="becoming__swap">
              <span className="becoming__old">pretending to be.</span>
              <span className="becoming__new">becoming.</span>
            </span>
          </span>
        </span>
      }
    >
      <div className="prose">
        <p>I never quite mastered the art of talking about myself, but here’s an attempt.</p>
        <p>
          I’m a Data Craftsperson at Incubyte where I solve data puzzles and wrestle pipelines into
          submission. My journey into tech was unexpected - a literature kid who took a wrong turn and
          somehow never looked back.
        </p>
        <p>
          Turns out the wrong turn had a lot of side roads. I’ve spent years going down most of them -
          backend development, web dev, Linux, cloud, AI - not because the job required it, but because I
          couldn’t help it.
        </p>
        <p>
          At work, I deal with data pipelines, Python frameworks, and lately agentic AI systems, mostly
          building things that sit a bit outside what standard tooling gives you out of the box. It’s
          uncharted territory with no clear map, and surprises that catch you off-guard.
        </p>
        <p>
          Lately, I have been digging into the internals and architecture of high-scale applications,
          particularly databases, to find what enchantments uphold the "magic" we use so casually. I have
          also been learning Rust these days as bet on the future of the data ecosystem.
        </p>
        <p>
          Outside of work you’ll find me looking at FlightRadar24 after spotting planes overhead, reading
          the most obscure Wikipedia articles, simply enjoying my cup of Chai, or trying (very badly) to
          win a game of <Link to="/chess">chess</Link>. I also write at{" "}
          <a href={links.substack} target="_blank" rel="noopener noreferrer">The Wrong Turn ↗</a> - equal
          parts personal essays and overthinking out loud.
        </p>
      </div>
      <figure className="sher">
        <div className="sher__pair">
          <blockquote lang="hi">
            कल कोई मुझको याद करे,
            <br />
            क्यूँ कोई मुझको याद करे,
            <br />
            मसरूफ़ ज़माना मेरे लिए
            <br />
            क्यूँ वक़्त अपना बर्बाद करे
          </blockquote>
          <blockquote lang="ur" dir="rtl">
            کل کوئی مجھ کو یاد کرے،
            <br />
            کیوں کوئی مجھ کو یاد کرے،
            <br />
            مصروف زمانہ میرے لیے
            <br />
            کیوں وقت اپنا برباد کرے
          </blockquote>
        </div>
        <figcaption>
          why should anyone remember me tomorrow? why should a busy world waste its time on me?
          <span className="sher__poet">sahir ludhianvi</span>
        </figcaption>
      </figure>
      <div className="signed">
        <Seal />
        <p className="based">based in Muzaffarpur, Bihar</p>
      </div>
    </Chapter>
  );
}
