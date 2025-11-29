import React, { useState } from "react";
import { FiSearch, FiFilter, FiHeart, FiShoppingCart, FiStar, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";
import Header from "./components/Header";
import Footer from "./components/Footer";

const ProductListingPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: "all", name: "All Products" },
    { id: "fruits", name: "Fresh Fruits" },
    { id: "vegetables", name: "Vegetables" },
    { id: "dairy", name: "Dairy Products" },
    { id: "bakery", name: "Bakery Items" },
    { id: "meat", name: "Meat & Fish" },
  ];

  const products = [
    {
      id: 1,
      name: "Organic Apples",
      category: "fruits",
      price: 4.99,
      originalPrice: 6.99,
      rating: 4.8,
      reviews: 124,
      image: "https://picsum.photos/seed/apples/300/300",
      inStock: true,
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Fresh Tomatoes",
      category: "vegetables",
      price: 3.49,
      originalPrice: null,
      rating: 4.5,
      reviews: 89,
      image: "https://picsum.photos/seed/tomatoes/300/300",
      inStock: true,
      badge: null,
    },
    {
      id: 3,
      name: "Farm Fresh Milk",
      category: "dairy",
      price: 2.99,
      originalPrice: 3.49,
      rating: 4.9,
      reviews: 256,
      image: "https://picsum.photos/seed/milk/300/300",
      inStock: true,
      badge: "Organic",
    },
    {
      id: 4,
      name: "Whole Wheat Bread",
      category: "bakery",
      price: 3.99,
      originalPrice: null,
      rating: 4.7,
      reviews: 143,
      image: "https://picsum.photos/seed/bread/300/300",
      inStock: true,
      badge: null,
    },
    {
      id: 5,
      name: "Free-Range Chicken",
      category: "meat",
      price: 12.99,
      originalPrice: 15.99,
      rating: 4.6,
      reviews: 78,
      image: "https://picsum.photos/seed/chicken/300/300",
      inStock: true,
      badge: "Sale",
    },
    {
      id: 6,
      name: "Organic Bananas",
      category: "fruits",
      price: 2.49,
      originalPrice: null,
      rating: 4.7,
      reviews: 192,
      image: "https://picsum.photos/seed/bananas/300/300",
      inStock: true,
      badge: null,
    },
    {
      id: 7,
      name: "Fresh Spinach",
      category: "vegetables",
      price: 2.99,
      originalPrice: null,
      rating: 4.4,
      reviews: 56,
      image: "https://picsum.photos/seed/spinach/300/300",
      inStock: false,
      badge: null,
    },
    {
      id: 8,
      name: "Greek Yogurt",
      category: "dairy",
      price: 4.49,
      originalPrice: 5.99,
      rating: 4.8,
      reviews: 167,
      image: "https://picsum.photos/seed/yogurt/300/300",
      inStock: true,
      badge: "Probiotic",
    },
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="bg-[#faf9f6] text-gray-800 min-h-screen flex flex-col font-sans">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-900 text-white py-12 px-6">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Fresh Products</h1>
          <p className="text-lg mb-8 text-purple-100">From farm to your table in 30 minutes</p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-purple-300 text-xl" />
            <input
              type="text"
              placeholder="Search for fresh produce..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-full bg-white text-gray-800 shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-8 flex-grow">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 bg-white rounded-2xl shadow-lg p-6 h-fit`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Filters</h2>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <FiFilter />
              </button>
            </div>
            
            {/* Categories */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`block w-full text-left py-2 px-3 rounded-lg transition-colors ${
                      selectedCategory === category.id 
                        ? 'bg-purple-100 text-purple-700 font-medium' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4">Price Range</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm">$</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="flex-1"
                  />
                  <span className="text-sm w-12 text-right">{priceRange[0]}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm">$</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="500" 
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                  <span className="text-sm w-12 text-right">{priceRange[1]}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
              Apply Filters
            </button>
          </aside>
          
          {/* Products Section */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 bg-purple-100 text-purple-700 py-2 px-4 rounded-lg"
              >
                <FiFilter /> Filters
              </button>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-100 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name: A-Z</option>
                </select>
              </div>
              
              <div className="text-sm text-gray-600">
                Showing {sortedProducts.length} products
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedProducts.map(product => (
                <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {/* Product Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {product.badge}
                    </div>
                  )}
                  
                  {/* Product Image */}
                  <div className="relative h-48">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors">
                      <FiHeart className="text-gray-600" />
                    </button>
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="bg-white text-gray-800 font-medium py-2 px-4 rounded-lg">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Product Details */}
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                        <FiStar className="text-amber-600 fill-current text-xs" />
                        <span className="text-xs font-bold">{product.rating}</span>
                      </div>
                      <span className="text-xs text-gray-600">({product.reviews})</span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    
                    {/* Add to Cart Button */}
                    <button 
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                        product.inStock 
                          ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={!product.inStock}
                    >
                      <FiShoppingCart />
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* No Products Message */}
            {sortedProducts.length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                <button 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setPriceRange([0, 500]);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Features Section */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center text-2xl text-purple-700">
              <FiTruck />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">30 minutes or less</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center text-2xl text-purple-700">
              <FiRefreshCw />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Easy Returns</h3>
            <p className="text-gray-600">7-day return policy</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center text-2xl text-purple-700">
              <FiShield />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Guaranteed</h3>
            <p className="text-gray-600">Fresh from farm</p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default ProductListingPage;