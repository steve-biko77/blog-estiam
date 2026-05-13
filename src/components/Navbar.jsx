import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">
        <span className="navbar__brand-dot" />
        MiniBlog
      </Link>

      <div className="navbar__links">
        {user ? (
          <>
            <span className="navbar__user">👤 {user.name}</span>
            <Link to="/my-articles" className="navbar__link">
              Mes articles
            </Link>
            <Link to="/create" className="navbar__link navbar__link--teal">
              + Écrire
            </Link>
            <button className="navbar__link navbar__link--ghost" onClick={handleLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__link">
              Connexion
            </Link>
            <Link to="/register" className="navbar__link navbar__link--primary">
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
