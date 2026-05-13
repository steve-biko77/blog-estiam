import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getArticle, updateArticle } from '../lib/api.js'
import ArticleForm from '../components/ArticleForm.jsx'
import './ArticlePage.css'

export default function EditArticle() {
  const { id } = useParams()
  const { token, user } = useAuth()
  const navigate = useNavigate()

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getArticle(id)
      .then((a) => {
        // Client-side author guard (server also enforces this)
        if (user && a.authorId !== user.id) {
          navigate('/')
          return
        }
        setArticle(a)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id, user, navigate])

  async function handleSubmit(data) {
    setSaving(true)
    try {
      await updateArticle(token, id, data)
      navigate(`/article/${id}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="page-loader">
        <span className="spinner spinner--dark" />
      </div>
    )
  }

  return (
    <div className="page--md">
      <div className="article-page-header">
        <button className="btn btn--ghost btn--sm" onClick={() => navigate(`/article/${id}`)}>
          ← Annuler
        </button>
        <h1>Modifier l'article</h1>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {article && (
        <div className="article-page-card">
          <ArticleForm
            initialData={article}
            onSubmit={handleSubmit}
            loading={saving}
            submitLabel="Enregistrer les modifications"
          />
        </div>
      )}
    </div>
  )
}
