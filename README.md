# NexShop – Frontend Angular (version locale)

Interface web de l'application de microservices **NexShop**, développée dans le cadre de mon PFE
(plateforme Kubernetes hybride avec supervision par IA/ML – AIOps).

> **Note :** ce dépôt correspond à la **version initiale du frontend, pour un développement en local**
> (`localhost`). La version finale, conteneurisée (Docker + nginx, HTTPS/PKCE) et déployée sur
> Kubernetes, se trouve dans le dépôt
> [`microservices-java-k8s-monitoring`](https://github.com/Mabrouka-Messaoudi/microservices-java-k8s-monitoring)
> (dossier `services/frontend`).

## Fonctionnalités

- Authentification via **Keycloak** (OpenID Connect, flux *Authorization Code*).
- Consultation de la liste des produits (page d'accueil).
- Passage de commande pour un produit (quantité saisie, informations utilisateur extraites du profil Keycloak).
- Création d'un produit (page `/add-product`).

## Architecture

```
Navigateur (Angular, http://localhost:4200)
        │  token Bearer (JWT)
        ▼
API Gateway (:9000) ──► Product Service   (MongoDB)
        │           ──► Order Service     (MySQL, Kafka)
        │           ──► Inventory Service (MySQL)
        ▼
Keycloak (:8181) – realm « spring-microservices-security-realm », client « angular-client »
```

Le code des services backend se trouve dans le dépôt
[`microservices-java-k8s-monitoring`](https://github.com/Mabrouka-Messaoudi/microservices-java-k8s-monitoring).

## Prérequis

- Node.js 18.19+ ou 20+ et npm
- Angular CLI 18 (`npm install -g @angular/cli@18`) – facultatif, `npx ng` suffit
- Backend démarré en local : API Gateway sur `http://localhost:9000` et Keycloak sur `http://localhost:8181`
  (realm `spring-microservices-security-realm`, client public `angular-client`)

## Installation et lancement

```bash
git clone https://github.com/Mabrouka-Messaoudi/microservices-angular.git
cd microservices-angular
npm install
npm start          # équivalent de « ng serve »
```

L'application est disponible sur <http://localhost:4200/> et se recharge automatiquement
à chaque modification du code.

## Configuration

Les URLs du backend ne sont plus écrites en dur dans le code. Elles sont définies dans :

| Fichier | Usage |
|---------|-------|
| `src/environments/environment.ts` | développement (`ng serve`, `ng build` en mode développement) |
| `src/environments/environment.prod.ts` | production (`ng build --configuration production`) |

Paramètres disponibles : `apiGatewayUrl`, `keycloakUrl`, `keycloakRealm`, `keycloakClientId`.

## Scripts npm

| Commande | Description |
|----------|-------------|
| `npm start` | serveur de développement |
| `npm run build` | compilation (sortie dans `dist/`) |
| `npm test` | tests unitaires (Karma / Jasmine) |

## Structure du projet

```
src/app/
├── config/        configuration OIDC (Keycloak)
├── interceptor/   ajout du token Bearer aux requêtes HTTP
├── model/         interfaces Product et Order
├── pages/         home-page, add-product
├── services/      product.service, order.service
└── shared/        header
src/environments/  URLs du backend selon l'environnement
```

## Technologies

Angular 18 (composants standalone) · TypeScript · Tailwind CSS · angular-auth-oidc-client · RxJS

<!--
## Captures d'écran
Ajouter ici les captures dans docs/screenshots/ puis les référencer :
![Page d'accueil](docs/screenshots/home.png)
![Ajout d'un produit](docs/screenshots/add-product.png)
-->
