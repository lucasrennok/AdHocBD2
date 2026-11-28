import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes';

// Express cria a API
const app = express();
app.use(cors());
app.use(express.json());

// Usa as rotas de 'routes.ts'
app.use(routes);

// Porta
const PORT = Number(process.env.PORT) || 3333;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
