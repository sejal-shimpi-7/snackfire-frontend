import "./Hero.css";
import logo from "../../assets/SankLogo.png";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* LEFT */}
        <div className="hero-left">

          <span className="hero-badge">
            Real Flavors – Bold Spices – Perfect Crunch
          </span>

          <h1 className="hero-title">
            Ignite Your Taste Buds 🔥
          </h1>

          <h2 className="hero-highlight">
            With Snak Fire ✨
          </h2>

          <p className="hero-text">
            Snak Fire brings you bold spices and real crunch in every bite.
            Made with natural ingredients, our chips are full of flavor and heat.
            The perfect snack for spice lovers everywhere.
          </p>

          <div className="hero-actions">
            <button className="btn-primary">
              Shop Fire Collection 🛍️
            </button>
            <button className="btn-secondary">
              Discover Our Story 📖
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <h3 className="red">5+</h3>
              <p>Years of Taste</p>
            </div>
            <div>
              <h3 className="dark">25+</h3>
              <p>Unique Flavors</p>
            </div>
            <div>
              <h3 className="brown">3.5k+</h3>
              <p>Loyal Snack Fans</p>
            </div>
          </div>

        </div>

        {/* RIGHT CARD */}
        <div className="hero-right">
          <div className="hero-card">

            <img src={logo} alt="Snak Fire Logo" className="hero-logo" />

            <h3 className="card-title">
              Premium Flavor Experience
            </h3>

            <p className="card-line green-text">
              100% Natural Ingredients
            </p>

            <p className="card-line orange-text">
              Artisan Fire-Roasted
            </p>

            <p className="card-line blue-text">
              Small Batch Perfection
            </p>

          </div>
        </div>

      </div>

      {/* 🔥 ANGLED + ANIMATED STRIP */}
      <div className="hero-strip">
        <div className="hero-strip-track">
          <span>
            NO MAIDA | NO PALM OIL | NO ADDED PRESERVATIVES |
            NO ARTIFICIAL FLAVOURS | NO TRANSFAT | NO CHOLESTROL
          </span>
          <span>
            NO MAIDA | NO PALM OIL | NO ADDED PRESERVATIVES |
            NO ARTIFICIAL FLAVOURS | NO TRANSFAT | NO CHOLESTROL
          </span>
        </div>
      </div>

    </section>
  );
}
