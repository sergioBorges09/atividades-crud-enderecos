const express = require('express');
const app = express();
const sequelize = require('./db');
const enderecosRoutes = require('./routes/enderecosRoutes');
const Endereco = require('./models/Endereco');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/enderecos', enderecosRoutes);

// Sincroniza modelos e inicia servidor
sequelize.sync().then(() => {
  app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
});
