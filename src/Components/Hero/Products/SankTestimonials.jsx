import "./SankTestimonials.css";

const SankTestimonials = () => {
  return (
    <div className="test-container">
      <h2>
        What Snak Fans Say <span>🌟</span>
      </h2>

      <div className="test-cards">
        {/* CARD 1 */}
        <div className="test-card">
          <p>
            "I've tried many healthy chips, but the Tulsi Crackers are something
            else. The earthy flavor is so unique and refreshing!"
          </p>

          <div className="user">
            <div className="avatar"></div>
            <div>
              <h4>Ananya Sharma</h4>
              <span>Verified Buyer • Mumbai</span>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="test-card">
          <p>
            "Finally a snack that doesn't use palm oil or maida. My kids love
            the crunch, and I love the ingredients list!"
          </p>

          <div className="user">
            <div className="avatar"></div>
            <div>
              <h4>Rahul Mehta</h4>
              <span>Fitness Coach • Delhi</span>
            </div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="test-card">
          <p>
            "The Peri Peri heat level is perfect. It's my go-to evening snack
            with a cup of chai. Highly recommended!"
          </p>

          <div className="user">
            <div className="avatar"></div>
            <div>
              <h4>Sneha Kapoor</h4>
              <span>Verified Buyer • Bangalore</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SankTestimonials;