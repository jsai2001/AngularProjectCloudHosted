const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

app.get('/api/hi',(req,res)=>{
  res.json({message: 'Hi from the backend!'});
});

app.get('/api/great',(req,res)=>{
  res.json({message: 'Great!! from the backend!'});
});

app.get('/', (req, res) => {
  res.send('Backend root working!');
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
