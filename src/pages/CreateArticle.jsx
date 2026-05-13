import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { createArticle } from '../lib/api.js'
import ArticleForm from '../components/ArticleForm.jsx'
import './ArticlePage.css'

export default function CreateArticle() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(data) {
    setLoading(true)
    try {
      const article = await createArticle(token, data)
      navigate(`/article/${article.id}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page--md">
      <div className="article-page-header">
        <button className="btn btn--ghost btn--sm" onClick={() => navigate(-1)}>
          ← Retour
        </button>
        <h1>Nouvel article</h1>
        <p>Partagez vos idées avec la communauté.</p>
      </div>

      <div className="article-page-card">
        <ArticleForm onSubmit={handleSubmit} loading={loading} submitLabel="Publier l'article" />
      </div>
    </div>
  )
}
