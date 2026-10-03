// Environnement de production (ng build).
// Adapter ces URLs à votre déploiement avant de construire l'application.
export const environment = {
  production: true,
  apiGatewayUrl: 'http://localhost:9000',
  keycloakUrl: 'http://localhost:8181',
  keycloakRealm: 'spring-microservices-security-realm',
  keycloakClientId: 'angular-client'
};
