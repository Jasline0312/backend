const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

// 🔥 Geocode batch
app.post('/geocode-batch', async (req, res) => {
  const { addresses } = req.body;

  let results = [];

  for (let addr of addresses) {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1`;

    const r = await fetch(url);
    const data = await r.json();

    results.push({
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon)
    });
  }

  res.json(results);
});

// 🔥 Route optimization
app.post('/optimize-route', async (req, res) => {
  const { pickups, destination } = req.body;

  // simple: keep order + append dest
  res.json({ route: [...pickups, destination] });
});

app.listen(3000, () => console.log('Server running'));
