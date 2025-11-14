import React from 'react';
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 0) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  const itemTotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="cart-item card">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
      </div>
      
      <div className="item-details">
        <h3 className="item-name">{item.name}</h3>
        <p className="item-price">Unit Price: ${item.price.toFixed(2)}</p>
        
        <div className="quantity-controls">
          <button 
            className="quantity-btn decrease"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="quantity">{item.quantity}</span>
          <button 
            className="quantity-btn increase"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        
        <p className="item-total">
          Subtotal: <strong>${itemTotal}</strong>
        </p>
      </div>
      
      <div className="item-actions">
        <button 
          className="btn btn-danger remove-btn"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name} from cart`}
        >
          🗑️ Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
