import React, { useState, useEffect } from 'react';
import { getProducts, addToCart, getAdminContact } from '../store';
import { ShoppingCart } from 'lucide-react';

const CATEGORIES = ['All', 'Abstract', 'Anime', 'Minimal', 'Movies', 'Quotes'];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState({});

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleSizeChange = (productId, size) => {
    setSelectedSizes({ ...selectedSizes, [productId]: size });
  };

  const handleAddToCart = (product) => {
    const size = selectedSizes[product.id];
    if (!size) {
      alert("Please select a size first.");
      return;
    }
    const price = product.prices[size];
    addToCart(product, size, price);
    alert(`Added ${product.name} (${size}) to cart! ✅`);
  };

  const handleBuyNow = (product) => {
    const size = selectedSizes[product.id];
    if (!size) {
      alert("Please select a size first.");
      return;
    }
    const price = product.prices[size];
    const contact = getAdminContact();
    
    const message = `Hello, I want to order:\n\nProduct: ${product.name}\nSize: ${size}\nPrice: ₹${price}\nImage: ${product.image}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', padding: '4rem 0', backgroundColor: 'var(--text-color)', color: 'var(--bg-color)', borderRadius: '12px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textTransform: 'uppercase' }}>Aura Posters</h1>
        <p style={{ fontSize: '1.25rem', opacity: 0.8 }}>Premium, Minimalist, Black & White Designs.</p>
      </div>

      {/* Categories */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`capsule-btn ${activeCategory !== cat ? 'outline' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          <h3>No products found in this category.</h3>
        </div>
      ) : (
        <div className="grid-cols-4">
          {filteredProducts.map(product => {
            const currentSize = selectedSizes[product.id] || null;
            const currentPrice = currentSize ? product.prices[currentSize] : '--';

            return (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 className="product-title">{product.name}</h3>
                      <span style={{ fontSize: '0.875rem', color: '#666', background: '#f5f5f5', padding: '2px 8px', borderRadius: '4px' }}>{product.category}</span>
                    </div>
                    {product.offer && (
                      <span style={{ color: '#ef4444', fontSize: '0.875rem', fontWeight: 'bold' }}>{product.offer}</span>
                    )}
                  </div>
                  
                  <div style={{ margin: '1.5rem 0' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'block' }}>Select Size:</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {['A3', 'A4', 'ATM'].map(size => (
                        <button 
                          key={size}
                          onClick={() => handleSizeChange(product.id, size)}
                          style={{
                            flex: 1,
                            padding: '0.5rem',
                            border: `1px solid ${currentSize === size ? 'var(--text-color)' : 'var(--border-color)'}`,
                            background: currentSize === size ? 'var(--text-color)' : 'transparent',
                            color: currentSize === size ? 'var(--bg-color)' : 'var(--text-color)',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: 'bold',
                            transition: 'all 0.2s'
                          }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span className="product-price">₹{currentPrice}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="capsule-btn outline" 
                      style={{ padding: '0.75rem', flex: 0 }} 
                      onClick={() => handleAddToCart(product)}
                      disabled={!currentSize}
                    >
                      <ShoppingCart size={18} />
                    </button>
                    <button 
                      className="capsule-btn" 
                      style={{ flex: 1 }} 
                      onClick={() => handleBuyNow(product)}
                      disabled={!currentSize}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
