import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getMyArticles } from '../lib/api.js'
import ArticleCard from '../components/ArticleCard.jsx'
import './Home.css'
import './MyArticles.css'

export default function MyArticles() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMyArticles(token)
      .then(setArticles)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [token])

  return (
    <div className="page">
      <header className="page-header">
        <div className="tags-row">
          <span className="badge">Mes publications</span>
        </div>
        <h1>Mes articles</h1>
        <p>Gérez vos publications et créez de nouveaux contenus.</p>
      </header>

      <div className="my-articles-toolbar">
        <button className="btn btn--teal" onClick={() => navigate('/create')}>
          + Écrire un article
        </button>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {loading ? (
        <div className="page-loader">
          <span className="spinner spinner--dark" />
        </div>
      ) : articles.length === 0 ? (
        <div className="empty-state">
          <h3>Vous n'avez pas encore publié d'article</h3>
          <p>Commencez à écrire dès maintenant !</p>
          <button className="btn btn--primary" onClick={() => navigate('/create')}>
            Écrire mon premier article
          </button>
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
