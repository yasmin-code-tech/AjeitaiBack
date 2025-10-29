import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rota de teste
app.get('/', (req, res) => {
  res.send('🚀 Servidor funcionando perfeitamente!');
});

export default app;
