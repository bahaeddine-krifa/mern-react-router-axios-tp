import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice.js';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const linkStyle = ({ isActive }) => ({
    color: 'white',
    textDecoration: 'none',
    padding: '9px 13px',
    borderRadius: '7px',
    fontSize: '0.9rem',
    fontWeight: isActive ? '700' : '500',
    backgroundColor: isActive
      ? '#2563eb'
      : 'transparent',
    transition: 'background 0.2s ease'
  });

  return (
    <header
      style={{
        backgroundColor: '#1e3a8a',
        color: 'white',
        padding: '14px 20px',
        boxShadow: '0 3px 10px rgba(0,0,0,0.12)'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>
            Polytech Portal
          </h1>

          <p
            style={{
              fontSize: '0.8rem',
              color: '#93c5fd',
              margin: '4px 0 0'
            }}
          >
            MERN Stack — S8 Authentication
          </p>
        </div>

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <NavLink to="/" end style={linkStyle}>
            Accueil
          </NavLink>

          <NavLink to="/articles" style={linkStyle}>
            Articles
          </NavLink>

          <NavLink to="/nouveau" style={linkStyle}>
            + Publier
          </NavLink>

          {!user ? (
            <>
              <NavLink
                to="/login"
                style={({ isActive }) => ({
                  ...linkStyle({ isActive }),
                  backgroundColor: isActive ? '#2563eb' : '#ffffff',
                  color: '#1e3a8a',
                  fontWeight: '700'
                })}
              >
                Connexion
              </NavLink>

              <NavLink
                to="/register"
                style={({ isActive }) => ({
                  ...linkStyle({ isActive }),
                  backgroundColor: isActive ? '#2563eb' : '#3b82f6',
                  color: 'white',
                  fontWeight: '700'
                })}
              >
                Inscription
              </NavLink>
            </>
          ) : (
            <>
              <span
                style={{
                  color: '#dbeafe',
                  fontSize: '0.9rem',
                  padding: '8px'
                }}
              >
                Bonjour, <strong>{user.name}</strong>
              </span>

              <button
                onClick={handleLogout}
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  border: 'none',
                  padding: '9px 15px',
                  borderRadius: '7px',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Déconnexion
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}