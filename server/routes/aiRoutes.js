import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();

router.post('/draft', protect, async (req, res) => {
  const { titre } = req.body;

  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({
      message: 'Titre requis (3 caractères minimum).'
    });
  }

  try {
    const brouillon = await genererBrouillon(titre.trim());

    res.status(200).json({ brouillon });
  } catch (err) {
    console.error('Erreur Gemini draft:', err);

    res.status(502).json({
      message: 'Erreur lors de la génération Gemini.'
    });
  }
});

router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;

  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({
      message: 'Contenu trop court pour un résumé.'
    });
  }

  try {
    const synthese = await resumerArticle(
      titre || 'Article MERN',
      contenu.trim()
    );

    res.status(200).json(synthese);
  } catch (err) {
    console.error('Erreur Gemini summarize:', err);

    res.status(502).json({
      message: 'Erreur lors de la synthèse Gemini.'
    });
  }
});

export default router;
