import React, { useState, useEffect } from 'react';
import orderApi from '../api/orderApi';
import { useAuth } from '../auth/AuthProvider';

const OrderPage = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Không redirect - chỉ fetch nếu authenticated
    if (!isLoading && isAuthenticated) {
      fetchOrders();
    }
  }, [isLoading, isAuthenticated]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderApi.getAll();
      setOrders(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch orders');
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please login to view orders</div>;
  }

  const styles = {
    container: { padding: '20px', maxWidth: '1000px', margin: '0 auto' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { backgroundColor: '#333', color: '#fff', padding: '12px', textAlign: 'left' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    error: { color: '#dc3545', marginBottom: '10px' },
    status: { padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' },
    statusPending: { backgroundColor: '#ffc107', color: '#000' },
    statusCompleted: { backgroundColor: '#28a745', color: '#fff' },
    statusCancelled: { backgroundColor: '#dc3545', color: '#fff' },
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return { ...styles.status, ...styles.statusCompleted };
      case 'cancelled':
        return { ...styles.status, ...styles.statusCancelled };
      default:
        return { ...styles.status, ...styles.statusPending };
    }
  };

  return (
    <div style={styles.container}>
      <h1>My Orders</h1>

      {error && <div style={styles.error}>{error}</div>}

      {orders.length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Order ID</th>
              <th style={styles.th}>Product ID</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Total Price</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td style={styles.td}>{order.id}</td>
                <td style={styles.td}>{order.productId}</td>
                <td style={styles.td}>{order.quantity}</td>
                <td style={styles.td}>${order.totalPrice?.toFixed(2)}</td>
                <td style={styles.td}>
                  <span style={getStatusStyle(order.status)}>
                    {order.status || 'PENDING'}
                  </span>
                </td>
                <td style={styles.td}>
                  {order.createdAt ? new Date(order.createdAt).toLocaleString() : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: 'center', marginTop: '40px' }}>No orders found.</p>
      )}
    </div>
  );
};

export default OrderPage;
