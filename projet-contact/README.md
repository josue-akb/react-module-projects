# Projet Contact

Application web de carnet de contacts développée avec **React**, **Vite**, **Express** et **Node.js**.

## Description

`projet-contact` permet de gérer une liste de contacts.  
L’utilisateur peut ajouter, afficher, modifier et supprimer des contacts avec un formulaire simple.

Le projet contient une partie **frontend** en React et une petite API **backend** avec Express.

## Fonctionnalités

- Afficher la liste des contacts.
- Ajouter un nouveau contact.
- Modifier un contact existant.
- Supprimer un contact.
- Afficher un message lorsqu’il n’y a aucun contact.
- Communiquer avec une API locale Express sur `http://localhost:3001`.

## Structure du projet

```txt
projet-contact/
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx
│   │   ├── ContactItem.jsx
│   │   └── ContactList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── server.js
├── package.json
├── vite.config.js
└── README.md
```

## Fichiers principaux

- `src/App.jsx` : composant principal qui charge les contacts et gère l’ajout, la modification et la suppression.
- `src/components/ContactForm.jsx` : formulaire pour ajouter ou modifier un contact.
- `src/components/ContactList.jsx` : affiche la liste des contacts.
- `src/components/ContactItem.jsx` : affiche les informations d’un contact avec les boutons modifier et supprimer.
- `server.js` : serveur Express qui fournit les routes API pour les contacts.
- `src/App.css` et `src/index.css` : styles de l’application.

## API

Le serveur Express utilise les routes suivantes :

```txt
GET    /contacts       Récupérer tous les contacts
POST   /contacts       Ajouter un contact
PUT    /contacts/:id   Modifier un contact
DELETE /contacts/:id   Supprimer un contact
```

## Installation

Installer les dépendances :

```bash
npm install
```

## Lancement du serveur

Lancer l’API Express :

```bash
node server.js
```

Le serveur démarre sur :

```txt
http://localhost:3001
```

## Lancement de l’application

Dans un autre terminal, lancer le frontend React :

```bash
npm run dev
```

## Technologies utilisées

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express
- CORS
