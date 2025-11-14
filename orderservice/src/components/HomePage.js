import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

// Import your product images
import laptopImg from "../assets/images/L1.webp";
import phoneImg from "../assets/images/p4.webp";
import headphonesImg from "../assets/images/h1.jpg";
import tabletsImg from "../assets/images/t1.webp";

const HomePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Example product data
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 59999,
      image: laptopImg,
      description: "Powerful laptop for work and play.",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 24999,
      image: phoneImg,
      description: "Sleek design with advanced camera features.",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2999,
      image: headphonesImg,
      description: "High-quality sound with noise cancellation.",
    },
    {
      id: 3,
      name: "Tablet",
      price: 2999,
      image: tabletsImg,
      description: "High-quality sound with noise cancellation.",
    }
  ];

  // Filter products by search input
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      <h1 className="home-title">🛍️ Welcome to My Store</h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search products..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Product cards */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">₹{product.price}</p>
            <button
              className="order-btn"
              onClick={() => navigate("/orders")}
            >
              🛒 Order Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
