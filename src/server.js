import dotenv from 'dotenv';
import app from './app.js';

// Carrega as variáveis do .env
dotenv.config();

// Lê a porta do .env ou usa 3000 como padrão
const PORT = process.env.PORT || 3000;

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(
    `🔐 JWT_SECRET carregado: ${
      process.env.JWT_SECRET ? '✅ OK' : '❌ Faltando'
    }`
  );
});
