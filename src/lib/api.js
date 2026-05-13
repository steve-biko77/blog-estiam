/**
 * API Layer — Mini Blog
 * ─────────────────────────────────────────────────────────────────────────────
 * Pour connecter au vrai backend Node.js, remplacez le contenu de chaque
 * fonction par un fetch() vers votre endpoint. Exemple :
 *
 *   export async function login(email, password) {
 *     const res = await fetch(`${BASE_URL}/auth/login`, {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify({ email, password }),
 *     })
 *     if (!res.ok) {
 *       const err = await res.json()
 *       throw new Error(err.message || 'Erreur serveur')
 *     }
 *     return res.json() // { token, user }
 *   }
 *
 * L'URL de base peut être mise dans un fichier .env :
 *   VITE_API_URL=http://localhost:3000/api
 * ─────────────────────────────────────────────────────────────────────────────
 */

// const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// ─── DONNÉES MOCK ─────────────────────────────────────────────────────────────

let _users = [
  { id: 1, email: 'alice@demo.com', password: 'password123', name: 'Alice Martin' },
  { id: 2, email: 'bob@demo.com', password: 'password123', name: 'Bob Dupont' },
]

let _articles = [
  {
    id: 1,
    authorId: 1,
    title: "L'avenir du développement web en 2025",
    content:
      "Le développement web continue d'évoluer à une vitesse incroyable. Les frameworks modernes comme React, Vue et Svelte redéfinissent la façon dont nous construisons des interfaces. L'avènement des Server Components, de l'edge computing et des LLMs intégrés ouvrent des possibilités infinies pour les développeurs d'aujourd'hui.\n\nLa tendance majeure est à la performance et à l'expérience développeur. Des outils comme Vite, Bun et Turbo rendent le workflow quotidien beaucoup plus fluide. L'intégration de TypeScript est devenue quasi-universelle, et pour cause : la sécurité du typage statique prévient des dizaines de bugs en production.",
    createdAt: '2025-01-15T10:30:00Z',
  },
  {
    id: 2,
    authorId: 2,
    title: "JWT vs Sessions : choisir sa stratégie d'auth",
    content:
      "L'authentification est l'un des sujets les plus critiques dans le développement backend. Deux grandes approches s'affrontent : les tokens JWT (JSON Web Tokens) et les sessions côté serveur. Chacune a ses avantages et ses compromis.\n\nLes JWT sont sans état (stateless), ce qui les rend parfaits pour les architectures distribuées et les microservices. En revanche, il est impossible de les révoquer avant leur expiration sans infrastructure supplémentaire. Les sessions serveur sont plus simples à invalider mais nécessitent un stockage centralisé.",
    createdAt: '2025-01-20T14:00:00Z',
  },
  {
    id: 3,
    authorId: 1,
    title: 'React Router v6 : guide complet',
    content:
      "React Router v6 a introduit une API radicalement simplifiée par rapport aux versions précédentes. Les nested routes, les layouts partagés et les loaders/actions changent profondément la manière de structurer une application.\n\nAvec le composant <Outlet />, il devient trivial de partager des layouts entre plusieurs pages. Les routes protégées peuvent être implémentées proprement via un composant wrapper qui redirige vers /login si l'utilisateur n'est pas authentifié.",
    createdAt: '2025-02-03T09:15:00Z',
  },
]

let _nextUserId = 3
let _nextArticleId = 4

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

function getAuthorName(authorId) {
  return _users.find((u) => u.id === authorId)?.name || 'Inconnu'
}

function decodeToken(token) {
  try {
    return JSON.parse(atob(token))
  } catch {
    throw new Error('Token invalide.')
  }
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

export async function register(email, password) {
  await delay()
  if (_users.find((u) => u.email === email)) {
    throw new Error('Cet email est déjà utilisé.')
  }
  const name = email.split('@')[0]
  const user = { id: _nextUserId++, email, password, name }
  _users.push(user)
  const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }))
  return { token, user: { id: user.id, email: user.email, name: user.name } }
}

export async function login(email, password) {
  await delay()
  const user = _users.find((u) => u.email === email && u.password === password)
  if (!user) throw new Error('Email ou mot de passe incorrect.')
  const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }))
  return { token, user: { id: user.id, email: user.email, name: user.name } }
}

export async function getMe(token) {
  await delay(80)
  const { userId } = decodeToken(token)
  const user = _users.find((u) => u.id === userId)
  if (!user) throw new Error('Utilisateur introuvable.')
  return { id: user.id, email: user.email, name: user.name }
}

// ─── ARTICLES ─────────────────────────────────────────────────────────────────

export async function getArticles() {
  await delay()
  return _articles
    .map((a) => ({ ...a, author: getAuthorName(a.authorId) }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export async function getArticle(id) {
  await delay()
  const a = _articles.find((a) => a.id === Number(id))
  if (!a) throw new Error('Article introuvable.')
  return { ...a, author: getAuthorName(a.authorId) }
}

export async function createArticle(token, { title, content }) {
  await delay()
  const { userId } = decodeToken(token)
  const article = {
    id: _nextArticleId++,
    authorId: userId,
    title,
    content,
    createdAt: new Date().toISOString(),
  }
  _articles.push(article)
  return article
}

export async function updateArticle(token, id, { title, content }) {
  await delay()
  const { userId } = decodeToken(token)
  const idx = _articles.findIndex((a) => a.id === Number(id))
  if (idx === -1) throw new Error('Article introuvable.')
  if (_articles[idx].authorId !== userId) throw new Error('Non autorisé.')
  _articles[idx] = { ..._articles[idx], title, content }
  return _articles[idx]
}

export async function deleteArticle(token, id) {
  await delay()
  const { userId } = decodeToken(token)
  const idx = _articles.findIndex((a) => a.id === Number(id))
  if (idx === -1) throw new Error('Article introuvable.')
  if (_articles[idx].authorId !== userId) throw new Error('Non autorisé.')
  _articles.splice(idx, 1)
}

export async function getMyArticles(token) {
  await delay()
  const { userId } = decodeToken(token)
  return _articles
    .filter((a) => a.authorId === userId)
    .map((a) => ({ ...a, author: getAuthorName(a.authorId) }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}
