const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

let lastIP = 'Aucune IP détectée';

app.get('/ip', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  lastIP = ip;
  res.json({ ip });
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

setInterval(() => {
  console.log(`IP actuelle (mise à jour toutes les 3s) : ${lastIP}`);
}, 3000);

app.listen(port, () => {
  console.log(`Serveur lancé sur le port ${port}`);
});
