import React, { useState, useMemo } from 'react';
import Header from 'components/ui/Header';
import { Search, Filter, MapPin, Heart, Star, MessageCircle, User, ShoppingBag, Grid, List, X, ChevronDown } from 'lucide-react';

const CommunityMarketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', name: 'All Items', count: 48 },
    { id: 'electronics', name: 'Electronics', count: 12 },
    { id: 'furniture', name: 'Furniture', count: 8 },
    { id: 'clothing', name: 'Clothing', count: 15 },
    { id: 'books', name: 'Books', count: 6 },
    { id: 'sports', name: 'Sports', count: 7 }
  ];

  const products = [
    {
      id: 1,
      title: "MacBook Pro 14\" M3",
      price: 1899,
      originalPrice: 2199,
      category: 'electronics',
      location: 'Downtown',
      seller: 'Alex Chen',
      rating: 4.9,
      reviews: 23,
      image: '/api/placeholder/300/300',
      description: 'Excellent condition MacBook Pro with M3 chip. Perfect for developers and designers.',
      condition: 'Like New',
      postedDate: '2024-01-15',
      tags: ['laptop', 'apple', 'programming'],
      featured: true
    },
    {
      id: 2,
      title: "Vintage Leather Sofa",
      price: 450,
      category: 'furniture',
      location: 'Suburbs',
      seller: 'Maria Santos',
      rating: 4.7,
      reviews: 12,
      image: '/api/placeholder/300/300',
      description: 'Beautiful vintage leather sofa in great condition. Perfect centerpiece for any living room.',
      condition: 'Good',
      postedDate: '2024-01-14',
      tags: ['vintage', 'leather', 'living room']
    },
    {
      id: 3,
      title: "Designer Winter Jacket",
      price: 120,
      originalPrice: 280,
      category: 'clothing',
      location: 'City Center',
      seller: 'David Kim',
      rating: 4.8,
      reviews: 8,
      image: '/api/placeholder/300/300',
      description: 'Premium winter jacket from a luxury brand. Barely worn, perfect for cold weather.',
      condition: 'Excellent',
      postedDate: '2024-01-13',
      tags: ['designer', 'winter', 'fashion']
    },
    {
      id: 4,
      title: "Programming Books Collection",
      price: 75,
      category: 'books',
      location: 'University Area',
      seller: 'Sarah Johnson',
      rating: 4.6,
      reviews: 15,
      image: '/api/placeholder/300/300',
      description: 'Complete collection of modern programming books. Perfect for students and professionals.',
      condition: 'Good',
      postedDate: '2024-01-12',
      tags: ['programming', 'education', 'tech']
    },
    {
      id: 5,
      title: "Road Bike - Carbon Frame",
      price: 850,
      category: 'sports',
      location: 'Riverside',
      seller: 'Mike Torres',
      rating: 4.9,
      reviews: 6,
      image: '/api/placeholder/300/300',
      description: 'High-performance carbon frame road bike. Recently serviced and ready to ride.',
      condition: 'Very Good',
      postedDate: '2024-01-11',
      tags: ['cycling', 'carbon', 'fitness']
    },
    {
      id: 6,
      title: "Gaming Setup Complete",
      price: 1200,
      category: 'electronics',
      location: 'Tech District',
      seller: 'Emma Wilson',
      rating: 4.8,
      reviews: 19,
      image: '/api/placeholder/300/300',
      description: 'Complete gaming setup including monitor, keyboard, mouse, and RGB lighting.',
      condition: 'Excellent',
      postedDate: '2024-01-10',
      tags: ['gaming', 'setup', 'rgb'],
      featured: true
    }
  ];

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'recent':
      default:
        filtered.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
    }

    return filtered;
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-card hover:shadow-floating transition-all duration-300 overflow-hidden group cursor-pointer"
         onClick={() => setSelectedProduct(product)}>
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Featured
          </div>
        )}
        {product.originalPrice && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors duration-200"
        >
          <Heart 
            size={16} 
            className={favorites.has(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-600'} 
          />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <MapPin size={12} />
          <span>{product.location}</span>
          <span className="bg-gray-100 px-2 py-1 rounded-full">{product.condition}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium ml-1">{product.rating}</span>
            <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <User size={14} className="text-gray-400" />
            <span className="text-sm text-gray-600">{product.seller}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const ProductModal = ({ product, onClose }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img src={product.image} alt={product.title} className="w-full h-64 object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  {product.location}
                </div>
                <span className="bg-gray-100 px-2 py-1 rounded-full">{product.condition}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900">${product.price}</div>
              {product.originalPrice && (
                <div className="text-gray-500 line-through">${product.originalPrice}</div>
              )}
            </div>
          </div>
          
          <p className="text-gray-700 mb-4">{product.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.map(tag => (
              <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
          
          <div className="border-t pt-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Seller</span>
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{product.seller}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Rating</span>
              <div className="flex items-center gap-1">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span>{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <MessageCircle size={18} />
              Contact Seller
            </button>
            <button 
              onClick={() => toggleFavorite(product.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                favorites.has(product.id) 
                  ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart size={18} className={favorites.has(product.id) ? 'fill-red-500' : ''} />
              {favorites.has(product.id) ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-2">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Community Market</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-sm text-gray-600">
                {filteredProducts.length} items found
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Sell Item
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80">
            {/* Search */}
            <div className="bg-white rounded-lg p-6 shadow-card mb-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search marketplace..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter size={20} />
                </button>
              </div>
              
              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Categories */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <label key={category.id} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={selectedCategory === category.id}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{category.name}</span>
                        <span className="text-xs text-gray-500 ml-auto">({category.count})</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000])}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    ${priceRange[0]} - ${priceRange[1]}
                  </div>
                </div>

                {/* Sort By */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Sort By</h4>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* View Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  Showing {filteredProducts.length} of {products.length} items
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className={
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <ShoppingBag size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-600">Try adjusting your search or filters to find more items.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default CommunityMarketplace;