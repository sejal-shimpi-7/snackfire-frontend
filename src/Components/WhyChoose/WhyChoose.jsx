import "./WhyChoose.css";

export default function WhyChoose() {
  return (
    <section className="why-section">

      <h2 className="why-title">Why Choose Snackfire?</h2>
      <p className="why-subtitle">
        Discover what makes Snackfire the smarter choice for healthy snack lovers
      </p>

      <div className="why-grid">

        <div className="why-card">
          <div className="why-icon green">❤️</div>
          <h4>Authentic Fire Spices</h4>
          <p>
            Only the finest peppers and spices selected for exceptional heat and flavor complexity.
          </p>
          <ul className="why-list green-list">
            <li>Hand-selected chilies</li>
            <li>Traditional fire-roasting</li>
            <li>Balanced heat levels</li>
          </ul>
        </div>

        <div className="why-card">
          <div className="why-icon orange">🔥</div>
          <h4>Fire Master Crafted</h4>
          <p>
            Small-batch production by our fire masters ensures every chip meets our high standards.
          </p>
          <ul className="why-list orange-list">
            <li>Small-batch quality</li>
            <li>Artisan techniques</li>
            <li>Premium ingredients</li>
          </ul>
        </div>

        <div className="why-card">
          <div className="why-icon red">🚚</div>
          <h4>Fresh Fire Delivery</h4>
          <p>
            Farm-fresh fiery chips delivered to your door within 2–3 business days.
          </p>
          <ul className="why-list red-list">
            <li>2–3 day shipping</li>
            <li>Fresh guarantee</li>
            <li>Secure packaging</li>
          </ul>
        </div>

        <div className="why-card">
          <div className="why-icon green">🌱</div>
          <h4>100% Natural Ingredients</h4>
          <p>
            No artificial flavors, colors, or preservatives. Just pure, natural fire goodness.
          </p>
          <ul className="why-list green-list">
            <li>All-natural spices</li>
            <li>No preservatives</li>
            <li>Organic options</li>
          </ul>
        </div>

        <div className="why-card">
          <div className="why-icon yellow">🏆</div>
          <h4>Award-Winning Taste</h4>
          <p>
            Recognized by food critics and competitions for outstanding flavor innovation.
          </p>
          <ul className="why-list yellow-list">
            <li>Industry awards</li>
            <li>Chef approved</li>
            <li>Customer favorite</li>
          </ul>
        </div>

        <div className="why-card">
          <div className="why-icon red">🔥</div>
          <h4>Heat Level Perfection</h4>
          <p>
            Carefully calibrated spice levels from mild to extreme to suit every palate.
          </p>
          <ul className="why-list red-list">
            <li>5 heat levels</li>
            <li>Gradual build</li>
            <li>Balanced flavors</li>
          </ul>
        </div>

      </div>

    </section>
  );
}
