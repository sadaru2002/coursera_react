# Paradise Nursery - React Shopping Application

A beautiful and modern e-commerce application for houseplants built with React. This project showcases a complete shopping experience with a landing page, product catalog, and shopping cart functionality.

## Features

### 🌱 Landing Page
- Stunning hero section with gradient background
- Company information and branding
- Call-to-action button to start shopping

### 🏪 Product Listing Page
- **8 Different Houseplants** organized into 3 categories:
  - **Air Purifying Plants**: Snake Plant, Peace Lily, Spider Plant
  - **Succulents**: Aloe Vera, Jade Plant
  - **Tropical Plants**: Monstera Deliciosa, Bird of Paradise, Fiddle Leaf Fig
- Category filtering system
- Beautiful product cards with hover effects
- Add to cart functionality with visual feedback

### 🛒 Shopping Cart Page
- Dynamic cart icon with item count in header
- Complete cart management:
  - View all items with thumbnails and details
  - Increase/decrease quantity with intuitive controls
  - Remove items from cart
  - Real-time total calculation
- Empty cart state with call-to-action
- Continue shopping and checkout buttons

### 🎨 Modern UI/UX
- Responsive design for all screen sizes
- Smooth animations and transitions
- Professional color scheme with green theme
- Accessible design with proper ARIA labels
- Clean, modern card-based layout

## Technical Stack

- **React 18.2.0** - Modern React with hooks
- **React Router DOM 6.3.0** - Client-side routing
- **CSS3** - Custom styling with flexbox and grid
- **SVG Graphics** - Scalable plant illustrations

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd coursera_react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with cart icon
│   ├── Header.css
│   ├── ProductCard.js     # Individual product display
│   ├── ProductCard.css
│   ├── CartItem.js        # Cart item with quantity controls
│   └── CartItem.css
├── pages/
│   ├── LandingPage.js     # Hero section and company info
│   ├── LandingPage.css
│   ├── ProductPage.js     # Product catalog with filtering
│   ├── ProductPage.css
│   ├── CartPage.js        # Shopping cart management
│   └── CartPage.css
├── App.js                 # Main app with routing and state
├── App.css
├── index.js               # React entry point
└── index.css              # Global styles
```

## Key Functionality

### State Management
- Centralized cart state in App component
- Add, update, and remove cart items
- Real-time calculations for totals and quantities

### Routing
- `/` - Landing page
- `/products` - Product catalog
- `/cart` - Shopping cart

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly controls

## Available Scripts

- `npm start` - Run development server
- `npm build` - Create production build
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- User authentication
- Payment integration
- Product search functionality
- Wishlist feature
- Product reviews and ratings
- Inventory management

---

**Paradise Nursery** - Transform your space into a green paradise! 🌿
