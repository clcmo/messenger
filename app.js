const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const messageRoutes = require('./routes/messageRoutes');
require('./db/config');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: 'API do Messenger funcionando!',
    endpoints: {
      'GET /api/messages': 'Buscar todas as mensagens',
      'POST /api/messages': 'Criar nova mensagem'
    }
  });
});

app.use('/api/messages', messageRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
