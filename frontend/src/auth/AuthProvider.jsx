import React, { createContext, useContext, useState, useEffect } from "react";
import keycloak, { initKeycloak } from "./keycloak";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    initKeycloak()
      .then((authenticated) => {
        console.log("Keycloak authenticated:", authenticated);
        setIsAuthenticated(authenticated);
        if (authenticated) {
          setUser({
            id: keycloak.tokenParsed?.sub,
            username: keycloak.tokenParsed?.preferred_username,
            email: keycloak.tokenParsed?.email,
          });

          keycloak.onTokenExpired = () => {
            keycloak.updateToken(30).catch(() => {
              console.error("Token refresh failed");
            });
          };
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Keycloak init error:", err);
        setIsLoading(false);
      });
  }, []);

  const login = () => keycloak.login();
  const logout = () => keycloak.logout();
  const getToken = () => keycloak.token;

  return (
    <AuthContext.Provider value={{
      keycloak,
      isAuthenticated,
      isLoading,
      user,
      login,
      logout,
      getToken,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
