
import "./style.css";
import { waLink } from "../../lib/site";

const services = [
  [
    "✧",
    "Wedding Lighting & Decor",
    "Beautiful entrances, stage backdrops, fairy-light ceilings and complete wedding atmosphere.",
    "wedding.mp4",
  ],
  [
    "⌂",
    "Indoor & Outdoor Home Lighting",
    "Chandeliers, pendants, warm LEDs, facade lighting and lighting plans for every room.",
    "home-lighting.mp4",
  ],
  [
    "♫",
    "Sound System",
    "Sound setup for weddings, family functions and special events.",
    "sound-system.mp4",
  ],
  [
    "◎",
    "Photography & Videography",
    "Capture the moments, details and atmosphere of your event with photo and video coverage.",
    "photography.mp4",
  ],
  [
    "✿",
    "Floral Arrangements",
    "Fresh-looking floral styling, arches, table details and decorative arrangements.",
    "floral.mp4",
  ],
  [
    "❀",
    "Bridal Room Decoration",
    "Romantic bridal-room styling with floral details, soft lighting and personalised finishing touches.",
    "bridal-room.mp4",
  ],
];

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="wrap">

        <div className="section-head">
          <div>
            <span className="eyebrow">Our expertise</span>
            <h2 className="section-title">
              Details that make the <em>difference.</em>
            </h2>
          </div>

          <p className="lead">
            One creative team for lighting, decor and event essentials —
            thoughtfully brought together.
          </p>
        </div>

        <div className="service-grid">
          {services.map(([icon, title, desc, video], i) => (
            <article className="service-card" key={title}>

              <video
                className="service-video"
                src={`/videos/services/${video}`}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />

              <div className="service-overlay" />

              <div className="service-content">

                <div className="service-top">
                  <span>{icon}</span>
                  <small>0{i + 1}</small>
                </div>

                <h3>{title}</h3>

                <p>{desc}</p>

                <a
                  href={waLink(
                    `Hello Gadgor, I would like details about ${title}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask about this service <b>↗</b>
                </a>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
