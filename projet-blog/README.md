# Projet Blog

Mini blog avec espace membre développé avec **React**, **Vite**, **React Router**, **Node.js** et **Express**.

## Description

`projet-blog` est une application web multi-pages permettant à un utilisateur de s’inscrire, se connecter, consulter des articles, créer ses propres articles, les modifier et les supprimer.

Certaines pages sont protégées : seuls les utilisateurs connectés peuvent créer un article, modifier leurs articles ou accéder à la page “Mes articles”.

## Fonctionnalités

- Inscription avec email et mot de passe.
- Connexion avec génération d’un token JWT.
- Stockage du token dans le `localStorage`.
- Déconnexion.
- Redirection vers `/login` si un utilisateur non connecté tente d’accéder à une page protégée.
- Liste publique de tous les articles sur la page d’accueil.
- Page de détail pour chaque article.
- Création d’article réservée aux utilisateurs connectés.
- Modification et suppression d’un article uniquement par son auteur.
- Barre de navigation dynamique selon l’état de connexion.
- Page 404 pour les routes inexistantes.

## Structure du projet

```txt
projet-blog/
├── backend/
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── ArticleCard.jsx
│   │   ├── ArticleForm.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── lib/
│   │   └── api.js
│   ├── pages/
│   │   ├── ArticleDetail.jsx
│   │   ├── CreateArticle.jsx
│   │   ├── EditArticle.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyArticles.jsx
│   │   ├── NotFound.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Backend

Le backend Express utilise les routes suivantes :

```txt
POST   /register      Inscription
POST   /login         Connexion
GET    /articles      Récupérer tous les articles
GET    /articles/:id  Récupérer un article
POST   /articles      Créer un article
PUT    /articles/:id  Modifier un article
DELETE /articles/:id  Supprimer un article
```

Les routes de création, modification et suppression sont protégées par un token JWT.

## Installation

Installer les dépendances du frontend :

```bash
npm install
```

Installer les dépendances du backend :

```bash
cd backend
npm install
```

## Lancement

Lancer le backend :

```bash
cd backend
node server.js
```

Le serveur démarre sur :

```txt
http://localhost:3002
```

Lancer le frontend dans un autre terminal :

```bash
npm run dev
```

L’application démarre généralement sur :

```txt
http://localhost:5173
```

## Technologies utilisées

- React
- Vite
- React Router
- JavaScript
- CSS
- Node.js
- Express
- JWT
- bcryptjs
- CORS
