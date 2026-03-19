import "./Products.css";
import { useNavigate } from "react-router-dom";
import chocoImg from "../../../assets/ChocoBitsy.JPG";

const products = Array(6).fill({
  name: "Tulsi Chips",
  price: "₹165",
  weight: "(200g)",
});

export default function Products() {
  const navigate = useNavigate();   // 🔥 important

  return (
    <section className="products-section">

      <h2 className="products-title">
        Our Best Collection 🔥🏆
      </h2>

      <p className="products-subtitle">
        Discover our carefully crafted selection of fiery chips made from the finest
        ingredients. Each variety delivers exceptional flavor and the perfect fire kick. 🌶️
      </p>

      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>

            {/* IMAGE PLACEHOLDER */}
            <div className="product-img-placeholder">
                <img src={chocoImg} alt="product" className="product-img" />
            </div>

            <div className="product-content">
              <h4>{item.name}</h4>

              <p className="product-desc">
                Chips made with whole wheat & natural tulsi extracts.
                Immunity-boosting goodness with a flavorful crunch.
              </p>

              <div className="tags">
                <span className="tag green">Organic</span>
                <span className="tag blue">High Fiber</span>
                <span className="tag orange">Baked Not Fried</span>
              </div>

              <div className="price-row">
                <span className="price">{item.price}</span>
                <span className="weight">{item.weight}</span>
              </div>

              {/* 🔥 BUTTON CLICK = NEW PAGE */}
              <button 
                className="buy-btn"
                onClick={() => navigate("/product-details")}
              >
                Click Here
              </button>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}