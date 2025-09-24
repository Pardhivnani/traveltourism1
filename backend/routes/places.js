const express = require('express');
const axios = require('axios');
const router = express.Router();

const GOOGLE_KEY = process.env.GOOGLE_API_KEY;
const OPENWEATHER = process.env.OPENWEATHER_KEY;

// Nearby places using Google Places Nearby Search
router.get('/nearby', async (req, res) => {
  const { lat, lng, type, radius = 3000, maxprice } = req.query;
  if (!lat || !lng || !type) return res.status(400).json({ error: 'missing' });
  try {
    const resp = await axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
      params: {
        key: GOOGLE_KEY,
        location: `${lat},${lng}`,
        radius,
        type
      }
    });
    let results = resp.data.results || [];
    if (maxprice) results = results.filter(r => (r.price_level || 0) <= Number(maxprice));
    res.json({ results });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'api' });
  }
});

// Weather for lat/lng
router.get('/weather', async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: 'missing' });
  try {
    const w = await axios.get('https://api.openweathermap.org/data/2.5/onecall', {
      params: { lat, lon, exclude: 'minutely', units: 'metric', appid: OPENWEATHER }
    });
    res.json(w.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'api' });
  }
});

// Fallback helpers for a city (demo/mock)
router.get('/helpers', async (req, res) => {
  const { city } = req.query;
  const demo = {
    'default': [
      { name: 'Ravi Kumar', phone: '+91-98xxxxxxx1', city: 'default', expertise: 'local guide' },
      { name: 'Anita Sharma', phone: '+91-98xxxxxxx2', city: 'default', expertise: 'hotel booking' }
    ]
  };
  res.json({ helpers: demo[city] || demo['default'] });
});

module.exports = router;