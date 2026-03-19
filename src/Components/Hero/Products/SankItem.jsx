
import "./SankItem.css";

const SankItem = () => {
  return (
    <div className="container">
      <p className="breadcrumb">
        Home / Healthy Chips / Tulsi Crackers
      </p>

      <div className="main">
        {/* LEFT SIDE */}
        <div className="left">
          <div className="tag">Tulsi Crackers - Sacred & Crunchy</div>

          <div className="images">
            <div className="img-box active"></div>
            <div className="img-box"></div>
            <div className="img-box plus">+</div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="badges">
            <span className="green">Immunity Boosting Properties</span>
            <span className="yellow">Premium Flavor Experience</span>
          </div>

          <h1>Tulsi Crackers</h1>

          <div className="price">
            <span className="new">₹165.00</span>
            <span className="old">₹199.00</span>
            <span className="save">(Save 17%)</span>
          </div>

          <p className="desc">
            Infused with the goodness of sacred Tulsi, these chips offer a refreshing,
            earthy flavour paired with whole wheat crunch. Known for its
            immunity-boosting properties, Tulsi adds both taste and wellness
            to your snack time.
          </p>

          <div className="pack">
            <p>Choose Pack Size:</p>

            <div className="options">
              <div className="option active">
                150g Single <br />
                <span>₹1.10/gram</span>
              </div>

              <div className="option">
                Pack of 3 <br />
                <span className="best">Best Value</span>
              </div>
            </div>
          </div>

          <button className="cart-btn">ADD TO CART 🔥</button>

          <div className="features">
            <span>🌱 Whole Wheat Goodness</span>
            <span>🧘 Wellness & Taste Balanced</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SankItem;