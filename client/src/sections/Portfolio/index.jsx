import { useState } from "react";
import "./style.css";
import { waLink } from "../../lib/site";
const work = [
  {
    title: "A tunnel of warm light",
    type: "Wedding Lighting",
    src: "/images/lighting-tunnel.jfif",
  },
  {
    title: "A glowing home exterior",
    type: "Wedding Lighting",
    src: "/images/home_lighting.png",
  },
  {
    title: "Wedding atmosphere",
    type: "Wedding Lighting",
    src: "/images/wedding-.jfif",
  },
  {
    title: "Elegant event styling",
    type: "Wedding Lighting",
    src: "/images/event-styling.jpg",
  },
   {
    title: "Stage Decoration",
    type: "Floral Decoration",
    src: "/images/flower-stage.jfif",
  },
   {
    title: "Bridal Room Decor",
    type: "Floral Decoration",
    src: "/images/room-decor.png",
  },
  {
    title: "Wedding Car Decor",
    type: "Floral Decoration",
    src: "/images/car-decor.jpg",
  },
];
export default function Portfolio() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");
  const shown = work.filter((w) => filter === "All" || w.type === filter);
  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title">
              Some Photos of our <em>Work</em>
            </h2>
          </div>
          <div className="portfolio-filters">
            {["All", "Wedding Lighting", "Floral Decoration"].map(
              (x) => (
                <button
                  key={x}
                  className={filter === x ? "selected" : ""}
                  onClick={() => setFilter(x)}
                >
                  {x}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="portfolio-grid">
          {shown.map((w, i) => (
            <button
              className={`portfolio-item item-${i}`}
              key={w.title}
              onClick={() => setActive(work.indexOf(w))}
            >
              <img src={w.src} alt={w.title} loading="lazy" />
              <span>
                <small>{w.type}</small>
                <strong>{w.title}</strong>
              </span>
            </button>
          ))}
        </div>
        <div className="portfolio-cta">
          <p>Have a style in mind? Let’s create something around it.</p>
          <a
            className="btn btn-outline"
            href={waLink(
              "Hello Gadgor, I would like to discuss a custom lighting and decor project.",
            )}
          >
            Discuss a project ↗
          </a>
        </div>
      </div>
      {active !== null && (
        <div className="portfolio-lightbox" onClick={() => setActive(null)}>
          <button aria-label="Close" onClick={() => setActive(null)}>
            ×
          </button>
          <img src={work[active].src} alt={work[active].title} />
          <p>{work[active].title}</p>
        </div>
      )}
    </section>
  );
}
