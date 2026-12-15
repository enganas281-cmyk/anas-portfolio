import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import Tilt from "./ui/Tilt.jsx";
import SectionHead from "./ui/SectionHead.jsx";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead k="MY WORK" t="Featured" hl="Projects" p="Placeholder projects. Edit src/data/portfolio.js to add your real work." />
        <div className="grid">
          {DATA.projects.map((p, k) => (
            <Reveal key={k} d={k * 100}>
              <Tilt cls="glass card proj">
                <div className="pimg"><span>Project image {k + 1}</span></div>
                <div className="pb">
                  <h3>{p.t}</h3>
                  <p style={{ margin: "8px 0 14px" }}>{p.d}</p>
                  <div className="tags">{p.tech.map((t, j) => <span key={j}>{t}</span>)}</div>
                  <div className="row" style={{ marginTop: 18 }}>
                    <a className="btn p sm" href={p.view}>View Project</a>
                    <a className="btn sm" href={p.gh} target="_blank" rel="noopener noreferrer">GitHub</a>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
