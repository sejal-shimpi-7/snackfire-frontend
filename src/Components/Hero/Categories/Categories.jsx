import "./Categories.css";

const categories = [
  { icon: "🥔", title: "Potato Chips", flavors: "12 flavors", bg: "#F6C04D" },
  { icon: "🌽", title: "Corn Chips", flavors: "8 flavors", bg: "#F58A07" },
  { icon: "🥕", title: "Veggie Chips", flavors: "6 flavors", bg: "#2E7D32" },
  { icon: "🔥", title: "Kettle Cooked", flavors: "10 flavors", bg: "#D32F2F" },
  { icon: "🌱", title: "Organic Mix", flavors: "15 flavors", bg: "#0F2940" },

  { icon: "🥔", title: "Potato Chips", flavors: "12 flavors", bg: "#F6C04D" },
  { icon: "🥕", title: "Veggie Chips", flavors: "6 flavors", bg: "#2E7D32" },
  { icon: "🔥", title: "Kettle Cooked", flavors: "10 flavors", bg: "#D32F2F" },
  { icon: "🌱", title: "Organic Mix", flavors: "15 flavors", bg: "#0F2940" }
];

export default function Categories() {
  return (
    <section className="categories-section">

      <h2 className="categories-title">
        Explore Our Categories 🔥
      </h2>

      <p className="categories-subtitle">
        Discover your perfect flavor adventure across our carefully crafted categories
      </p>

      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div className="category-card" key={index}>
            <div
              className="category-icon"
              style={{ backgroundColor: cat.bg }}
            >
              <span>{cat.icon}</span>
            </div>

            <h4>{cat.title}</h4>
            <p>{cat.flavors}</p>
          </div>
        ))}
      </div>

      <button className="view-all-btn">
        View All Categories 🛒
      </button>

      {/* 🔥 BROWN STRIP INSIDE CATEGORY */}
      <div className="categories-strip">
        NO MAIDA | NO PALM OIL | NO ADDED PRESERVATIVES |
        NO ARTIFICIAL FLAVOURS | NO TRANSFAT | NO CHOLESTROL
      </div>

    </section>
  );
}
