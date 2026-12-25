import "./style.css";
import { SITE, waLink } from "../../lib/site";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">G</span>
            <span>
              GADGOR<small>LIGHTING & DECOR</small>
            </span>
          </a>
          <p>Making every celebration beautiful.</p>
          <a className="btn btn-outline" href={waLink()}>
            Start a conversation ↗
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.brand}. All rights reserved.
          </span>
          <span>Chak No 126RB · Salarwala · Chak Jhumra</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
