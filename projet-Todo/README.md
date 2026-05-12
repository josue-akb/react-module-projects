# Projet Todo

Application web de liste de tâches développée avec **React** et **Vite**.

## Description

`projet-Todo` permet de gérer une liste de tâches simple : ajouter une tâche, la marquer comme terminée, puis la supprimer si besoin.

## Fonctionnalités

- Ajouter une nouvelle tâche depuis un formulaire.
- Afficher toutes les tâches créées.
- Marquer une tâche comme terminée.
- Supprimer une tâche.
- Afficher un message lorsqu’il n’y a aucune tâche.

## Structure du projet

```txt
projet-Todo/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Fichiers principaux

- `src/App.jsx` : composant principal qui gère l’état des tâches.
- `src/components/TodoForm.jsx` : formulaire pour ajouter une tâche.
- `src/components/TodoList.jsx` : affiche la liste des tâches.
- `src/components/TodoItem.jsx` : affiche une tâche avec les actions terminer et supprimer.
- `src/App.css` et `src/index.css` : styles de l’application.

## Installation

Installer les dépendances :

```bash
npm install
```

## Lancement

Lancer le projet en mode développement :

```bash
npm run dev
```

## Technologies utilisées

- React
- Vite
- JavaScript
- CSS
