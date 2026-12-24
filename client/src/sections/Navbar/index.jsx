import { useState } from "react";
import "./style.css";
import { waLink } from "../../lib/site";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Our Owners", "#owners"],
  ["Portfolio", "#portfolio"],
  ["Service Area", "#area"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="nav-wrap">
        <a className="brand" href="#home">
          <img
            className="brand-logo"
            src="/images/gadgor-icon.png"
            alt="Gadgor Lighting & Decor"
          />
        </a>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([t, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-quote" href={waLink()}>
            Get a quote <span>↗</span>
          </a>

          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
