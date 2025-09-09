const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const Product = require('./models/Product');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', require('./routes/products'));

// health
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;

async function start(){
  try {
    await sequelize.authenticate();
    console.log('DB ok');
    // sincroniza modelo com DB (em produção, usar migrations)
    await sequelize.sync({ alter: true }); // alter: true só para dev
    app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`));
  } catch (err) {
    console.error('Erro ao conectar DB:', err);
  }
}

start();
