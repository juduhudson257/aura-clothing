import React, { useState, useEffect } from 'react';
import { getCart, removeFromCart, clearCart, getAdminContact, updateCartQuantity } from '../store';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const handleRemove = (id, size) => {
    removeFromCart(id, size);
    setCartItems(getCart());
  };

  const handleUpdateQuantity = (id, size, quantity) => {
    updateCartQuantity(id, size, quantity);
    setCartItems(getCart());
  };

  const handleBuyAll = () => {
    if (cartItems.length === 0) return;

    const contact = getAdminContact();
    
    let message = `Hello, I want to order:\n\n`;
    let totalItems = 0;
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\nSize: ${item.size}\nPrice: ₹${item.price}\nQuantity: ${item.quantity}\nImage: ${item.image}\n\n`;
      totalItems += item.quantity;
    });

    message += `Total Items: ${totalItems}`;

    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
    clearCart();
    setCartItems([]);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h2 className="section-title">Your Cart is Empty</h2>
        <Link to="/" className="capsule-btn">Browse Posters</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 className="section-title">Your Cart</h2>
      
      <div style={{ display: 'grid', gap: '2rem' }}>
        {cartItems.map((item, index) => (
          <div key={`${item.id}-${item.size}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <img src={item.image} alt={item.name} style={{ width: '80px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{item.name}</h3>
                <p style={{ color: '#666', fontSize: '0.875rem' }}>Size: {item.size}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                  <p style={{ fontWeight: 'bold' }}>₹{item.price * item.quantity}</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                    <button onClick={() => handleUpdateQuantity(item.id, item.size, item.quantity - 1)} style={{ padding: '0.25rem 0.75rem', background: 'transparent', border: 'none', borderRight: '1px solid var(--border-color)', cursor: 'pointer' }}>-</button>
                    <span style={{ padding: '0.25rem 1rem', fontSize: '0.875rem' }}>{item.quantity}</span>
                    <button onClick={() => handleUpdateQuantity(item.id, item.size, item.quantity + 1)} style={{ padding: '0.25rem 0.75rem', background: 'transparent', border: 'none', borderLeft: '1px solid var(--border-color)', cursor: 'pointer' }}>+</button>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={() => handleRemove(item.id, item.size)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
              <Trash2 size={24} />
            </button>
          </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
          <h3>Total Price: ₹{cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)}</h3>
          <button className="capsule-btn" onClick={handleBuyAll}>Buy All via WhatsApp</button>
        </div>
      </div>
    </div>
  );
}
