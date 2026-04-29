import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, UserCircle } from 'lucide-react';
import { getCart, getUserInfo, logoutUser } from '../store';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUserInfo();
  const cartItems = getCart();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar container">
      <Link to="/" className="logo">AURA POSTERS</Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/custom" className="nav-link">Custom</Link>
        <Link to="/offers" className="nav-link">Offers</Link>
        
        {user?.role === 'admin' && (
          <Link to="/admin" className="nav-link">Admin Dashboard</Link>
        )}
        
        <Link to="/cart" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <ShoppingCart size={20} />
          {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
        </Link>
        
        {user ? (
          <button onClick={handleLogout} className="capsule-btn outline" style={{ padding: '0.5rem 1rem' }}>
            <LogOut size={16} /> Logout
          </button>
        ) : (
          <Link to="/login" className="capsule-btn outline" style={{ padding: '0.5rem 1rem' }}>
            <UserCircle size={16} /> Login
          </Link>
        )}
      </div>
    </nav>
  );
}
