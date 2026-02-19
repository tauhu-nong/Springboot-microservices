import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'demo-realm',
  clientId: 'frontend-client',
});

// Track initialization state
let initPromise = null;

export const initKeycloak = () => {
  if (initPromise) {
    return initPromise;
  }

  initPromise = keycloak.init({
    onLoad: 'check-sso',
    checkLoginIframe: false,
    pkceMethod: 'S256',
  });

  return initPromise;
};

export default keycloak;
