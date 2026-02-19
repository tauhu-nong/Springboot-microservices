import React, { useEffect, useRef } from 'react';
import { useAuth } from '../auth/AuthProvider';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, login, keycloak } = useAuth();
  const loginAttempted = useRef(false);

  useEffect(() => {
    // Chỉ redirect nếu keycloak đã init xong và user chưa authenticated
    if (!isLoading && !isAuthenticated && !loginAttempted.current) {
      // Double check với keycloak object
      if (!keycloak.authenticated) {
        loginAttempted.current = true;
        login();
      }
    }
  }, [isLoading, isAuthenticated, login, keycloak]);

  if (isLoading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Redirecting to login...</div>;
  }

  // Reset flag khi authenticated thành công
  loginAttempted.current = false;
  
  return children;
};

export default ProtectedRoute;
