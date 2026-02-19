import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const Navbar = () => {
  const { user, logout } = useAuth();

  const styles = {
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 25px',
      backgroundColor: '#343a40',
      color: '#fff',
    },
    links: { display: 'flex', gap: '25px', alignItems: 'center' },
    link: { color: '#fff', textDecoration: 'none' },
    logo: { fontSize: '20px', fontWeight: 'bold', color: '#fff', textDecoration: 'none' },
    userSection: { display: 'flex', alignItems: 'center', gap: '15px' },
    button: {
      padding: '8px 16px',
      backgroundColor: '#dc3545',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.links}>
        <Link to="/" style={styles.logo}>🛒 MyShop</Link>
        <Link to="/admin/products" style={styles.link}>Sản phẩm</Link>
        <Link to="/orders" style={styles.link}>Đơn hàng</Link>
      </div>
      <div style={styles.userSection}>
        <span>👤 {user?.username || 'User'}</span>
        <button style={styles.button} onClick={logout}>Đăng xuất</button>
      </div>
    </nav>
  );
};

export default Navbar;
