import "./style.css";
const owners = [
  {
    name: "Asim Nazir",
    role: "Co-Owner · Client & Project Manager",
    image:
      "public/images/asim.jpeg",
    note: "Helping shape each project around the client’s ideas, space and occasion.",
  },
  {
    name: "Irfan Ahmed",
    role: "Creative & Event Operations",
    image:
      "public/images/irfan.jpeg",
    note: "Focused on the finishing details that bring lighting and decor together.",
  },
];
export default function Owners() {
  return (
    <section className="section owners-section" id="owners">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">The people behind the glow</span>
            <h2 className="section-title">
              Meet the <em>owners.</em>
            </h2>
          </div>
          <p className="lead">
            A hands-on team that cares about the little details as much as the
            big picture.
          </p>
        </div>
        <div className="owners-grid">
          {owners.map((o, i) => (
            <article className="owner-card" key={o.name}>
              <div className="owner-photo">
                <img
                  src={o.image}
                  alt={`${o.name} — demo portrait`}
                  loading="lazy"
                />
                <span>0{i + 1}</span>
              </div>
              <div className="owner-info">
                <h3>{o.name}</h3>
                <small>{o.role}</small>
                <p>{o.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
