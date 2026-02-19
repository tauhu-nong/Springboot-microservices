import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const HomePage = () => {
  const { isAuthenticated, user, login, logout } = useAuth();

  const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f8f9fa' },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    logo: { fontSize: '24px', fontWeight: 'bold', color: '#007bff' },
    nav: { display: 'flex', gap: '20px', alignItems: 'center' },
    navLink: { textDecoration: 'none', color: '#333', fontWeight: '500' },
    authButtons: { display: 'flex', gap: '10px' },
    btnLogin: {
      padding: '8px 20px',
      backgroundColor: 'transparent',
      border: '2px solid #007bff',
      color: '#007bff',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '500',
    },
    btnRegister: {
      padding: '8px 20px',
      backgroundColor: '#007bff',
      border: '2px solid #007bff',
      color: '#fff',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '500',
    },
    btnLogout: {
      padding: '8px 20px',
      backgroundColor: '#dc3545',
      border: 'none',
      color: '#fff',
      borderRadius: '5px',
      cursor: 'pointer',
    },
    hero: {
      textAlign: 'center',
      padding: '80px 20px',
      background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
      color: '#fff',
    },
    heroTitle: { fontSize: '48px', marginBottom: '20px' },
    heroSubtitle: { fontSize: '20px', marginBottom: '30px', opacity: 0.9 },
    heroBtn: {
      padding: '15px 40px',
      fontSize: '18px',
      backgroundColor: '#fff',
      color: '#007bff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    features: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      padding: '60px 30px',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    featureCard: {
      backgroundColor: '#fff',
      padding: '30px',
      borderRadius: '10px',
      textAlign: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },
    featureIcon: { fontSize: '50px', marginBottom: '15px' },
    featureTitle: { fontSize: '20px', fontWeight: 'bold', marginBottom: '10px' },
    userInfo: { display: 'flex', alignItems: 'center', gap: '15px' },
    avatar: {
      width: '35px',
      height: '35px',
      borderRadius: '50%',
      backgroundColor: '#007bff',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
    },
  };

  const handleRegister = () => {
    // Keycloak registration
    window.location.href = `${process.env.REACT_APP_KEYCLOAK_URL}/realms/${process.env.REACT_APP_KEYCLOAK_REALM}/protocol/openid-connect/registrations?client_id=${process.env.REACT_APP_KEYCLOAK_CLIENT_ID}&redirect_uri=${encodeURIComponent(window.location.origin)}&response_type=code&scope=openid`;
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>🛒 MyShop</div>
        <nav style={styles.nav}>
          <Link to="/" style={styles.navLink}>Trang chủ</Link>
          <Link to="/products" style={styles.navLink}>Sản phẩm</Link>
          {isAuthenticated && (
            <>
              <Link to="/orders" style={styles.navLink}>Đơn hàng</Link>
              <Link to="/admin/products" style={styles.navLink}>Quản lý</Link>
            </>
          )}
        </nav>
        <div style={styles.authButtons}>
          {isAuthenticated ? (
            <div style={styles.userInfo}>
              <div style={styles.avatar}>
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span>Xin chào, {user?.username}</span>
              <button style={styles.btnLogout} onClick={logout}>
                Đăng xuất
              </button>
            </div>
          ) : (
            <>
              <button style={styles.btnLogin} onClick={login}>
                Đăng nhập
              </button>
              <button style={styles.btnRegister} onClick={handleRegister}>
                Đăng ký
              </button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Chào mừng đến MyShop</h1>
        <p style={styles.heroSubtitle}>
          Khám phá hàng ngàn sản phẩm chất lượng với giá tốt nhất
        </p>
        <Link to="/products">
          <button style={styles.heroBtn}>Mua sắm ngay</button>
        </Link>
      </section>

      {/* Features */}
      <section style={styles.features}>
        <div style={styles.featureCard}>
          <div style={styles.featureIcon}>🚚</div>
          <h3 style={styles.featureTitle}>Giao hàng nhanh</h3>
          <p>Miễn phí vận chuyển cho đơn hàng trên 500k</p>
        </div>
        <div style={styles.featureCard}>
          <div style={styles.featureIcon}>💯</div>
          <h3 style={styles.featureTitle}>Chất lượng đảm bảo</h3>
          <p>Sản phẩm chính hãng, đổi trả trong 30 ngày</p>
        </div>
        <div style={styles.featureCard}>
          <div style={styles.featureIcon}>🔒</div>
          <h3 style={styles.featureTitle}>Thanh toán an toàn</h3>
          <p>Bảo mật thông tin với công nghệ mã hóa hiện đại</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
