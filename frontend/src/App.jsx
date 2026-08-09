import "./App.css";

function App() {
  return (
    <div className="cake-website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">🍰 Mitansh Cakes</div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Cakes</a>
          <a href="#">Categories</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </div>

        <div className="nav-actions">
          <button>🔍</button>
          <button>🛒</button>
          <button>👤</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-small-text">FRESHLY BAKED WITH LOVE</p>

          <h1>
            Make Every Moment
            <br />
            <span>Extra Sweet</span>
          </h1>

          <p className="hero-description">
            Delicious cakes made with love, fresh ingredients,
            and a little bit of magic for your special moments.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Cakes</button>
            <button className="secondary-btn">Customize Your Cake</button>
          </div>
        </div>

        <div className="hero-image">
          <div className="cake-placeholder">🎂</div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <p className="section-small-title">OUR COLLECTION</p>

        <h2>Choose Your Perfect Cake</h2>

        <div className="category-container">
          <div className="category-card">
            <div className="category-icon">🎂</div>
            <h3>Birthday Cakes</h3>
            <p>Make birthdays extra special.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">❤️</div>
            <h3>Anniversary Cakes</h3>
            <p>Celebrate love with sweetness.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🍫</div>
            <h3>Chocolate Cakes</h3>
            <p>Rich, creamy and irresistible.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">✨</div>
            <h3>Custom Cakes</h3>
            <p>Your imagination, our creation.</p>
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      <section className="featured">
        <p className="section-small-title">OUR BESTSELLERS</p>

        <h2>Popular Cakes</h2>

        <div className="cake-container">

          <div className="cake-card">
            <div className="cake-image">🍓</div>
            <h3>Strawberry Cream Cake</h3>
            <p>Fresh strawberries & creamy frosting</p>
            <strong>₹699</strong>
            <button>Add to Cart</button>
          </div>

          <div className="cake-card">
            <div className="cake-image">🍫</div>
            <h3>Chocolate Truffle Cake</h3>
            <p>Rich chocolate with silky ganache</p>
            <strong>₹799</strong>
            <button>Add to Cart</button>
          </div>

          <div className="cake-card">
            <div className="cake-image">🧁</div>
            <h3>Vanilla Celebration Cake</h3>
            <p>Soft vanilla sponge with cream</p>
            <strong>₹599</strong>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <h2>🍰 Sweet Cravings</h2>
        <p>Making your celebrations sweeter, one cake at a time.</p>
        <p>© 2026 Sweet Cravings. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;