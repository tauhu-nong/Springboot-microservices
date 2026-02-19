import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import productApi from '../api/productApi';
import orderApi from '../api/orderApi';
import { useAuth } from '../auth/AuthProvider';

const ProductListPublic = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productApi.getAll();
      setProducts(response.data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (product) => {
    if (!isAuthenticated) {
      login();
      return;
    }

    try {
      const orderData = {
        product: product.name,
        price: product.price,
        quantity: 1,
      };
      await orderApi.create(orderData);
      alert('Đặt hàng thành công!');
      navigate('/orders');
    } catch (err) {
      console.error('Order failed:', err);
      alert('Đặt hàng thất bại!');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#007bff',
      textDecoration: 'none',
    },
    content: {
      padding: '30px',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    title: {
      fontSize: '28px',
      marginBottom: '30px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '25px',
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    },
    cardImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      backgroundColor: '#e9ecef',
    },
    cardImagePlaceholder: {
      width: '100%',
      height: '200px',
      backgroundColor: '#e9ecef',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '60px',
    },
    cardBody: {
      padding: '20px',
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    cardDesc: {
      color: '#666',
      fontSize: '14px',
      marginBottom: '15px',
      minHeight: '40px',
    },
    cardPrice: {
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#28a745',
      marginBottom: '15px',
    },
    btnBuy: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '500',
    },
    backLink: {
      textDecoration: 'none',
      color: '#007bff',
      marginBottom: '20px',
      display: 'inline-block',
    },
  };

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Đang tải sản phẩm...</div>;
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <Link to="/" style={styles.logo}>🛒 MyShop</Link>
      </header>

      <div style={styles.content}>
        <Link to="/" style={styles.backLink}>← Về trang chủ</Link>
        <h1 style={styles.title}>Tất cả sản phẩm</h1>

        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} style={styles.cardImage} />
              ) : (
                <div style={styles.cardImagePlaceholder}>📦</div>
              )}
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{product.name}</h3>
                <p style={styles.cardDesc}>{product.description || 'Không có mô tả'}</p>
                <div style={styles.cardPrice}>
                  {product.price?.toLocaleString('vi-VN')}đ
                </div>
                <button style={styles.btnBuy} onClick={() => handleBuy(product)}>
                  {isAuthenticated ? 'Mua ngay' : 'Đăng nhập để mua'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p style={{ textAlign: 'center', marginTop: '50px' }}>Chưa có sản phẩm nào.</p>
        )}
      </div>
    </div>
  );
};

export default ProductListPublic;
