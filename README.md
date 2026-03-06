# Seasonal Fruits (Full-Stack Demo)

Full-stack application:

- **Backend**: Node.js + TypeScript + Express
- **Frontend**: React + TypeScript (Vite)
- **Feature**: Select a month → fetch and display seasonal fruits (with images)

## Prerequisites

- Node.js \(18+ recommended\)
- npm

## Install

From the repo root:

```bash
npm install
```

## Run locally (dev)

From the repo root:

```bash
npm run dev
```

This starts:

- **Backend**: `http://localhost:4000`
- **Frontend**: `http://localhost:5173` (or 5174 if 5173 is in use)

If the frontend shows a CORS error when loading fruits, stop `npm run dev` (Ctrl+C) and run it again so the backend restarts with the correct CORS config.

## Backend API

- **Fruits by month**
  - `GET /fruits?month=March`
  - `month` accepts:
    - Full month name (case-insensitive), e.g. `march`
    - Number 1–12, e.g. `3`
    - Prefix, e.g. `sep`

Example:

```bash
curl "http://localhost:4000/fruits?month=July"
```

- **Fruit image (SVG)**
  - `GET /images/:fruitId.svg`

Example:

```bash
open "http://localhost:4000/images/strawberry.svg"
```

## Frontend configuration

By default, the frontend calls the backend at `http://localhost:4000`.

To override, create `frontend/.env`:

```bash
VITE_API_BASE=http://localhost:4000
```

## Production build

```bash
npm run build
```

Then:

- Backend:

```bash
npm -w backend run start
```

- Frontend (preview):

```bash
npm -w frontend run preview
```

# Fruits de saison

Application Node.js (Express) + React pour afficher les **fruits de saison** mois par mois.  
Sélectionnez un mois dans le menu déroulant : un appel API récupère les fruits du mois avec une image.

## Prérequis

- **Node.js** 18+ (recommandé : 20 LTS)
- **npm** (fourni avec Node.js)

## Démarrer l’application en local

### 1. Installer les dépendances

À la racine du projet (`demo/`) :

```bash
# Backend (API)
cd server && npm install && cd ..

# Frontend (React)
cd client && npm install && cd ..
```

### 2. Lancer le backend

Dans un premier terminal :

```bash
cd server
npm start
```

L’API tourne sur **http://localhost:3001**.

### 3. Lancer le frontend

Dans un second terminal :

```bash
cd client
npm run dev
```

L’interface React est disponible sur **http://localhost:5173**.

### 4. Utilisation

1. Ouvrir **http://localhost:5173** dans le navigateur.
2. Choisir un **mois** dans le menu déroulant.
3. Les fruits de saison du mois s’affichent avec leur image (appel API automatique).

## Structure du projet

```
demo/
├── server/                 # API Express
│   ├── data/
│   │   └── fruitsByMonth.js   # Données fruits par mois
│   ├── index.js               # Serveur + routes API
│   └── package.json
├── client/                 # Frontend React (Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## API

- **GET** `/api/months`  
  Liste des mois (value, label) pour le dropdown.

- **GET** `/api/fruits/:month`  
  Fruits du mois (1–12). Réponse :  
  `{ month, monthLabel, fruits: [{ name, image }, ...] }`.

## Scripts utiles

| Dossier  | Commande      | Description              |
|----------|---------------|--------------------------|
| `server` | `npm start`   | Démarre l’API Express    |
| `server` | `npm run dev` | API avec rechargement    |
| `client` | `npm run dev` | Dev React (Vite)         |
| `client` | `npm run build` | Build de production   |
