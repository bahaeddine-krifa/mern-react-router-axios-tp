import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await api.get('/articles/' + id);
        setArticle(response.data);
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleResumer = async () => {
    try {
      setLoadingAI(true);

      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu
      });

      setSynthese(res.data);

    } catch (err) {
      console.error('Erreur lors du résumé Gemini:', err);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      alert("Erreur lors de la suppression de l'article.");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  if (!article) {
    return (
      <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '8px', color: '#b91c1c' }}>
        <h3>Chargement ou article #{id} non charge...</h3>
        <Link to="/articles" style={{ color: '#2563eb', display: 'inline-block', marginTop: '10px' }}>&larr; Retour au catalogue</Link>
      </div>
    );
  }

  
return (
  <article style={{
    background: 'white',
    padding: '28px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  }}>
    <span className="badge">{article.categorie}</span>

    <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>
      {article.titre}
    </h1>

    <p style={{ color: '#64748b', marginBottom: '20px' }}>
      Par <strong>{article.auteur}</strong> &bull; ID #{article.id}
    </p>

    <p style={{ lineHeight: 1.7, color: '#1e293b' }}>
      {article.contenu}
    </p>

    <div style={{
      marginTop: '24px',
      padding: '20px',
      background: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '10px'
    }}>
      <h3 style={{ color: '#166534', marginBottom: '12px' }}>
        ✨ Synthèse Express Gemini
      </h3>

      <button
        type="button"
        onClick={handleResumer}
        disabled={loadingAI}
        style={{
          background: '#16a34a',
          color: 'white',
          padding: '10px 16px',
          border: 'none',
          borderRadius: '6px',
          cursor: loadingAI ? 'not-allowed' : 'pointer'
        }}
      >
        {loadingAI
          ? 'Analyse en cours...'
          : 'Résumer en 3 points clés'}
      </button>

      {synthese && (
        <div style={{ marginTop: '16px' }}>
          <h4>Points essentiels :</h4>

          <ul>
            {synthese.points.map((pt, i) => (
              <li key={i} style={{ marginBottom: '8px' }}>
                {pt}
              </li>
            ))}
          </ul>

          <p>
            <strong>Temps de lecture estimé :</strong>{' '}
            {synthese.tempsLecture} minute(s)
          </p>
        </div>
      )}
    </div>

    <div style={{
      marginTop: '24px',
      paddingTop: '14px',
      borderTop: '1px solid #e2e8f0'
    }}>
      <Link
        to="/articles"
        style={{
          color: '#2563eb',
          fontWeight: '600',
          textDecoration: 'none'
        }}
      >
        &larr; Retour à la liste
      </Link>
    </div>

    {user && (
      <div style={{
        display: 'flex',
        gap: '10px',
        marginTop: '20px',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => navigate(`/articles/${id}/edit`)}
          style={{
            padding: '10px 18px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '7px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Modifier
        </button>

        <button
          onClick={handleDelete}
          style={{
            padding: '10px 18px',
            backgroundColor: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: '7px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Supprimer
        </button>
      </div>
    )}
  </article>
  );
}
