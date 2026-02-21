const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// --- KONFIGURASI CORS
const corsOptions = {
  origin: ['http://localhost:8100', 'http://localhost:8101'], // Izinkan kedua port
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

// --- DATA DUMMY (ARRAY) ---
let inventarisToko = [
  { id: 1, nama_barang: 'Telor 1 KG', harga: 23000 },
  { id: 2, nama_barang: 'Gooday 1 Renceng', harga: 28000 },
  { id: 3, nama_barang: 'Tolak Angin isi 12', harga: 33000 }
];

// Melihat semua barang ---
app.get('/api/barang', (req, res) => {
  try {
    console.log('📤 GET /api/barang - Mengirim data barang');
    res.status(200).json(inventarisToko);
  } catch (error) {
    console.error('Error GET:', error);
    res.status(500).json({ pesan: 'Gagal mengambil data' });
  }
});

// --- Menambah barang baru ---
app.post('/api/barang', (req, res) => {
  try {
    const dataBaru = req.body;
    
    // Validasi input
    if (!dataBaru.nama_barang || !dataBaru.harga) {
      return res.status(400).json({ 
        pesan: 'Nama barang dan harga harus diisi!' 
      });
    }

    // Validasi harga harus nomer
    if (isNaN(dataBaru.harga)) {
      return res.status(400).json({ 
        pesan: 'Harga harus berupa angka!' 
      });
    }

    // Buat ID unik
    dataBaru.id = Date.now() + Math.floor(Math.random() * 1000);
    dataBaru.harga = Number(dataBaru.harga);
    
    inventarisToko.push(dataBaru);
    
    console.log('📥 POST /api/barang - Data baru:', dataBaru);
    
    //pemberitahuan berhasil
    res.status(201).json({ 
      pesan: 'Barang berhasil ditambahkan!', 
      data: dataBaru 
    });
    
    //pemberitahuan jika error
  } catch (error) {
    console.error('Error POST:', error);
    res.status(500).json({ pesan: 'Gagal menambah data' });
  }
});

// --- ENDPOINT TEST (untuk cek koneksi) ---
app.get('/test', (req, res) => {
  res.json({ 
    pesan: 'Server berjalan dengan baik',
    timestamp: new Date().toISOString(),
    total_barang: inventarisToko.length
  });
});

// --- JALANKAN SERVER ---
app.listen(PORT, () => {
  console.log(`
  =================================
  🚀 SERVER INVENTARIS TOKO BERJALAN!
  📍 Port: http://localhost:${PORT}
  📦 GET:  http://localhost:${PORT}/api/barang
  📦 POST: http://localhost:${PORT}/api/barang
  🔍 TEST: http://localhost:${PORT}/test
  🔒 CORS: http://localhost:8100 dan http://localhost:8101
  =================================
  `);
});