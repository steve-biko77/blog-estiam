import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getArticle, deleteArticle } from '../lib/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import './ArticleDetail.css'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function ArticleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, token } = useAuth()

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    getArticle(id)
      .then(setArticle)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const isAuthor = user && article && user.id === article.authorId

  async function handleDelete() {
    if (!window.confirm('Supprimer cet article définitivement ?')) return
    setDeleting(true)
    try {
      await deleteArticle(token, id)
      navigate('/')
    } catch (e) {
      setError(e.message)
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="page-loader">
        <span className="spinner spinner--dark" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <div className="alert alert--error">{error}</div>
        <button className="btn btn--ghost btn--sm" onClick={() => navigate('/')}>← Retour</button>
      </div>
    )
  }

  return (
    <div className="page">
      <button className="btn btn--ghost btn--sm back-btn" onClick={() => navigate(-1)}>
        ← Retour
      </button>

      <article className="article-detail">
        <header className="article-detail__header">
          <span className="badge">Article</span>
          <h1 className="article-detail__title">{article.title}</h1>
          <div className="article-detail__meta">
            <span className="meta-chip">✍️ {article.author}</span>
            <span className="meta-chip">📅 {formatDate(article.createdAt)}</span>
          </div>

          {isAuthor && (
            <div className="article-detail__actions">
              <button
                className="btn btn--ghost btn--sm"
                onClick={() => navigate(`/edit/${article.id}`)}
              >
                ✏️ Modifier
              </button>
              <button
                className="btn btn--danger btn--sm"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <span className="spinner spinner--dark" style={{ width: 14, height: 14 }} />
                ) : (
                  '🗑 Supprimer'
                )}
              </button>
            </div>
          )}
        </header>

        <div className="article-detail__body">{article.content}</div>
      </article>
    </div>
  )
}
