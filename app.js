import express from 'express';
import path from 'node:path';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Chào mừng đến với MiniShop</h1>');
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(import.meta.dirname, 'public', 'about.html'));
});

app.get('/status', (req, res) => {
  res.status(200).json({ app: 'MiniShop', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`MiniShop chạy tại http://localhost:${PORT}`);
});
