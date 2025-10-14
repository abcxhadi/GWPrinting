import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { ChevronLeft, ChevronRight, Upload, Send, X, CheckCircle, Sparkles, Menu } from 'lucide-react';
import { allProducts } from '../data/products';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = allProducts.find(p => p.id === parseInt(id || ''));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [designFile, setDesignFile] = useState(null);
  const [otherEdits, setOtherEdits] = useState('');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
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

  const nextImage = () => {
    setCurrentImageIndex(prevIndex => (prevIndex + 1) % (product?.images.length || 1));
  };

  const prevImage = () => {
    setCurrentImageIndex(prevIndex => (prevIndex - 1 + (product?.images.length || 1)) % (product?.images.length || 1));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      localStorage.setItem(`design_file_${product?.id}`, file.name);
      setDesignFile(file);
    }
  };

  useEffect(() => {
    const savedEdits = localStorage.getItem(`other_edits_${product?.id}`);
    if (savedEdits) {
      setOtherEdits(savedEdits);
    }
  }, [product?.id]);

  const handleOtherEditsChange = (e) => {
    setOtherEdits(e.target.value);
    localStorage.setItem(`other_edits_${product?.id}`, e.target.value);
  };

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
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
              <Link to="/products" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-all duration-300 group">
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Back to Products</span>
              </Link>
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="/products" className="text-white font-medium relative">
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

        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 p-6">
            <div className="space-y-4">
              {['Home', 'Products', 'Design Studio', 'About'].map((item) => (
                <a key={item} href={item === 'Products' ? '/products' : '#'} className="block text-gray-300 hover:text-white font-medium transition-colors py-2">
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
      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Slider */}
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden flex items-center justify-center">
                <div className="text-8xl">{product.images[currentImageIndex]}</div>
              </div>
              <button onClick={prevImage} className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextImage} className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Product Info and Customization */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">{product.name}</h1>
              <p className="text-xl text-gray-300 mb-8">{product.description}</p>

              <div className="space-y-6">
                {/* Upload Design */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Upload Your Design</h3>
                  <div className="relative">
                    <input type="file" id="file-upload" className="absolute w-0 h-0 opacity-0" onChange={handleFileUpload} />
                    <label htmlFor="file-upload" className="w-full bg-white/10 backdrop-blur-xl text-white py-4 px-6 rounded-2xl font-bold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-3 cursor-pointer">
                      <Upload size={20} />
                      <span>{designFile ? designFile.name : 'Choose a file'}</span>
                    </label>
                  </div>
                </div>

                {/* Other Edits */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Other Edits or Instructions</h3>
                  <textarea
                    value={otherEdits}
                    onChange={handleOtherEditsChange}
                    placeholder="e.g., change the color of the text, add a logo to the sleeve, etc."
                    className="w-full bg-white/10 backdrop-blur-xl text-white py-4 px-6 rounded-2xl font-bold placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 min-h-[120px]"
                  ></textarea>
                </div>

                {/* Order for Quote Button */}
                <button
                  onClick={() => setShowQuoteModal(true)}
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 transform hover:scale-105"
                >
                  Order for Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showQuoteModal && (
        <QuoteModal
          product={product}
          designFile={designFile}
          otherEdits={otherEdits}
          onClose={() => setShowQuoteModal(false)}
        />
      )}
    </div>
  );
};

const QuoteModal = ({ product, designFile, otherEdits, onClose }) => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    user_type: 'individual',
    first_name: '',
    last_name: '',
    organization_name: '',
    phone_country_code: '',
    phone_number: '',
    email: '',
    delivery_location: '',
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (formData.user_type === 'individual') {
      if (!formData.first_name) newErrors.first_name = 'First name is required';
      if (!formData.last_name) newErrors.last_name = 'Last name is required';
    } else {
      if (!formData.organization_name) newErrors.organization_name = 'Organization name is required';
    }
    if (!formData.phone_country_code) newErrors.phone_country_code = 'Country code is required';
    if (!/^[0-9]+$/.test(formData.phone_country_code)) newErrors.phone_country_code = 'Invalid country code';
    if (!formData.phone_number) newErrors.phone_number = 'Phone number is required';
    if (!/^[0-9]+$/.test(formData.phone_number)) newErrors.phone_number = 'Invalid phone number';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.delivery_location) newErrors.delivery_location = 'Delivery location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const templateParams = {
      product_name: product.name,
      design_file_name: designFile ? designFile.name : 'No file uploaded',
      other_edits: otherEdits,
      ...formData,
    };

    // Replace with your EmailJS service ID, template ID, and user ID
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_USER_ID')
      .then((result) => {
          console.log(result.text);
          setIsSubmitting(false);
          setIsSubmitted(true);
          // Clear local storage after successful submission
          localStorage.removeItem(`design_file_${product.id}`);
          localStorage.removeItem(`other_edits_${product.id}`);
      }, (error) => {
          console.log(error.text);
          setIsSubmitting(false);
          alert('Failed to send the quote request. Please try again.');
      });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Request a Quote</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12">
              <CheckCircle size={64} className="mx-auto text-green-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Quote Request Sent!</h3>
              <p className="text-gray-300">We will get back to you shortly with a quote.</p>
            </div>
          ) : (
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <p className="text-gray-300">The pricing will be informed through a quote sent to you once the order is placed.</p>
              
              <div>
                <label className="font-bold">I am a/an:</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="user_type" value="individual" checked={formData.user_type === 'individual'} onChange={handleInputChange} className="form-radio" />
                    Individual
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="user_type" value="organization" checked={formData.user_type === 'organization'} onChange={handleInputChange} className="form-radio" />
                    Organization
                  </label>
                </div>
              </div>

              {formData.user_type === 'individual' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField label="First Name" name="first_name" value={formData.first_name} onChange={handleInputChange} error={errors.first_name} />
                  <InputField label="Last Name" name="last_name" value={formData.last_name} onChange={handleInputChange} error={errors.last_name} />
                </div>
              ) : (
                <InputField label="Organization Name" name="organization_name" value={formData.organization_name} onChange={handleInputChange} error={errors.organization_name} />
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <InputField label="Country Code" name="phone_country_code" value={formData.phone_country_code} onChange={handleInputChange} error={errors.phone_country_code} placeholder="+1" />
                </div>
                <div className="md:col-span-2">
                  <InputField label="Phone Number" name="phone_number" value={formData.phone_number} onChange={handleInputChange} error={errors.phone_number} />
                </div>
              </div>
              
              <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} error={errors.email} />
              <InputField label="Delivery Location" name="delivery_location" value={formData.delivery_location} onChange={handleInputChange} error={errors.delivery_location} />

              <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-green-500/40 transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-2">
                {isSubmitting ? 'Sending...' : 'Send Quote Request'}
                <Send size={20} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, name, type = 'text', value, onChange, error, placeholder }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-bold text-white mb-2">{label}</label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-white/10 backdrop-blur-xl text-white py-3 px-4 rounded-lg font-medium placeholder-white/50 focus:outline-none focus:ring-2 transition-all duration-300 ${error ? 'ring-red-500' : 'focus:ring-purple-500'}`}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

export default ProductDetailPage;