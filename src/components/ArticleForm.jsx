import { useState } from 'react'
import './ArticleForm.css'

export default function ArticleForm({
  initialData = {},
  onSubmit,
  loading = false,
  submitLabel = 'Publier',
}) {
  const [title, setTitle] = useState(initialData.title || '')
  const [content, setContent] = useState(initialData.content || '')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return setError('Le titre est requis.')
    if (title.trim().length < 5) return setError('Le titre doit faire au moins 5 caractères.')
    if (!content.trim()) return setError('Le contenu est requis.')
    if (content.trim().length < 20) return setError('Le contenu doit faire au moins 20 caractères.')
    setError('')
    try {
      await onSubmit({ title: title.trim(), content: content.trim() })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="article-form" onSubmit={handleSubmit} noValidate>
      {error && <div className="alert alert--error">{error}</div>}

      <div className="form-group">
        <label htmlFor="article-title">Titre de l'article</label>
        <input
          id="article-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Un titre accrocheur…"
          disabled={loading}
          autoFocus
        />
      </div>

      <div className="form-group">
        <label htmlFor="article-content">Contenu</label>
        <textarea
          id="article-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Rédigez votre article ici…"
          disabled={loading}
          rows={14}
        />
      </div>

      <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
        {loading ? <span className="spinner" /> : submitLabel}
      </button>
    </form>
  )
}
