import "./style.css";
import { SITE } from "../../lib/site";
export default function ServiceArea() {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;
  return (
    <section className="section area-section" id="area">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Where we work</span>
            <h2 className="section-title">
              Local roots. A wider <em>glow.</em>
            </h2>
          </div>
          <p className="lead">
            Based in Salarwala, serving Faisalabad and nearby communities for
            home and event lighting projects.
          </p>
        </div>
        <div className="area-grid">
          <div className="area-map">
            <iframe
              title="Gadgor Lighting & Decor service area map"
              src={map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="area-details">
            <span className="area-pin">⌖</span>
            <h3>Salarwala, Faisalabad</h3>
            <p>{SITE.address}</p>
            <div className="area-radius">
              <b>≈ 40 km</b>
              <span>Typical service radius around our base</span>
            </div>
            <a
              className="btn btn-gold"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
