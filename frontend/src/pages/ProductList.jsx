import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productApi from '../api/productApi';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productApi.getAll();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Không thể tải sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) {
      try {
        await productApi.delete(id);
        setProducts(products.filter((p) => p.id !== id));
      } catch (err) {
        setError('Không thể xóa sản phẩm');
      }
    }
  };

  const styles = {
    container: { padding: '20px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden' },
    th: { backgroundColor: '#007bff', color: '#fff', padding: '15px', textAlign: 'left' },
    td: { padding: '15px', borderBottom: '1px solid #eee', verticalAlign: 'middle' },
    btn: { padding: '6px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' },
    btnAdd: { padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    btnEdit: { backgroundColor: '#ffc107', color: '#000' },
    btnDelete: { backgroundColor: '#dc3545', color: '#fff' },
    error: { color: '#dc3545', marginBottom: '15px' },
    productImage: { width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px', backgroundColor: '#f0f0f0' },
    noImage: { width: '60px', height: '60px', backgroundColor: '#e9ecef', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' },
  };

  if (loading) return <div style={styles.container}>Đang tải...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Quản lý sản phẩm</h1>
        <button style={styles.btnAdd} onClick={() => navigate('/admin/products/new')}>
          + Thêm sản phẩm
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Hình ảnh</th>
            <th style={styles.th}>Tên sản phẩm</th>
            <th style={styles.th}>Mô tả</th>
            <th style={styles.th}>Giá</th>
            <th style={styles.th}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={styles.td}>
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} style={styles.productImage} />
                ) : (
                  <div style={styles.noImage}>📦</div>
                )}
              </td>
              <td style={styles.td}>{product.name}</td>
              <td style={styles.td}>{product.description || '-'}</td>
              <td style={styles.td}>{product.price?.toLocaleString('vi-VN')}đ</td>
              <td style={styles.td}>
                <button style={{ ...styles.btn, ...styles.btnEdit }} onClick={() => navigate(`/admin/products/edit/${product.id}`)}>
                  Sửa
                </button>
                <button style={{ ...styles.btn, ...styles.btnDelete }} onClick={() => handleDelete(product.id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && <p style={{ textAlign: 'center', marginTop: '30px' }}>Chưa có sản phẩm nào.</p>}
    </div>
  );
};

export default ProductList;
