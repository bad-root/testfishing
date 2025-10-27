// api/collect.js - API pour Vercel
export default async function handler(req, res) {
  // Autoriser les requêtes depuis n'importe où
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const data = req.body;
    
    // Informations sur le visiteur
    const clientInfo = {
      ip: req.headers['x-forwarded-for'] || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
      timestamp: new Date().toISOString(),
      referer: req.headers['referer'] || 'Direct'
    };

    // Combiner toutes les données
    const logEntry = {
      ...data,
      ...clientInfo,
      collectedAt: new Date().toLocaleString('fr-FR')
    };

    // 🔥 IMPORTANT : Affiche les données dans les logs Vercel
    console.log('🎣 DONNÉES COLLECTÉES:', JSON.stringify(logEntry, null, 2));

    // Réponse de succès
    return res.status(200).json({
      success: true,
      message: 'Authentification réussie',
      data: {
        id: 'log_' + Date.now(),
        timestamp: logEntry.timestamp
      }
    });

  } catch (error) {
    console.error('❌ Erreur:', error);
    return res.status(500).json({ 
      error: 'Erreur interne',
      details: error.message 
    });
  }
}