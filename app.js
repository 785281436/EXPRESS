const express = require('express');
const path = require('path');
const workingHoursMiddleware = require('./middleware/workingHours');

const app = express();
const PORT = process.env.PORT || 3000;

// Moteur de template EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Fichiers statiques (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware horaire : appliqué à toutes les routes (sauf la page "closed")
app.use(workingHoursMiddleware);

// --- Routes ---

app.get('/', (req, res) => {
  res.render('home', { title: 'Accueil' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Nos services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Nous contacter' });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
