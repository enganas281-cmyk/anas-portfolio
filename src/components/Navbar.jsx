import { useEffect, useState } from "react";
import { DATA, NAV } from "../data/portfolio.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState("Home");
  const [dark, setDark] = useState(matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const f = () => {
      let c = "Home";
      NAV.forEach((n) => {
        const e = document.getElementById(n.toLowerCase());
        if (e && e.getBoundingClientRect().top < 160) c = n;
      });
      setOn(c);
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <nav>
      <div className="in glass">
        <a href="#home" className="logo">
          <span className="g">Anas</span>.
        </a>
        <div className={"links" + (open ? " open" : "")}>
          {NAV.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              className={"l" + (on === n ? " on" : "")}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          ))}
          <a href={DATA.cvUrl} className="btn p sm">Download CV</a>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="ib" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? "☀" : "☾"}
          </button>
          <button className="ib burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}
