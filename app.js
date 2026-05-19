const express = require('express');
const { Pool } = require('pg');
const app = express();

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'sisfodik',
  user: 'postgres',
  password: 'rosyidgans'
});

app.get('/', (req, res) => {
  res.send('ini express coy');
});

app.get('/api/karyawan', async (req, res) => {
  const result = await pool.query('SELECT * FROM karyawan');
  res.json(result.rows);
});

// post - tambah karyawan
app.use (express.json ());
app.post ('/api/karyawan', async (req, res) => {
  const {nama, posisi} = req.body; 
  const result = await pool.query (
    'INSERT INTO karyawan (nama, posisi) VALUES ($1, $2) RETURNING *', [nama, posisi]
  );
  res.json (result.rows [0]);
});

// put
app.put ('/api/karyawan/:id', async (req, res)=> {
  const {id} = req.params ;
  const {nama, posisi} = req.body ;
  const result = await pool.query(
    'UPDATE karyawan SET nama=$1, posisi=$2 WHERE id=$3 RETURNING *',
    [nama, posisi, id]
  );
  res.json (result.rows [0])
});

//delete
app.delete ('/api/karyawan/:id', async (req,res) => {
  const {id} = req.params;
  await pool.query ('DELETE FROM karyawan WHERE id=$1', [id]);
  res.json ({message: 'karyawan berhasil dihapus'});
});
  
  app.listen(3000, () => {
    console.log('jalan di host 3000');
  });