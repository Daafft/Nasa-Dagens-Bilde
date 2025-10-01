// Import the required libraries
require('dotenv').config(); // Loads environment variables from .env file
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS to allow your front-end to access this server
app.use(cors());

// Define a route to fetch the NASA data
app.get('/api/nasa-apod', async (req, res) => {
    // Access the API key from the environment variables
    const apiKey = process.env.NASA_API_KEY;
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        res.json(data); // Send the data back to the front-end
    } catch (error) {
        console.error('Error fetching NASA data:', error);
        res.status(500).json({ error: 'Failed to fetch data from NASA API' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});