
import "./style.css";
import { SITE } from "../../lib/site";

export default function ServiceArea() {
  const map = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4213.59987646105!2d73.28624719999999!3d31.6710737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39220d35e3085e1f%3A0x90712319d5c1d5e1!2sGadgor%20Lighting%20%26%20Decor!5e1!3m2!1sen!2s!4v1798156410975!5m2!1sen!2s";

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
            Based in Chak No 126 RB Salarwala, serving Salarwala and nearby Villages for
            home and event lighting projects.
          </p>
        </div>

        <div className="area-grid">
          <div className="area-map">
            <iframe
              title="Gadgor Lighting & Decor Shop Location"
              src={map}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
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
              href="https://www.google.com/maps/search/?api=1&query=Gadgor+Lighting+%26+Decor"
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
