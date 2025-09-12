import express from 'express';
import auth from './auth.js';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log('Chamando API');
  next();
});

app.get('/usuarios', (req, res) => {
  res.json([
    { id: 1, nome: 'Karen' },
    { id: 2, nome: 'Pedro' }
  ]);
});

app.post('/usuarios', auth, (req, res) => {
  res.status(201).send('Rota permitida');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
