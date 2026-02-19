const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// ============================================
// TES INFOS TELEGRAM (déjà configurées)
// ============================================
const TOKEN = "7637260577:AAGLUGNyVhxABg9KxP1cR_NzkmR3oW7sI1Y";
const CHAT_ID = "817562582";

// ============================================
// TEST DU SERVEUR
// ============================================
app.get("/", (req, res) => {
  res.json({ 
    success: true, 
    message: "✅ Serveur AFRICASH actif",
    telegram: "Bot connecté"
  });
});

// ============================================
// TEST TELEGRAM
// ============================================
app.get("/test-telegram", async (req, res) => {
  try {
    await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: "✅ Test réussi ! Serveur connecté à Telegram"
    });
    res.json({ success: true, message: "Message test envoyé !" });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

// ============================================
// RECEPTION DES RETRAITS (LIÉ À TON HTML)
// ============================================
app.post("/retrait", async (req, res) => {
  const { email, phone, amount, username } = req.body;

  try {
    // Message qui arrivera sur TON téléphone Telegram
    const message = `
🚨 NOUVELLE DEMANDE DE RETRAIT
━━━━━━━━━━━━━━━━━━━━━
👤 Utilisateur: ${username || 'Non renseigné'}
📧 Email: ${email}
📱 Téléphone: ${phone}
💰 Montant: ${amount} FCFA
━━━━━━━━━━━━━━━━━━━━━
⏰ ${new Date().toLocaleString('fr-FR')}
    `;

    await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: message
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

// ============================================
// DÉMARRAGE
// ============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur port ${PORT}`);
});
