import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GalaxyWorldHomepage from './pages/GalaxyWorldHomepage';
import GalaxyProductPage from './pages/GalaxyProductPage';
import GalaxyProductsPage from './pages/GalaxyProductsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GalaxyWorldHomepage />} />
        <Route path="/products" element={<GalaxyProductsPage />} />
        <Route path="/product/:id" element={<GalaxyProductPage />} />
      </Routes>
    </Router>
  );
}

export default App;
