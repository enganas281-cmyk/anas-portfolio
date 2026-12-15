import { DATA, LANG_COLORS } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import Tilt from "./ui/Tilt.jsx";
import SectionHead from "./ui/SectionHead.jsx";
import Cards from "./ui/Cards.jsx";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead k="MY SKILLS" t="Core Skills &" hl="Expertise" p="Areas I am focused on learning and building in." />
        <Cards items={DATA.skills} />
        <div style={{ height: 64 }} />
        <SectionHead k="LANGUAGES" t="Programming" hl="Languages" />
        <Reveal cls="x">
          <div className="chips">
            {DATA.languages.map((l) => (
              <Tilt key={l} cls="glass chip" max={16}>
                <b style={{ background: LANG_COLORS[l][1], color: LANG_COLORS[l][2] }}>{LANG_COLORS[l][0]}</b>
                {l}
              </Tilt>
            ))}
          </div>
        </Reveal>
        <div style={{ height: 64 }} />
        <SectionHead k="TOOLS" t="Technologies &" hl="Frameworks" />
        <Cards items={DATA.tech} />
      </div>
    </section>
  );
}
