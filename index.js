 	const express = require('express');
const path = require('path');
const cors = require('cors');


const app = express();
const PORT = process.env.PORT || 4000;


app.use(cors());
app.use(express.json());


// API: return a random opponent
const opponents = [
{ name: 'Fierce Fox', emoji: '🦊' },
{ name: 'Crazy Cat', emoji: '🐱' },
{ name: 'Mighty Lion', emoji: '🦁' },
{ name: 'Thunder Dragon', emoji: '🐉' },
{ name: 'Sneaky Monkey', emoji: '🐵' }
];


function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }


app.get('/api/opponent', (req, res) => {
const o = opponents[randInt(0, opponents.length - 1)];
// give some stats
const stats = {
emoji: o.emoji,
name: o.name,
attack: randInt(6, 12),
defense: randInt(4, 10),
health: randInt(70, 110)
};
res.json(stats);
});


// Serve static build from client/dist if present
const distPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(distPath));


// catchall to serve index.html for SPA
app.get('*', (req, res) => {
res.sendFile(path.join(distPath, 'index.html'));
});


app.listen(PORT, () => {
console.log(`Server listening on http://localhost:${PORT}`);
});
