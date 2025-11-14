import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import './CartPage.css';

const CartPage = ({ cartItems, updateQuantity, removeFromCart, totalCost }) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants to your cart yet.</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <div className="cart-summary">
            <p className="total-items">
              <strong>{totalItems}</strong> {totalItems === 1 ? 'item' : 'items'} in your cart
            </p>
            <p className="total-cost">
              Total: <strong>${totalCost.toFixed(2)}</strong>
            </p>
          </div>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="cart-actions">
            <Link to="/products" className="btn btn-secondary continue-shopping">
              Continue Shopping
            </Link>
            <button className="btn btn-primary checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
