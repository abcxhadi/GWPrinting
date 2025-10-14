import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Settings, Star, Palette, ArrowRight, Sparkles, Menu, X, Filter, Eye, ChevronRight } from 'lucide-react';

import { categories } from '../data/categories';
import { allProducts } from '../data/products';

const GalaxyProductsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [showFilters, setShowFilters] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category) {
      setSelectedCategory(category);
    }
  }, []);



  // Enhanced search functionality with relevance-based matching
  const normalizeText = (text) => {
    return text.toLowerCase()
      .replace(/[-\s]/g, '') // Remove hyphens and spaces
      .replace(/[^a-z0-9]/g, ''); // Keep only alphanumeric characters
  };

  const searchRelevance = (product, query) => {
    if (!query) return 1; // No query means all products are equally relevant
    
    const normalizedQuery = normalizeText(query);
    const normalizedName = normalizeText(product.name);
    const normalizedDescription = normalizeText(product.description);
    const normalizedCategory = normalizeText(product.category);
    
    let score = 0;
    
    // Exact match in name (highest priority)
    if (normalizedName === normalizedQuery) score += 100;
    
    // Name starts with query (high priority)
    if (normalizedName.startsWith(normalizedQuery)) score += 80;
    
    // Name contains query (medium-high priority)
    if (normalizedName.includes(normalizedQuery)) score += 60;
    
    // Description contains query (medium priority)
    if (normalizedDescription.includes(normalizedQuery)) score += 40;
    
    // Category contains query (lower priority)
    if (normalizedCategory.includes(normalizedQuery)) score += 20;
    
    // Check for partial word matches (e.g., "tshirt" matches "t-shirt")
    const queryWords = query.toLowerCase().split(/\s+/);
    const nameWords = product.name.toLowerCase().split(/[\s-]+/);
    
    queryWords.forEach(queryWord => {
      nameWords.forEach(nameWord => {
        const normalizedQueryWord = normalizeText(queryWord);
        const normalizedNameWord = normalizeText(nameWord);
        
        if (normalizedNameWord.includes(normalizedQueryWord) || 
            normalizedQueryWord.includes(normalizedNameWord)) {
          score += 30;
        }
      });
    });
    
    return score;
  };

  const filteredProducts = allProducts
    .map(product => ({
      ...product,
      relevanceScore: searchRelevance(product, searchQuery)
    }))
    .filter(product => {
      const matchesSearch = !searchQuery || product.relevanceScore > 0;
      const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.relevanceScore - a.relevanceScore); // Sort by relevance score

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide navbar based on scroll direction
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      }
      
      setScrollY(currentScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x * 0.1}% ${mousePosition.y * 0.1}%, rgba(147, 51, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at ${100 - mousePosition.x * 0.1}% ${100 - mousePosition.y * 0.1}%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
          }}
        ></div>
        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        showNavbar ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrollY > 50 
          ? 'bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-purple-500/10' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/30">
                🌌
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Galaxy World
                </h1>
                <p className="text-xs text-gray-400 font-medium">Premium Print-on-Demand</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#" className="text-white font-medium relative">
                Products
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
              </a>
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
                Design Studio
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <button className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden group">
                <span className="relative z-10 flex items-center space-x-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Start Creating</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            <button 
              className="lg:hidden text-white p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 p-6">
            <div className="space-y-4">
              {['Home', 'Products', 'Design Studio', 'About'].map((item) => (
                <a key={item} href="#" className="block text-gray-300 hover:text-white font-medium transition-colors py-2">
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-2xl font-bold">
                Start Creating
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-7xl font-black text-white mb-8">
              All{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Products
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover our complete collection of premium merchandise. From apparel to accessories, every product is crafted with stellar quality.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4 max-w-4xl mx-auto">
              {/* Galaxy-themed Search Bar */}
              <div className="relative flex-1 max-w-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-full blur opacity-50"></div>
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-4 shadow-lg hover:shadow-xl transition-shadow duration-200">
                  <div className="flex items-center">
                    <Search className="w-6 h-6 text-white/50 mr-4 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Search our stellar collection..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent flex-1 text-white text-lg placeholder-white/50 focus:outline-none font-medium"
                    />
                    
                    {/* Settings Icon Button */}
                    <div className="flex items-center ml-4 pl-4 border-l border-white/20">
                      <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="group cursor-pointer transition-all duration-300"
                      >
                        <Settings className={`w-6 h-6 text-white transition-all duration-300 ${
                          showFilters 
                            ? 'rotate-45 text-purple-300' 
                            : 'group-hover:rotate-12 group-hover:text-purple-300'
                        }`} />
                      </button>
                    </div>

                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="ml-4 text-white/50 hover:text-white transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Dropdown */}
            {showFilters && (
              <div className="flex justify-center mt-6">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl shadow-purple-500/20 p-6 z-50 max-w-4xl w-full">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center justify-center space-x-2">
                      <Filter className="w-5 h-5" />
                      <span>Categories</span>
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      <button
                          onClick={() => {
                            setSelectedCategory('All Products');
                            setShowFilters(false);
                          }}
                          className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 text-sm ${
                            selectedCategory === 'All Products'
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                              : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          All Products
                        </button>
                      {categories.map((category) => (
                        <button
                          key={category.name}
                          onClick={() => {
                            setSelectedCategory(category.name);
                            setShowFilters(false);
                          }}
                          className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 text-sm ${
                            selectedCategory === category.name
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                              : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Active Filter Display */}
            {selectedCategory !== 'All Products' && (
              <div className="flex justify-center mt-6">
                <div className="inline-flex items-center bg-white/10 backdrop-blur-xl rounded-full px-6 py-3 border border-white/20">
                  <span className="text-white font-medium mr-3">Showing: {selectedCategory}</span>
                  <button
                    onClick={() => setSelectedCategory('All Products')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="space-y-16">
            {(selectedCategory === 'All Products' ? categories : categories.filter(c => c.name === selectedCategory)).map(category => (
              <div key={category.name}>
                <h2 className="text-3xl font-bold text-white mb-8">{category.name}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-8">
                  {filteredProducts.filter(p => p.category === category.name).map((product, index) => (
                    <div 
                      key={product.id} 
                      className="relative group cursor-pointer animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-blue-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                      <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-all duration-500 transform group-hover:-translate-y-4 group-hover:scale-105">
                        
                        {/* Product Image */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 aspect-square">
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10">
                            <div className="text-center space-y-2">
                              <div className="text-6xl mb-2">{product.images[0]}</div>
                              <div className="text-white/40 text-xs">Product Image</div>
                            </div>
                          </div>
                          
                          {/* Overlay Effects */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          
                          {/* Badges */}
                          <div className="absolute top-4 left-4 flex flex-col space-y-2">
                            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                              {product.category}
                            </span>
                            {product.bestseller && (
                              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1">
                                <Star className="w-3 h-3" />
                                <span>Bestseller</span>
                              </span>
                            )}
                          </div>

                          {/* Quick Action Button - REMOVED */}
                        </div>
                        
                        {/* Product Info */}
                        <div className="p-4 sm:p-6">
                          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-500">
                            {product.name}
                          </h3>
                          

                          




                          {/* Action Button */}
                          <Link to={`/product/${product.id}`} className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-3 rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden group/btn block text-center">
                            <span className="relative z-10 flex items-center justify-center space-x-2">
                              <Eye className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-500" />
                              <span>View</span>
                              <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* No Results State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mx-auto mb-8 flex items-center justify-center">
                <Search className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">No products found</h3>
              <p className="text-gray-400 text-lg mb-8">Try adjusting your search or filter criteria</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Products');
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105"
              >
                View All Products
              </button>
            </div>
          )}

          {/* Results Count */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-16 text-gray-400">
              Showing {filteredProducts.length} of {allProducts.length} products
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GalaxyProductsPage;
