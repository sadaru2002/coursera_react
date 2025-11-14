import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ cartItemCount }) => {
  const location = useLocation();
  const isCartPage = location.pathname === '/cart';

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🌿 Paradise Nursery
          </Link>
          
          <nav className="nav">
            {isCartPage ? (
              <Link to="/products" className="nav-link">
                Continue Shopping
              </Link>
            ) : (
              <Link to="/cart" className="cart-link">
                <div className="cart-icon">
                  🛒
                  {cartItemCount > 0 && (
                    <span className="cart-badge">{cartItemCount}</span>
                  )}
                </div>
                <span>Cart</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
