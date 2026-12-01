import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { loginSuccess } from '../redux/authSlice.js';
import { Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', {
        email,
        password
      });

      dispatch(loginSuccess({
        token: res.data.token,
        user: res.data.user
      }));

      navigate('/articles');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Une erreur est survenue lors de la connexion.'
      );
    } finally {
      setLoading(false);
    }
  };

  
return (
  <div
    className="login-page"
    style={{
      minHeight: '75vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '30px 20px',
      background: '#f8fafc'
    }}
  >
    <div
      className="login-container"
      style={{
        width: '100%',
        maxWidth: '430px',
        background: '#ffffff',
        padding: '40px 35px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.07)'
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div
          style={{
            width: '55px',
            height: '55px',
            margin: '0 auto 16px',
            borderRadius: '14px',
            background: '#eff6ff',
            color: '#2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '25px',
            fontWeight: 'bold'
          }}
        >
          A
        </div>

        <h1
          style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#0f172a',
            marginBottom: '8px'
          }}
        >
          Bienvenue !
        </h1>

        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
          Connectez-vous à votre espace étudiant
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              fontSize: '0.9rem',
              color: '#334155'
            }}
          >
            Adresse email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            required
            autoComplete="email"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '13px 14px',
              borderRadius: '9px',
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              fontSize: '0.9rem',
              color: '#334155'
            }}
          >
            Mot de passe
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Votre mot de passe"
            required
            autoComplete="current-password"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '13px 14px',
              borderRadius: '9px',
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Error */}
        {error && (
          <p
            className="error-message"
            role="alert"
            style={{
              padding: '11px 13px',
              borderRadius: '8px',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              fontSize: '0.9rem',
              margin: 0
            }}
          >
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          className="btn-primary"
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            border: 'none',
            borderRadius: '9px',
            background: loading ? '#93c5fd' : '#2563eb',
            color: '#ffffff',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s ease'
          }}
        >
          {loading ? 'Connexion en cours...' : 'Se connecter →'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', color: '#64748b' }}>
        Vous n'avez pas encore de compte ?{' '}
        <Link
            to="/register"
            style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}
        >
            Créer un compte
        </Link>
      </p>

      <p
        style={{
          textAlign: 'center',
          marginTop: '25px',
          marginBottom: 0,
          color: '#94a3b8',
          fontSize: '0.82rem'
        }}
      >
        Portail étudiant — Polytech Sousse
      </p>
    </div>
  </div>
);

}

export default Login;
