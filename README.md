# MiniBlog — Exercice ESTIAM React

Application React multi-pages : blog avec espace membre, authentification JWT, CRUD articles.

## Stack

- **React 18** via Vite
- **React Router v6** (BrowserRouter, Routes, Route, Navigate, useNavigate, useParams…)
- **CSS** custom (CSS variables, pas de framework UI)
- **API layer** prête à brancher sur un backend Node.js

## Structure

```
src/
├── App.jsx                  # Routes déclarées ici
├── main.jsx                 # Point d'entrée React
├── index.css                # Variables CSS globales + utilitaires
├── context/
│   └── AuthContext.jsx      # Contexte auth : user, token, login, register, logout
├── lib/
│   └── api.js               # Toute la logique API (mock → remplacer par fetch)
├── components/
│   ├── Navbar.jsx / .css    # Navigation dynamique selon état auth
│   ├── ProtectedRoute.jsx   # Redirection /login si non connecté
│   ├── ArticleCard.jsx / .css
│   └── ArticleForm.jsx / .css
└── pages/
    ├── Home.jsx             # / — liste publique
    ├── ArticleDetail.jsx    # /article/:id
    ├── Login.jsx            # /login
    ├── Register.jsx         # /register
    ├── CreateArticle.jsx    # /create (protégé)
    ├── EditArticle.jsx      # /edit/:id (protégé + auteur uniquement)
    ├── MyArticles.jsx       # /my-articles (protégé)
    └── NotFound.jsx         # * 404
```

## Démarrage

```bash
npm install
npm run dev
```

## Connecter le vrai backend Node.js

Ouvrez `src/lib/api.js`. Chaque fonction est documentée avec l'équivalent `fetch()` à utiliser.

1. Copiez `.env.example` en `.env`
2. Renseignez `VITE_API_URL=http://localhost:3000/api`
3. Remplacez chaque fonction mock par son équivalent `fetch`

## Comptes démo (mode mock)

| Email | Mot de passe |
|---|---|
| alice@demo.com | password123 |
| bob@demo.com | password123 |

## Routes

| Chemin | Accès | Description |
|---|---|---|
| `/` | Public | Liste de tous les articles |
| `/article/:id` | Public | Détail d'un article |
| `/login` | Public | Formulaire de connexion |
| `/register` | Public | Formulaire d'inscription |
| `/create` | Privé | Création d'un article |
| `/edit/:id` | Privé (auteur) | Modification |
| `/my-articles` | Privé | Articles de l'utilisateur connecté |
| `*` | Public | Page 404 |
