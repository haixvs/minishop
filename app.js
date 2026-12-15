import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Chào mừng đến với MiniShop</h1>');
});

app.listen(PORT, () => {
  console.log(`MiniShop chạy tại http://localhost:${PORT}`);
});
