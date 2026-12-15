import { DATA, NAV } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="glass">
          <div className="gr">
            <div>
              <div className="logo g">{DATA.name}</div>
              <p style={{ color: "var(--muted)" }}>{DATA.title}</p>
            </div>
            <div>
              <strong>Quick links</strong>
              {NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}
            </div>
            <div>
              <strong>Email</strong>
              <a href={"mailto:" + DATA.email}>{DATA.email}</a>
            </div>
          </div>
          <div className="copy">© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
