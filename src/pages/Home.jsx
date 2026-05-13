import { useState, useEffect } from 'react'
import { getArticles } from '../lib/api.js'
import ArticleCard from '../components/ArticleCard.jsx'
import './Home.css'

export default function Home() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getArticles()
      .then(setArticles)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page">
      <header className="page-header">
        <div className="tags-row">
          <span className="badge">📝 Blog</span>
        </div>
        <h1>Tous les articles</h1>
        <p>Découvrez les publications de la communauté.</p>
      </header>

      {error && <div className="alert alert--error">{error}</div>}

      {loading ? (
        <div className="page-loader">
          <span className="spinner spinner--dark" />
        </div>
      ) : articles.length === 0 ? (
        <div className="empty-state">
          <h3>Aucun article pour l'instant</h3>
          <p>Soyez le premier à publier quelque chose !</p>
        </div>
      ) : (
        <div className="card-grid">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}
