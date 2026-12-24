import "./style.css";
export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="wrap about-grid">
        <div className="about-visual">
          <video
            className="about-main"
            src="/videos/hero-bg-video.mp4"
            alt="Outdoor decorative lighting by Gadgor"
            autoPlay
            loop
            muted
          />
          <img
            className="about-inset"
            src="/images/wedding-home-light.png"
            alt="Wedding fairy light entrance"
          />
          <div className="about-stamp">
            <b>GADGOR</b>
            <span>LIGHT · STYLE · CELEBRATE</span>
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">A little about us</span>
          <h2 className="section-title">
            We turn spaces into <em>experiences.</em>
          </h2>
          <p className="lead">
            Gadgor Lighting & Decor brings light, detail and atmosphere to homes
            and celebrations. From a warm glow in your living room to a complete
            wedding entrance, we plan each project around your space and your
            vision.
          </p>
          <ul>
            <li>Wedding lighting, stage and entrance decoration</li>
            <li>Indoor and outdoor home lighting solutions</li>
            <li>Sound, photography, videography and floral styling</li>
            <li>Personal consultation and service across nearby areas</li>
          </ul>
          <a className="text-link" href="#services">
            Discover what we do <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
