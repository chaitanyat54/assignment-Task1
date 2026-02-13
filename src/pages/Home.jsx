import Seo from "../components/Seo.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Seo title="Home" />
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <p className="hero-kicker">Doctor-recommended Ayurveda</p>
            <h1>Holistic wellness, made simple.</h1>
            <p className="hero-text">
              Explore Amrutam formulations crafted with classical Ayurvedic
              recipes to support your daily skin, digestion and immunity needs.
            </p>
            <div className="hero-cta-row">
              <Link to="/store" className="btn btn-primary">
                Browse wellness store
              </Link>
              <Link to="/find-doctors" className="btn btn-outline">
                Talk to an Ayurvedic doctor
              </Link>
            </div>
            <p className="hero-subtext">
              ★ Trusted by thousands of families · Demo UI for Amrutam
              assignment
            </p>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <p className="hero-card-label">Today&apos;s highlights</p>
              <ul>
                <li>✨ Skin Glow Cream for everyday radiance</li>
                <li>🍃 Digestive tablets for lightness after meals</li>
                <li>🛡️ Chyawanprash to support immunity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
