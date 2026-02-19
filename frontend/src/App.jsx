import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ProductListPublic from './pages/ProductListPublic';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import OrderPage from './pages/OrderPage';

// Layout cho trang admin (có Navbar)
const AdminLayout = ({ children }) => (
  <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
    <Navbar />
    <main style={{ padding: '20px' }}>{children}</main>
  </div>
);

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductListPublic />} />

      {/* Protected Routes */}
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <OrderPage />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <ProductList />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products/new"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <ProductForm />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products/edit/:id"
        element={
          <ProtectedRoute>
            <AdminLayout>
              <ProductForm />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
