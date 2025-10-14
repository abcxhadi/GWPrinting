import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  MessageCircle, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Star,
  Phone,
  Mail,
  Clock,
  Shield,
  Zap,
  Globe,
  Eye,
  Package,
  Users,
  Award,
  Sparkles
} from 'lucide-react';

import Navbar from '../components/Navbar';

import { categories } from '../data/categories';

const GalaxyWorldHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentProductSlide, setCurrentProductSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const nextSlide = () => {
    setCurrentProductSlide((prev) => (prev === featuredProducts.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentProductSlide((prev) => (prev === 0 ? featuredProducts.length - 1 : prev - 1));
  };

  // Featured Products for Carousel
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Business Cards",
      description: "Professional business cards with premium finishes",
      type: "quote",
      consultation: true,
      icon: "💼",
      category: "Business Essentials"
    },
    {
      id: 2,
      name: "Custom Banners",
      description: "Large format banners for events and advertising",
      type: "quote",
      consultation: true,
      icon: "🎯",
      category: "Event & Display Solutions"
    },
    {
      id: 3,
      name: "Corporate Brochures",
      description: "High-quality tri-fold and bi-fold brochures",
      type: "quote",
      consultation: true,
      icon: "📑",
      category: "Marketing & Advertising"
    },
    {
      id: 4,
      name: "Custom Packaging",
      description: "Branded packaging solutions for your products",
      type: "quote",
      consultation: true,
      icon: "📦",
      category: "Packaging Solutions"
    },
    {
      id: 5,
      name: "Restaurant Menus",
      description: "Durable and attractive menu designs",
      type: "quote",
      consultation: true,
      icon: "🍽️",
      category: "Restaurant & Hospitality"
    },
    {
      id: 6,
      name: "Corporate Gifts",
      description: "Branded tech items and promotional products",
      type: "quote",
      consultation: true,
      icon: "🎁",
      category: "Corporate Gifts & Swag"
    }
  ];

// Trust indicators
const trustIndicators = [
  { number: "15+", label: "Years Experience", icon: Award },
  { number: "50K+", label: "Projects Completed", icon: Package },
  { number: "99.8%", label: "Quality Score", icon: Shield },
];

