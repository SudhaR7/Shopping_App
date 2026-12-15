
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {

  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/products?search=" + encodeURIComponent(search));
  };

  return (

    <div className="home-container">

      <div className="hero-section">

        <h1>Welcome to Shopping App!</h1>

        <p>
          Discover amazing products at great prices.
        </p>

        <Link to="/products" className="shop-btn">
          Shop Now
        </Link>

      </div>

      <div className="home-search">

        <input
          type="text"
          placeholder="Search your products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

      <h2>Shop By Category</h2>

      <div className="category-section">

        <div className="category-card">
          👕
          <h3>Men's Clothing</h3>
        </div>

        <div className="category-card">
          👗
          <h3>Women's Clothing</h3>
        </div>

        <div className="category-card">
          💍
          <h3>Jewellery</h3>
        </div>

        <div className="category-card">
          💻
          <h3>Electronics</h3>
        </div>

      </div>

    </div>
  );
}

export default Home;
