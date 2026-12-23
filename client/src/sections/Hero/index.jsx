import { useCallback, useEffect, useRef, useState } from "react";
import "./style.css";
import { waLink } from "../../lib/site";

const slides = [
  {
    id: "wedding",
    title: "Make your special day",
    accent: "shine.",
    category: "WEDDING DECOR",
    detail: "Wedding & Event Decoration",
    description:
      "Beautiful wedding decorations and stunning lighting designed to make your special moments unforgettable.",
    image: "/images/wedding-light-tunnel.webp",
    position: "center 52%",
    action: "wedding decor",
  },
  {
    id: "home",
    title: "A brighter way",
    accent: "to come home.",
    category: "HOME LIGHTING",
    detail: "Indoor and outdoor lighting for your home",
    description:
      "Thoughtful lighting for facades, living spaces and outdoor areas — designed to bring warmth, character and a welcoming glow.",
    image: "/images/outdoor-building-lighting.webp",
    position: "center 46%",
    action: "home lighting",
  },
  {
    id: "film",
    title: "See the glow",
    accent: "come alive.",
    category: "OUR WORK IN MOTION",
    detail: "A closer look at our lighting and decor work",
    description:
      "Explore the atmosphere, detail and craftsmanship behind the lighting experiences we create for homes and celebrations.",
    video: "/videos/hero-bg-video.mp4",
    poster: "/images/outdoor-building-lighting.webp",
    image: "/images/outdoor-building-lighting.webp",
    position: "center",
    action: "our work",
  },
  {
    id: "fairy",
    title: "A thousand lights",
    accent: "one magical night.",
    category: "FAIRY LIGHTS",
    detail: "Ceiling canopies, light curtains and ambient decor",
    description:
      "Create a magical setting with warm fairy-light canopies, shimmering curtains and carefully planned decorative lighting.",
    image: "/images/wedding-light-tunnel.webp",
    position: "center 28%",
    action: "fairy light decor",
  },
  {
    id: "outdoor",
    title: "Let your home",
    accent: "shine outside.",
    category: "OUTDOOR DECOR",
    detail: "Facade lighting for weddings and celebrations",
    description:
      "Beautifully arranged facade and boundary lighting that transforms your home into a celebration landmark.",
    image: "/images/outdoor-building-lighting.webp",
    position: "center 70%",
    action: "outdoor lighting",
  },
  {
    id: "events",
    title: "Every detail",
    accent: "sets the mood.",
    category: "EVENT DECOR",
    detail: "Custom decor, floral arrangements and event styling",
    description:
      "From floral accents to a complete event look, we bring your ideas together with lighting and thoughtful styling.",
    image: "/images/wedding-light-tunnel.webp",
    position: "center 78%",
    action: "event decoration",
  },
];
const total = slides.length;
function Arrow({ left = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {left ? (
        <path d="M20 12H5m7 7-7-7 7-7" />
      ) : (
        <path d="M4 12h15M13 5l7 7-7 7" />
      )}
    </svg>
  );
}
export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStart = useRef(null);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const [trackOffset, setTrackOffset] = useState(0);
  const current = slides[active];
  const goTo = useCallback((n) => {
    setActive((n + total) % total);
    setProgressKey((k) => k + 1);
  }, []);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((v) => (v + 1) % total);
      setProgressKey((k) => k + 1);
    }, 7200);
    return () => window.clearInterval(timer);
  }, [paused, progressKey]);
  useEffect(() => {
    const center = () => {
      const rail = railRef.current;
      const track = trackRef.current;
      const card = track?.children[total + active];
      if (!rail || !card) return;
      setTrackOffset(
        rail.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2),
      );
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [active]);
  return (
    <section
      className="gd-hero"
      id="home"
      aria-label="Gadgor Lighting and Decor featured services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const d = e.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(d) > 55) goTo(active + (d < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      <div className="gd-hero-background" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            className={`gd-hero-scene ${i === active ? "is-active" : ""}`}
            key={s.id}
          >
            {s.video && i === active ? (
              <video
                src={s.video}
                poster={s.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={s.image}
                alt=""
                style={{ objectPosition: s.position }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="gd-hero-overlay" />
      <div className="gd-hero-grain" />
      <div className="gd-hero-content">
        <div className="gd-hero-copy" key={current.id}>
          <div className="gd-hero-eyebrow">
            <span />
            {current.category}
          </div>
          <h1>
            {current.title}
            <br />
            <em>{current.accent}</em>
          </h1>
          <div className="gd-hero-meta">
            <span className="gd-meta-label">GADGOR</span>
            <span>{current.detail}</span>
            <i />
            <span>Salarwala, Faisalabad</span>
          </div>
          <p>{current.description}</p>
          <div className="gd-hero-actions">
            <a
              className="gd-hero-btn gd-hero-btn-gold"
              href={waLink(
                `Hello Gadgor Lighting & Decor, I would like to enquire about ${current.action}.`,
              )}
            >
              WhatsApp <Arrow />
            </a>
            <a className="gd-hero-btn gd-hero-btn-glass" href="#portfolio">
              Explore our work
            </a>
          </div>
        </div>
        <div className="gd-hero-side" aria-hidden="true">
          <span>DESIGN</span>
          <i />
          <span>LIGHT</span>
          <i />
          <span>CELEBRATE</span>
        </div>
      </div>

      <div
        className="gd-service-rail"
        ref={railRef}
        aria-label="Choose a featured service"
      >
        <div
          className="gd-service-track"
          ref={trackRef}
          style={{ transform: `translateX(${trackOffset}px)` }}
        >
          {[...slides, ...slides, ...slides].map((s, i) => {
            const real = i % total;
            const selected = i >= total && i < total * 2 && real === active;
            return (
              <button
                type="button"
                key={`${s.id}-${i}`}
                className={`gd-service-card ${selected ? "is-active" : ""}`}
                onClick={() => goTo(real)}
                aria-label={`Show ${s.category}`}
                aria-pressed={selected}
              >
                <img
                  src={s.poster || s.image}
                  alt=""
                  loading={i < total ? "eager" : "lazy"}
                  style={{ objectPosition: s.position }}
                />
                <span className="gd-card-shade" />
                <span className="gd-card-index">
                  {String(real + 1).padStart(2, "0")}
                </span>
                <span className="gd-card-title">{s.category}</span>
                <span className="gd-card-arrow">
                  <Arrow />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
