import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ plant, onAddToCart }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(plant);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  return (
    <div className="product-card card">
      <div className="product-image">
        <img src={plant.image} alt={plant.name} />
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{plant.name}</h3>
        <p className="product-price">${plant.price.toFixed(2)}</p>
        
        <button 
          className={`btn btn-primary add-to-cart-btn ${isAdding ? 'adding' : ''}`}
          onClick={handleAddToCart}
          disabled={isAdding}
        >
          {isAdding ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
