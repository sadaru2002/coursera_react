import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './ProductPage.css';

const ProductPage = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const plants = [
    // Air Purifying Plants
    {
      id: 1,
      name: 'Snake Plant',
      price: 25.99,
      category: 'air-purifying',
      image: process.env.PUBLIC_URL + '/images/plants/snake-plant.jpg'
    },
    {
      id: 2,
      name: 'Peace Lily',
      price: 32.50,
      category: 'air-purifying',
      image: process.env.PUBLIC_URL + '/images/plants/peace-lily.jpg'
    },
    {
      id: 3,
      name: 'Spider Plant',
      price: 18.75,
      category: 'air-purifying',
      image: process.env.PUBLIC_URL + '/images/plants/spider-plant.jpg'
    },
    // Succulents
    {
      id: 4,
      name: 'Aloe Vera',
      price: 22.00,
      category: 'succulents',
      image: process.env.PUBLIC_URL + '/images/plants/aloe-vera.jpg'
    },
    {
      id: 5,
      name: 'Jade Plant',
      price: 28.99,
      category: 'succulents',
      image: process.env.PUBLIC_URL + '/images/plants/jade-plant.jpg'
    },
    // Tropical Plants
    {
      id: 6,
      name: 'Monstera Deliciosa',
      price: 45.00,
      category: 'tropical',
      image: process.env.PUBLIC_URL + '/images/plants/monstera.jpg'
    },
    {
      id: 7,
      name: 'Bird of Paradise',
      price: 55.50,
      category: 'tropical',
      image: process.env.PUBLIC_URL + '/images/plants/bird-of-paradise.jpg'
    },
    {
      id: 8,
      name: 'Fiddle Leaf Fig',
      price: 65.00,
      category: 'tropical',
      image: process.env.PUBLIC_URL + '/images/plants/fiddle-leaf-fig.jpg'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Plants' },
    { id: 'air-purifying', name: 'Air Purifying' },
    { id: 'succulents', name: 'Succulents' },
    { id: 'tropical', name: 'Tropical' }
  ];

  const filteredPlants = selectedCategory === 'all' 
    ? plants 
    : plants.filter(plant => plant.category === selectedCategory);

  return (
    <div className="product-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Plant Collection</h1>
          <p>Discover the perfect plants to transform your space into a green paradise</p>
        </div>

        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredPlants.map(plant => (
            <ProductCard
              key={plant.id}
              plant={plant}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
