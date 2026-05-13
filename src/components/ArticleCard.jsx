import { useNavigate } from 'react-router-dom'
import './ArticleCard.css'

function excerpt(text, maxLen = 130) {
  return text.length > maxLen ? text.slice(0, maxLen).trimEnd() + '…' : text
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function ArticleCard({ article }) {
  const navigate = useNavigate()

  return (
    <article
      className="article-card"
      onClick={() => navigate(`/article/${article.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/article/${article.id}`)}
      role="button"
      tabIndex={0}
      aria-label={`Lire l'article : ${article.title}`}
    >
      <h3 className="article-card__title">{article.title}</h3>
      <p className="article-card__excerpt">{excerpt(article.content)}</p>
      <footer className="article-card__meta">
        <span>{article.author}</span>
        <span className="article-card__dot" aria-hidden="true" />
        <span>{formatDate(article.createdAt)}</span>
      </footer>
    </article>
  )
}
