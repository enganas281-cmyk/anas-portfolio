import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import SectionHead from "./ui/SectionHead.jsx";
import Cards from "./ui/Cards.jsx";

export default function Services() {
  const e = DATA.education;
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead k="MY SERVICES" t="What" hl="I Do" p="How I can help." />
        <Cards items={DATA.services} />
        <div style={{ height: 64 }} />
        <SectionHead k="EDUCATION" t="My" hl="Education" />
        <Reveal cls="x">
          <div className="glass edu">
            <div className="ic" style={{ margin: 0, flex: "none" }}>🎓</div>
            <div>
              <h3>{e.level}</h3>
              <p>{e.institution} · {e.field} · {e.period}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
