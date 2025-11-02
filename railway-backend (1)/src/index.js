require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const apiRoutes = require('./routes');
const PORT = process.env.PORT || 3001;

app.use(express.json());
const FRONTEND = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: FRONTEND, credentials: true }));

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Railway backend running' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
