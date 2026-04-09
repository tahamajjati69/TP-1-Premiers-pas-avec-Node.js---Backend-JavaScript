require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

// Route principale pour servir l'interface
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API : Liste des utilisateurs
app.get('/api/users', (req, res) => {
  fs.readFile(path.join(__dirname, 'users.json'), 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: "Erreur lecture fichier" });
    res.json(JSON.parse(data));
  });
});

// API : Ajouter un utilisateur
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  fs.readFile(path.join(__dirname, 'users.json'), 'utf8', (err, data) => {
    const users = JSON.parse(data);
    newUser.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    users.push(newUser);
    fs.writeFile(path.join(__dirname, 'users.json'), JSON.stringify(users, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Erreur écriture" });
      res.status(201).json(newUser);
    });
  });
});

app.listen(PORT, () => {
  console.log(`Serveur prêt : http://localhost:${PORT}`);
});