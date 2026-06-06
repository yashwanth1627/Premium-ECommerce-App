import React, { useState, useEffect } from 'react';
import './App.css';

// Mock Product Data
const PRODUCTS_DATA = [
  { id: 1, name: "Neural Watch X", category: "Electronics", price: 299, rating: 5, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
  { id: 2, name: "Aero Stealth Pods", category: "Electronics", price: 159, rating: 4, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
  { id: 3, name: "Vogue Crimson Heels", category: "Fashion", price: 450, rating: 5, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80" },
  { id: 4, name: "Midnight Stealth Jacket", category: "Fashion", price: 89, rating: 4, image: "https://images.unsplash.com/photo-1551028711-0305329d4191?w=500&q=80" },
  { id: 5, name: "Lunar Runner Pro", category: "Shoes", price: 199, rating: 5, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
  { id: 6, name: "Eclipse Sunshades", category: "Accessories", price: 120, rating: 4, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80" },
  { id: 7, name: "Titanium Tech Flask", category: "Accessories", price: 45, rating: 5, image: "https://images.unsplash.com/photo-1602143399827-bd9396f33a72?w=500&q=80" },
  { id: 8, name: "Zenith Mechanical Keyboard", category: "Electronics", price: 210, rating: 5, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80" },
];

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [toast, setToast] = useState({ show: false, message: "" });

  // Toast Handler
  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  // Cart Functions
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    showToast(`${product.name} added to cart!`);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const totalPrice = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

  // Filter logic
  const filteredProducts = PRODUCTS_DATA.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = category === "All" || p.category === category;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toast.show && <div className="toast">{toast.message}</div>}

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-blur"></div>
        <div className="nav-content">
          <h1 className="logo">Shop<span>Sphere</span></h1>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
              <span className="cart-icon">🛒</span>
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero" id="home">
        <div className="hero-content">
          <span className="badge">New Collection 2024</span>
          <h1>Experience Luxury <br /> In Every Detail.</h1>
          <p>Discover our curated selection of premium electronics and high-end fashion designed for the modern lifestyle.</p>
          <div className="hero-btns">
            <a href="#products" className="btn-primary">Shop Now</a>
            <button className="btn-secondary">View Lookbook</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glow-circle"></div>
        </div>
      </header>

      {/* Filter & Search Section */}
      <section className="controls-section" id="products">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search premium products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="categories">
          {["All", "Electronics", "Fashion", "Shoes", "Accessories"].map(cat => (
            <button 
              key={cat} 
              className={category === cat ? "cat-active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <main className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="image-container">
              <img src={product.image} alt={product.name} />
              <div className="overlay">
                <button onClick={() => addToCart(product)}>Quick Add +</button>
              </div>
            </div>
            <div className="product-info">
              <span className="p-category">{product.category}</span>
              <h3>{product.name}</h3>
              <div className="rating">{"⭐".repeat(product.rating)}</div>
              <div className="p-footer">
                <span className="price">${product.price}</span>
                <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Sliding Cart Sidebar */}
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">Your cart is empty</div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-item" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="total">
              <span>Total:</span>
              <span>${totalPrice}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3>ShopSphere</h3>
            <p>Elevating your lifestyle through premium selections.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>About Us</li>
              <li>Contact</li>
              <li>Shipping Policy</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>support@shopsphere.com</p>
            <p>+1 (555) 000- luxury</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 ShopSphere. Built for the elite.</p>
          <div className="social-icons">🌐 📸 🐦</div>
        </div>
      </footer>
    </div>
  );
};

export default App;