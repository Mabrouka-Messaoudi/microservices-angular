// Environnement de développement local (ng serve).
// Les services backend tournent en local (Docker Compose / Spring Boot).
export const environment = {
  production: false,
  apiGatewayUrl: 'http://localhost:9000',
  keycloakUrl: 'http://localhost:8181',
  keycloakRealm: 'spring-microservices-security-realm',
  keycloakClientId: 'angular-client'
};
