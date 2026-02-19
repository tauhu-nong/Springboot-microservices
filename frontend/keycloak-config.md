# Keycloak Configuration Guide

## Realm Setup

1. Create a new realm: `microservice-realm`

## Client Configuration

1. Create a new client with the following settings:
   - **Client ID**: `frontend-client`
   - **Client Protocol**: `openid-connect`
   - **Access Type**: `public`
   - **Standard Flow Enabled**: `ON`
   - **Direct Access Grants Enabled**: `OFF`
   - **Valid Redirect URIs**: `http://localhost:3000/*`
   - **Web Origins**: `http://localhost:3000`

## Client Scopes

Ensure the following scopes are assigned to the client:
- `openid`
- `profile`
- `email`

## Users

Create test users in the realm with the following:
- Username
- Email
- Password (set as non-temporary)

## Backend Service Configuration

For your Spring Boot services, configure them to validate tokens from Keycloak:

```yaml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: http://localhost:8081/realms/microservice-realm
          jwk-set-uri: http://localhost:8081/realms/microservice-realm/protocol/openid-connect/certs
```

## Token Claims

The JWT token will include:
- `sub`: User ID (use this as userId in your services)
- `preferred_username`: Username
- `email`: User email

## Logout URL

```
http://localhost:8081/realms/microservice-realm/protocol/openid-connect/logout?redirect_uri=http://localhost:3000
```
