const express = require('express');
const axios = require('axios');

const app = express();

const API_KEY = "1973a386eb6b4b7a8dc151415250512";


app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});
app.get('/weather', async (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.json({ error: 'City parameter is required' });}

      const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`;
      try {
        const response = await axios.get(url);
        res.json(response.data);
      } catch (error) {
        res.json({ error: 'Error fetching weather data' });
      }
    });

    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000');
    });