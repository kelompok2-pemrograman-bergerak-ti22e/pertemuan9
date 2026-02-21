const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('OK ROOT');
});

app.get('/api/barang', (req, res) => {
  res.json([
    { id: 1, nama: 'Tes Barang', harga: 10000 }
  ]);
});

app.listen(3000, () => {
  console.log('TEST SERVER JALAN PORT 3000');
});