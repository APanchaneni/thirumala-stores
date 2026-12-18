import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Premium Rice', price: 65, category: 'Groceries', icon: '🍚', unit: '1 kg', tag: 'POPULAR' },
  { id: 2, name: 'Toor Dal', price: 120, category: 'Groceries', icon: '🫘', unit: '1 kg', tag: 'BESTSELLER' },
  { id: 3, name: 'Wheat Flour', price: 45, category: 'Groceries', icon: '🌾', unit: '1 kg', tag: '' },
  { id: 4, name: 'Cooking Oil', price: 150, category: 'Groceries', icon: '🫙', unit: '1 litre', tag: '' },
  { id: 5, name: 'Agarbatti', price: 40, category: 'Pooja', icon: '🪔', unit: '1 pack', tag: 'POPULAR' },
  { id: 6, name: 'Camphor', price: 50, category: 'Pooja', icon: '🙏', unit: '1 pack', tag: '' },
  { id: 7, name: 'Kumkum', price: 30, category: 'Pooja', icon: '🌺', unit: '1 pack', tag: '' },
  { id: 8, name: 'Pooja Thali', price: 199, category: 'Pooja', icon: '✨', unit: '1 piece', tag: 'SPECIAL' },
]

function App() {
  const [cart, setCart] = useState([])
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const addToCart = (product) => {
    setCart(old => {
      const found = old.find(item => item.id === product.id)
      if (found) {
        return old.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }
      return [...old, { ...product, qty: 1 }]
    })
  }

  const updateQty = (id, amount) => {
    setCart(old => old
      .map(item => item.id === id
        ? { ...item, qty: item.qty + amount }
        : item
      )
      .filter(item => item.qty > 0)
    )
  }

  const filtered = products.filter(product => {
    const matchesCategory = category === 'All' || product.category === category
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="site">

      <div className="announcement">
        <span>✦</span> MANA OORU • MANA STORE • MANA NAMAKAM
        <span>✦</span>
      </div>

      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-symbol">✺</span>
          <span>
            <strong>THIRUMALA</strong>
            <small>STORES</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#stores">Our Stores</a>
          <a href="#products">Shop</a>
          <a href="#offers">Offers</a>
        </nav>

        <a className="cart-button" href="#cart">
          🛒 <span>{cartCount}</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span>✦</span> WELCOME TO THIRUMALA
          </div>

          <h1>
            Your Home.<br />
            Your Needs.<br />
            <em>Your Thirumala.</em>
          </h1>

          <p className="hero-description">
            మీ కుటుంబానికి కావాల్సిన నిత్యావసర సరుకులు,
            పూజా సామాగ్రి ఇప్పుడు మీ చేతివేళ్ల వద్ద.
          </p>

          <div className="hero-actions">
            <a href="#products" className="primary-button">
              Explore Collection <span>→</span>
            </a>
            <a href="#stores" className="text-button">
              Discover our stores ↗
            </a>
          </div>

          <div className="hero-trust">
            <span>✦</span> LOCAL LOVE
            <span>✦</span> DAILY ESSENTIALS
            <span>✦</span> TRUSTED SERVICE
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">
            <div className="visual-main">🛍️</div>
            <div className="floating-icon icon-one">🌾</div>
            <div className="floating-icon icon-two">🪔</div>
            <div className="floating-icon icon-three">🌺</div>
          </div>
          <div className="visual-caption">
            <span>MADE FOR YOUR HOME</span>
            <strong>మన థిరుమల ❤️</strong>
          </div>
        </div>
      </section>

      <div className="service-strip">
        <div><span>🏠</span><section><b>Home Delivery</b><small>మీ ఇంటి వద్దకే</small></section></div>
        <div><span>🛍️</span><section><b>Store Pickup</b><small>మీకు అనుకూలంగా</small></section></div>
        <div><span>🎁</span><section><b>Special Offers</b><small>ప్రత్యేకమైన ఆఫర్లు</small></section></div>
        <div><span>❤️</span><section><b>Local Service</b><small>మన ఊరి నమ్మకం</small></section></div>
      </div>

      <main>
        <section className="section" id="stores">
          <div className="section-heading">
            <span>THE THIRUMALA EXPERIENCE</span>
            <h2>Two Stores. One Family.</h2>
            <p>మీ ఇంటి ప్రతి అవసరానికి మన థిరుమల.</p>
          </div>

          <div className="store-grid">
            <article className="store-card grocery-card">
              <div className="store-art">🌾</div>
              <div className="store-info">
                <span>01 — DAILY ESSENTIALS</span>
                <h3>Thirumala Kiranam</h3>
                <p>Quality groceries and everyday essentials for your family.</p>
                <a href="#products" onClick={() => setCategory('Groceries')}>Explore Groceries ↗</a>
              </div>
            </article>

            <article className="store-card pooja-card">
              <div className="store-art">🪔</div>
              <div className="store-info">
                <span>02 — DEVOTIONAL COLLECTION</span>
                <h3>Thirumala Pooja Store</h3>
                <p>Bring home everything you need for your daily prayers and festivals.</p>
                <a href="#products" onClick={() => setCategory('Pooja')}>Explore Pooja Items ↗</a>
              </div>
            </article>
          </div>
        </section>

        <section className="offer-section" id="offers">
          <div>
            <span>THE THIRUMALA SPECIALS</span>
            <h2>Something Special<br />For Every Home.</h2>
            <p>Discover our latest offers and festive collections.</p>
            <a href="#products">Explore offers →</a>
          </div>
          <div className="offer-decoration">🎁</div>
        </section>

        <section className="section" id="products">
          <div className="section-heading">
            <span>CURATED FOR YOUR HOME</span>
            <h2>Discover Our Collection.</h2>
            <p>Everyday essentials, thoughtfully brought together.</p>
          </div>

          <div className="shop-controls">
            <div className="filters">
              {['All', 'Groceries', 'Pooja'].map(item => (
                <button
                  key={item}
                  className={category === item ? 'active' : ''}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="product-grid">
            {filtered.map(product => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <span className="product-emoji">{product.icon}</span>
                </div>
                <div className="product-details">
                  <small>{product.category} · {product.unit}</small>
                  <h3>{product.name}</h3>
                  <div className="product-footer">
                    <strong>₹{product.price}</strong>
                    <button onClick={() => addToCart(product)}>+ Add</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && <p className="empty-message">No products found.</p>}

          <p className="demo-warning">
            Product names and prices shown are sample data, not confirmed store inventory.
          </p>
        </section>

        <section className="section cart-section" id="cart">
          <div className="section-heading">
            <span>YOUR SHOPPING BAG</span>
            <h2>Your Cart.</h2>
            <p>మీ షాపింగ్ వివరాలు ఇక్కడ చూడండి.</p>
          </div>

          <div className="cart-panel">
            {cart.length === 0 ? (
              <p className="empty-message">Your cart is waiting for something lovely. ❤️</p>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <span>{item.icon} {item.name}</span>
                    <div className="quantity-control">
                      <button onClick={() => updateQty(item.id, -1)}>−</button>
                      <b>{item.qty}</b>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                    <strong>₹{item.price * item.qty}</strong>
                  </div>
                ))}
                <div className="cart-total">
                  <span>Estimated Total</span>
                  <strong>₹{total}</strong>
                </div>
              </>
            )}
          </div>

          <p className="checkout-note">
            Pickup and delivery checkout will be connected in the next development stage.
          </p>
        </section>
      </main>

      <footer>
        <div className="footer-symbol">✺</div>
        <h2>THIRUMALA STORES</h2>
        <p>మన ఊరు. మన షాప్. మన నమ్మకం.</p>
        <small>© 2026 Thirumala Stores</small>
      </footer>

    </div>
  )
}

export default App