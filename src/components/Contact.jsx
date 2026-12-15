import { useState } from "react";
import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import SectionHead from "./ui/SectionHead.jsx";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [note, setNote] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async () => {
    if (!f.name || !f.email || !f.msg) {
      setNote("Please fill in all fields.");
      return;
    }
    if (DATA.formEndpoint) {
      try {
        const r = await fetch(DATA.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(f),
        });
        setNote(r.ok ? "Thank you! Your message was sent." : "Sorry, sending failed. Please email me directly.");
        if (r.ok) setF({ name: "", email: "", msg: "" });
      } catch {
        setNote("Sorry, sending failed. Please email me directly.");
      }
    } else {
      location.href =
        "mailto:" + DATA.email +
        "?subject=" + encodeURIComponent("Portfolio message from " + f.name) +
        "&body=" + encodeURIComponent(f.msg + "\n\n" + f.name + " (" + f.email + ")");
      setNote("Opening your email app…");
    }
  };

  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead k="CONTACT" t="Let’s Work" hl="Together" p={"Have a project or idea? Email me at " + DATA.email} />
        <div className="contact-row">
          <a className="btn p" href={"mailto:" + DATA.email}>✉ Email Me</a>
          {DATA.social.map((s) => (
            <a key={s.n} className="btn" href={s.u} target="_blank" rel="noopener noreferrer">{s.n}</a>
          ))}
        </div>
        <Reveal cls="x">
          <form className="glass" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Your name" value={f.name} onChange={set("name")} aria-label="Name" />
            <input type="email" placeholder="Your email" value={f.email} onChange={set("email")} aria-label="Email" />
            <textarea rows="5" placeholder="Your message" value={f.msg} onChange={set("msg")} aria-label="Message"></textarea>
            <button type="button" className="btn p" style={{ justifyContent: "center" }} onClick={submit}>
              Send Message →
            </button>
            <div className="note" role="status">{note}</div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
