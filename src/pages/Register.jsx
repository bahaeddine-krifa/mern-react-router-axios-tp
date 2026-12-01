import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password
      });

      setSuccess(response.data.message);

      setTimeout(() => {
        navigate('/login');
      }, 1200);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Une erreur est survenue lors de l’inscription.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="register-page"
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
        style={{
          width: '100%',
          maxWidth: '450px',
          background: '#ffffff',
          padding: '35px',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.07)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '55px',
              height: '55px',
              margin: '0 auto 15px',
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
            Créer un compte
          </h1>

          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Rejoignez le portail étudiant Polytech
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '17px'
          }}
        >
          <div>
            <label
              htmlFor="name"
              style={{
                display: 'block',
                marginBottom: '7px',
                fontWeight: '600',
                color: '#334155'
              }}
            >
              Nom complet
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom complet"
              autoComplete="name"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              style={{
                display: 'block',
                marginBottom: '7px',
                fontWeight: '600',
                color: '#334155'
              }}
            >
              Adresse email
            </label>

            <input
              id="register-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemple@email.com"
              autoComplete="email"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              style={{
                display: 'block',
                marginBottom: '7px',
                fontWeight: '600',
                color: '#334155'
              }}
            >
              Mot de passe
            </label>

            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 caractères"
              autoComplete="new-password"
              minLength={6}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              style={{
                display: 'block',
                marginBottom: '7px',
                fontWeight: '600',
                color: '#334155'
              }}
            >
              Confirmer le mot de passe
            </label>

            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirmez votre mot de passe"
              autoComplete="new-password"
              required
              style={inputStyle}
            />
          </div>

          {error && (
            <p
              role="alert"
              style={{
                padding: '11px',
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

          {success && (
            <p
              role="status"
              style={{
                padding: '11px',
                borderRadius: '8px',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                color: '#15803d',
                fontSize: '0.9rem',
                margin: 0
              }}
            >
              {success} Redirection vers la connexion...
            </p>
          )}

          <button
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
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Création du compte...' : 'Créer mon compte'}
          </button>
        </form>

        <p
          style={{
            textAlign: 'center',
            marginTop: '23px',
            color: '#64748b',
            fontSize: '0.9rem'
          }}
        >
          Vous avez déjà un compte ?{' '}
          <Link
            to="/login"
            style={{
              color: '#2563eb',
              fontWeight: '600',
              textDecoration: 'none'
            }}
          >
            Se connecter
          </Link>
        </p>

        <p
          style={{
            textAlign: 'center',
            marginTop: '20px',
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

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '13px 14px',
  borderRadius: '9px',
  border: '1px solid #cbd5e1',
  background: '#f8fafc',
  fontSize: '0.95rem',
  outline: 'none'
};

export default Register;
