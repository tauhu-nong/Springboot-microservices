import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import productApi from '../api/productApi';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditMode) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productApi.getById(id);
      setFormData({
        name: response.data.name || '',
        description: response.data.description || '',
        price: response.data.price?.toString() || '',
        imageUrl: response.data.imageUrl || '',
      });
    } catch (err) {
      setError('Không thể tải sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        imageUrl: formData.imageUrl,
      };

      if (isEditMode) {
        await productApi.update(id, productData);
      } else {
        await productApi.create(productData);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(`Không thể ${isEditMode ? 'cập nhật' : 'tạo'} sản phẩm`);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '600px', margin: '0 auto' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: '#fff', padding: '30px', borderRadius: '8px' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
    label: { fontWeight: '600' },
    input: { padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' },
    textarea: { padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px', minHeight: '100px', resize: 'vertical' },
    buttonGroup: { display: 'flex', gap: '10px' },
    btn: { padding: '12px 24px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
    btnSubmit: { backgroundColor: '#28a745', color: '#fff' },
    btnCancel: { backgroundColor: '#6c757d', color: '#fff' },
    error: { color: '#dc3545', marginBottom: '15px' },
    imagePreview: { width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '5px', marginTop: '10px' },
  };

  if (loading && isEditMode) return <div style={styles.container}>Đang tải...</div>;

  return (
    <div style={styles.container}>
      <h1>{isEditMode ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h1>

      {error && <div style={styles.error}>{error}</div>}

      <form style={styles.form} onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Tên sản phẩm *</label>
          <input style={styles.input} type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Mô tả</label>
          <textarea style={styles.textarea} name="description" value={formData.description} onChange={handleChange} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Giá (VNĐ) *</label>
          <input style={styles.input} type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="1000" required />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>URL hình ảnh</label>
          <input style={styles.input} type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" />
          {formData.imageUrl && (
            <img src={formData.imageUrl} alt="Preview" style={styles.imagePreview} onError={(e) => e.target.style.display = 'none'} />
          )}
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={{ ...styles.btn, ...styles.btnSubmit }} disabled={loading}>
            {loading ? 'Đang lưu...' : isEditMode ? 'Cập nhật' : 'Tạo mới'}
          </button>
          <button type="button" style={{ ...styles.btn, ...styles.btnCancel }} onClick={() => navigate('/admin/products')}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
