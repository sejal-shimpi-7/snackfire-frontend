import "./SankNutrition.css";

const SankNutrition = () => {
  return (
    <div className="nutrition-container">
      <h2>
        Sacred Wellness Breakdown <span>✨</span>
      </h2>
      <p className="subtitle">
        Every bite is crafted to ensure you get the best of health and artisanal taste.
      </p>

      <div className="cards">
        {/* LEFT CARD */}
        <div className="card">
          <h4>NUTRITIONAL INFO PER 55G</h4>

          <div className="row">
            <span>Energy Value</span>
            <span>295 kcal</span>
          </div>
          <div className="row">
            <span>Protein</span>
            <span>4.20g</span>
          </div>
          <div className="row">
            <span>Carbohydrate</span>
            <span>35g</span>
          </div>
          <div className="row">
            <span>Total Fat</span>
            <span>11.80g</span>
          </div>
          <div className="row">
            <span>Fibre</span>
            <span>5.5g</span>
          </div>
          <div className="row">
            <span>Sodium</span>
            <span>210mg</span>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="card">
          <h4>NUTRITIONAL INFO PER 100G</h4>

          <div className="row">
            <span>Energy Value</span>
            <span>536 kcal</span>
          </div>
          <div className="row">
            <span>Protein</span>
            <span>7.60g</span>
          </div>
          <div className="row">
            <span>Carbohydrate</span>
            <span>64g</span>
          </div>
          <div className="row">
            <span>Total Fat</span>
            <span>21.4g</span>
          </div>
          <div className="row">
            <span>Fibre</span>
            <span>10.0g</span>
          </div>
          <div className="row">
            <span>Sodium</span>
            <span>380mg</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SankNutrition;