require('dotenv').config();
const User = require('./models/userSchema');
const userRoutes = require('./routes/userRoutes');
const categorieRoutes = require('./routes/categorieRoutes');
const transactionRoutes = require('./routes/transactionsRoutes');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');   


const app = express();
const PORT = process.env.PORT || 2500;
const MONGO_URI = process.env.MONGODB_URL;


app.use(cors());
app.use(express.json());


const connexion = async () => {
  try {
    await
      mongoose.connect(MONGO_URI)
    console.log('Connecté à la base de données Budget sur MongoDB');
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  }
  catch (erreur) {
    console.error('Impossible de se connecter à MongoDB :', erreur.message);
  };
}
app.use("/api", userRoutes);
app.use("/api", transactionRoutes);
app.use("/api", categorieRoutes);
connexion();