return (
  <div className="bg-gradient-to-br from-[#10002B] to-[#2c003e] text-white font-sans relative min-h-screen overflow-hidden">
    {/* Navigation */}
    <Navbar>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/30">
              🌌
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Galaxy World Printing Services
              </h1>
              <p className="text-xs text-gray-400 font-medium">Professional Printing Solutions</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <a href="/products" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
              All Products
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#get-quote" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group flex items-center space-x-2">
              <MessageCircle className="w-4 h-4" />
              <span>Get Quote</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
              Contact Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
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
            {['All Products', 'Get Quote', 'Contact Us'].map((item) => (
              <a key={item} href={item === 'All Products' ? '/products' : `#${item.toLowerCase().replace(' ', '-')}`} className="block text-gray-300 hover:text-white font-medium transition-colors py-2">
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </Navbar>

    {/* Hero Section */}
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center space-y-12">
          <div className="space-y-8">
            <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-purple-400 mr-2" />
              <span className="text-sm font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Professional Printing Solutions
              </span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Galaxy World
              </span>
              <br />
              <span className="text-white">Printing Services</span>
            </h1>
            
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light">
              Professional printing solutions with personalized quotes for premium services.
            </p>
          </div>
          
          {/* Dual Path Explanation */}
          <div className="grid md:grid-cols-1 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-blue-400/50 transition-all duration-500 group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">GET QUOTE</h3>
              <p className="text-gray-300 text-lg mb-6">Premium products requiring consultation for personalized solutions</p>
              <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>



    {/* Trust & Quality Indicators */}
    <section className="py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-blue-900/30 backdrop-blur-sm"></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {trustIndicators.map((indicator, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="mb-3 flex justify-center">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg shadow-purple-500/30">
                  <indicator.icon className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="text-3xl lg:text-4xl font-black text-white mb-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {indicator.number}
              </div>
              <div className="text-gray-300 text-xs lg:text-sm font-medium group-hover:text-white transition-colors duration-300">
                {indicator.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Category Navigation Section */}
    <section id="products" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-8">
            Our Complete{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Product Range
            </span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <a 
              key={category.name} 
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 group cursor-pointer"
            >
              <div className="text-center space-y-4">
                <div className="text-4xl mb-4">{/* Icon can be added here if available in categories.ts */}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-500">
                  {category.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {category.subcategories.join(', ')}
                </p>
                
                <button className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-2 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:scale-105 text-sm">
                  View Products
                </button>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>

      {/* Featured Products Carousel */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Products & Services
              </span>
            </h2>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="text-center space-y-6">
                <div className="text-6xl mb-4">{featuredProducts[currentProductSlide].icon}</div>
                <h3 className="text-3xl font-bold text-white">
                  {featuredProducts[currentProductSlide].name}
                </h3>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                  {featuredProducts[currentProductSlide].description}
                </p>
                
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className={`px-4 py-2 rounded-full text-sm font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30`}>
                    💬 GET QUOTE
                  </div>
                  <div className="text-gray-400 text-sm">
                    {featuredProducts[currentProductSlide].category}
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                    <>
                      <div className="text-lg font-bold text-blue-400">
                        Consultation Required
                      </div>
                      <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
                        Get Quote
                      </button>
                    </>
                </div>
              </div>
            </div>
            
            {/* Navigation arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Dots indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {featuredProducts.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentProductSlide === index 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  onClick={() => setCurrentProductSlide(index)}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section id="contact" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8">
              Need Help or{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Have Questions?
              </span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                icon: Phone,
                title: "Phone Support",
                content: "+1 (555) 123-4567",
                subtitle: "Mon-Fri 8AM-6PM EST",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: MessageCircle,
                title: "WhatsApp",
                content: "Quick Chat",
                subtitle: "Instant responses",
                color: "from-green-600 to-green-500"
              },
              {
                icon: Mail,
                title: "Email Support",
                content: "support@galaxyworld.com",
                subtitle: "Response within 2 hours",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Clock,
                title: "Business Hours",
                content: "Mon-Fri 8AM-6PM",
                subtitle: "EST Time Zone",
                color: "from-purple-500 to-pink-500"
              }
            ].map((contact, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 group text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${contact.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                  <contact.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-500">
                  {contact.title}
                </h3>
                <p className="text-gray-300 text-lg mb-2">
                  {contact.content}
                </p>
                <p className="text-gray-500 text-sm">
                  {contact.subtitle}
                </p>
              </div>
            ))}
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 text-center max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl mx-auto flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Expert Consultation Available</h3>
              <p className="text-gray-300 text-lg">
                Our experts are ready to help with custom projects. Free consultation for all GET QUOTE products with professional guidance for your printing needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
                  Schedule Consultation
                </button>
                <button className="bg-white/10 border border-white/30 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  View Quote Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight">
              Ready to Start
              <br />
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent animate-pulse">
                Your Project?
              </span>
            </h2>
            <p className="text-2xl lg:text-3xl text-purple-100 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Choose our personalized consultation for premium solutions.
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
            <button className="group relative bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white px-16 py-8 rounded-3xl font-black text-2xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-700 transform hover:scale-110 hover:-translate-y-4 overflow-hidden">
              <span className="relative z-10 flex items-center space-x-4">
                <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform duration-500" />
                <span>Get Custom Quote</span>
                <ArrowRight className="w-8 h-8 group-hover:translate-x-4 transition-transform duration-500" />
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-3xl blur opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
            </button>
          </div>
          
          <div className="mt-16 flex items-center justify-center space-x-12 text-lg text-purple-200 flex-wrap gap-4">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="group-hover:text-white transition-colors">Quality Guarantee</span>
            </div>
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="group-hover:text-white transition-colors">Fast Turnaround</span>
            </div>
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="group-hover:text-white transition-colors">Expert Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-purple-500/30">
                  🌌
                </div>
                <div>
                  <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    Galaxy World Printing Services
                  </h3>
                  <p className="text-gray-400 font-medium">Professional Printing Solutions</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-lg max-w-lg">
                Your trusted partner for professional printing services. From business essentials to custom projects, we deliver quality results with personalized service.
              </p>
              <div className="flex space-x-4">
                {['FB', 'TW', 'IG', 'LI'].map((social) => (
                  <div 
                    key={social}
                    className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center cursor-pointer hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
                  >
                    <span className="text-white font-bold text-xs">{social}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                {categories.slice(0, 4).map((category) => (
                  <li key={category.id}>
                    <a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white mb-6">Services</h4>
              <ul className="space-y-4 text-gray-400">
                {[
                  '💬 Get Quote',
                  'Order Tracking',
                  'Quote Status',
                  'Contact Support'
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-2 transform inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-lg">
              &copy; 2024 Galaxy World Printing Services. Professional printing solutions for your business needs.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              <span>💬 Get Quote • ⚡ Fast Turnaround • 🛡️ Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GalaxyWorldHomepage;
