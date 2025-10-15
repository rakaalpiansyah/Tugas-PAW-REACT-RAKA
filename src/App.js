import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext'; 

// Import Halaman
import HomePage from './pages/public/HomePage';
import MenuPage from './pages/public/MenuPage';
import CartPage from './pages/public/CartPage'; 
import LoginPage from './pages/admin/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import PrivateRoute from './components/common/PrivateRoute';

function App() {
  return (
    <CartProvider> 
      <Router>
        <Routes>
          {/* Rute Publik */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={<CartPage />} /> 
          
          {/* Rute Admin */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            } 
          />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;