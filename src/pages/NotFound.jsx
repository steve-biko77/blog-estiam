import { useNavigate } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="not-found">
      <div className="not-found__code">404</div>
      <h2>Page introuvable</h2>
      <p>Cette page n'existe pas ou a été déplacée.</p>
      <button className="btn btn--primary" onClick={() => navigate('/')}>
        ← Retour à l'accueil
      </button>
    </div>
  )
}
